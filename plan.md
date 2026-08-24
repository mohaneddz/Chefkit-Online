create a POST request at /cook
it will receive the following :

recipe_id,recipe_owner,recipe_name,recipe_description,recipe_image_url,recipe_servings_count,recipe_prep_time,recipe_cook_time,recipe_calories,recipe_ingredients,recipe_instructions,recipe_tags,title_ar,title_fr,tags_ar,tags_fr,steps_ar,steps_fr,basic_ingredients

# POST

{
"lang": "ar | fr | en",
"max_time": "mm:ss",
"ingredients": ["Eggs", "Salt", "Milk", "Sugar", "All-Purpose Flour", "Baking Powder", "Almond Extract", "Apple Pie Spice"]
}

# RESPONSE

{

    <!-- ARRAY OF 5 EXAMPLES -->
    [

        "recipe_id": "",
        "recipe_owner": "",
        "recipe_image_url": "",
        "recipe_cook_time": "",
        "recipe_prep_time": "",
        "recipe_calories": "",
        "recipe_servings_count": "",

        "recipe_name": "",
        "recipe_description": "",
        "recipe_instructions": "",
        "recipe_ingredients": "",
        "recipe_tags": "",
        "recipe_ingredients": ""

    ]

}
