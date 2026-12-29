"""Cooking instructions generation module.

Provides functionality to find the best matching recipe based on available ingredients
and time constraints using a scoring heuristic.
"""
from typing import List, Dict, Any, Optional
from supabase_client import db, supabase


def _parse_time(time_str: str) -> int:
    """Parse time string in format 'mm:ss' and return total minutes.
    
    Args:
        time_str: Time in format 'mm:ss' (e.g., '45:30' for 45 minutes 30 seconds)
        
    Returns:
        Total time in minutes (seconds are converted to fractional minutes)
    """
    try:
        parts = time_str.split(':')
        if len(parts) != 2:
            return 0
        minutes = int(parts[0])
        seconds = int(parts[1])
        return minutes + (seconds / 60.0)
    except (ValueError, AttributeError):
        return 0


# Nearly every recipe uses these, so they say nothing about which recipes to look at.
_STAPLES = {"salt", "water", "pepper", "black pepper", "oil", "sugar"}
_SCORING_COLUMNS = "recipe_id, recipe_ingredients, recipe_prep_time, recipe_cook_time"


def _candidates(ingredients: List[str]) -> List[Dict[str, Any]]:
    """Recipes using at least one of the ingredients. A query returns at most
    1000 rows, so each ingredient is looked up on its own."""
    telling = [name for name in ingredients if name not in _STAPLES] or ingredients
    found = {}
    for name in telling[:8]:
        resp = (
            db.table("recipe")
            .select(_SCORING_COLUMNS)
            .ilike("basic_ingredients", f"%{name}%")
            .limit(1000)
            .execute()
        )
        found.update((row["recipe_id"], row) for row in resp.data or [])
    return list(found.values())


def _score(recipe: Dict[str, Any], wanted: List[str], minutes: float) -> float:
    """+5 for each ingredient at hand, -3 for each missing one and -2 for each
    minute over the time wanted."""
    used = [name.lower().strip() for name in recipe.get("recipe_ingredients") or []]
    present = sum(1 for name in used if any(have in name or name in have for have in wanted))
    total = (recipe.get("recipe_prep_time") or 0) + (recipe.get("recipe_cook_time") or 0)
    # A recipe using more of what was picked comes before a shorter one using less.
    covered = sum(1 for have in wanted if have not in _STAPLES and any(have in name for name in used))
    return covered * 100 + present * 5 - (len(used) - present) * 3 - max(total - minutes, 0) * 2


def generate_cooking_instructions(ingredients: List[str], time: Optional[str] = None) -> List[Dict[str, Any]]:
    """The 10 recipes that best use the given ingredients, each with its score.

    Args:
        ingredients: Ingredient names, such as ['Potatoes', 'Carrots']
        time: Optional time wanted as 'mm:ss'
    """
    try:
        wanted = [name for name in (i.lower().strip() for i in ingredients) if name]
        if not wanted:
            return []
        minutes = _parse_time(time) if time else float("inf")
        scores = {row["recipe_id"]: _score(row, wanted, minutes) for row in _candidates(wanted)}
        best = sorted(scores, key=scores.get, reverse=True)[:10]
        if not best:
            return []
        rows = db.table("recipe").select("*").in_("recipe_id", best).execute().data or []
        return sorted(({**row, "score": scores[row["recipe_id"]]} for row in rows), key=lambda row: -row["score"])
    except Exception as e:
        print(f"Error in generate_cooking_instructions: {e}")
        return []
