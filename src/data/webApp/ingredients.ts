export interface IngredientItem {
  key: string;
  name_en: string;
  name_fr: string;
  name_ar: string;
  type_en: string;
  type_fr: string;
  type_ar: string;
  image: string;
}

export const INGREDIENTS_CATALOG: IngredientItem[] = [
    {
        "key":  "Chicken Breast",
        "name_en":  "Chicken Breast",
        "name_fr":  "Poitrine de poulet",
        "name_ar":  "ØµØ¯Ø± Ø¯Ø¬Ø§Ø¬",
        "type_en":  "Protein",
        "type_fr":  "ProtÃ©ine",
        "type_ar":  "Ø¨Ø±ÙˆØªÙŠÙ†",
        "image":  "/ingredients-app/chicken_breast.webp"
    },
    {
        "key":  "Ground Beef",
        "name_en":  "Ground Beef",
        "name_fr":  "Boeuf hachÃ©",
        "name_ar":  "Ù„Ø­Ù… Ø¨Ù‚Ø±ÙŠ Ù…ÙØ±ÙˆÙ…",
        "type_en":  "Protein",
        "type_fr":  "ProtÃ©ine",
        "type_ar":  "Ø¨Ø±ÙˆØªÙŠÙ†",
        "image":  "/ingredients-app/ground_beef.webp"
    },
    {
        "key":  "Salmon Fillet",
        "name_en":  "Salmon Fillet",
        "name_fr":  "Filet de saumon",
        "name_ar":  "Ø´Ø±Ø§Ø¦Ø­ Ø³Ù„Ù…ÙˆÙ†",
        "type_en":  "Protein",
        "type_fr":  "ProtÃ©ine",
        "type_ar":  "Ø¨Ø±ÙˆØªÙŠÙ†",
        "image":  "/ingredients-app/salmon.webp"
    },
    {
        "key":  "Eggs",
        "name_en":  "Eggs",
        "name_fr":  "Å’ufs",
        "name_ar":  "Ø¨ÙŠØ¶",
        "type_en":  "Protein",
        "type_fr":  "ProtÃ©ine",
        "type_ar":  "Ø¨Ø±ÙˆØªÙŠÙ†",
        "image":  "/ingredients-app/eggs.webp"
    },
    {
        "key":  "Tofu",
        "name_en":  "Tofu",
        "name_fr":  "Tofu",
        "name_ar":  "ØªÙˆÙÙˆ",
        "type_en":  "Protein",
        "type_fr":  "ProtÃ©ine",
        "type_ar":  "Ø¨Ø±ÙˆØªÙŠÙ†",
        "image":  "/ingredients-app/tofu.webp"
    },
    {
        "key":  "Escalope",
        "name_en":  "Escalope",
        "name_fr":  "Escalope",
        "name_ar":  "Ø¥Ø³ÙƒØ§Ù„ÙˆØ¨",
        "type_en":  "Protein",
        "type_fr":  "ProtÃ©ine",
        "type_ar":  "Ø¨Ø±ÙˆØªÙŠÙ†",
        "image":  "/ingredients-app/escalope.webp"
    },
    {
        "key":  "Tomato",
        "name_en":  "Tomato",
        "name_fr":  "Tomate",
        "name_ar":  "Ø·Ù…Ø§Ø·Ù…",
        "type_en":  "Vegetables",
        "type_fr":  "LÃ©gumes",
        "type_ar":  "Ø®Ø¶Ø±ÙˆØ§Øª",
        "image":  "/ingredients-app/tomato.webp"
    },
    {
        "key":  "Potato",
        "name_en":  "Potato",
        "name_fr":  "Pomme de terre",
        "name_ar":  "Ø¨Ø·Ø§Ø·Ø§",
        "type_en":  "Vegetables",
        "type_fr":  "LÃ©gumes",
        "type_ar":  "Ø®Ø¶Ø±ÙˆØ§Øª",
        "image":  "/ingredients-app/potato.webp"
    },
    {
        "key":  "Onion",
        "name_en":  "Onion",
        "name_fr":  "Oignon",
        "name_ar":  "Ø¨ØµÙ„",
        "type_en":  "Vegetables",
        "type_fr":  "LÃ©gumes",
        "type_ar":  "Ø®Ø¶Ø±ÙˆØ§Øª",
        "image":  "/ingredients-app/onion.webp"
    },
    {
        "key":  "Garlic",
        "name_en":  "Garlic",
        "name_fr":  "Ail",
        "name_ar":  "Ø«ÙˆÙ…",
        "type_en":  "Vegetables",
        "type_fr":  "LÃ©gumes",
        "type_ar":  "Ø®Ø¶Ø±ÙˆØ§Øª",
        "image":  "/ingredients-app/garlic.webp"
    },
    {
        "key":  "Carrot",
        "name_en":  "Carrot",
        "name_fr":  "Carotte",
        "name_ar":  "Ø¬Ø²Ø±",
        "type_en":  "Vegetables",
        "type_fr":  "LÃ©gumes",
        "type_ar":  "Ø®Ø¶Ø±ÙˆØ§Øª",
        "image":  "/ingredients-app/carrot.webp"
    },
    {
        "key":  "Broccoli",
        "name_en":  "Broccoli",
        "name_fr":  "Brocoli",
        "name_ar":  "Ø¨Ø±ÙˆÙƒÙ„ÙŠ",
        "type_en":  "Vegetables",
        "type_fr":  "LÃ©gumes",
        "type_ar":  "Ø®Ø¶Ø±ÙˆØ§Øª",
        "image":  "/ingredients-app/broccoli.webp"
    },
    {
        "key":  "Spinach",
        "name_en":  "Spinach",
        "name_fr":  "Ã‰pinards",
        "name_ar":  "Ø³Ø¨Ø§Ù†Ø®",
        "type_en":  "Vegetables",
        "type_fr":  "LÃ©gumes",
        "type_ar":  "Ø®Ø¶Ø±ÙˆØ§Øª",
        "image":  "/ingredients-app/spinach.webp"
    },
    {
        "key":  "Bell Pepper",
        "name_en":  "Bell Pepper",
        "name_fr":  "Poivron",
        "name_ar":  "ÙÙ„ÙÙ„ Ø­Ù„Ùˆ",
        "type_en":  "Vegetables",
        "type_fr":  "LÃ©gumes",
        "type_ar":  "Ø®Ø¶Ø±ÙˆØ§Øª",
        "image":  "/ingredients-app/bell_pepper.webp"
    },
    {
        "key":  "Lemon",
        "name_en":  "Lemon",
        "name_fr":  "Citron",
        "name_ar":  "Ù„ÙŠÙ…ÙˆÙ†",
        "type_en":  "Fruits",
        "type_fr":  "Fruits",
        "type_ar":  "ÙÙˆØ§ÙƒÙ‡",
        "image":  "/ingredients-app/lemon.webp"
    },
    {
        "key":  "Avocado",
        "name_en":  "Avocado",
        "name_fr":  "Avocat",
        "name_ar":  "Ø£ÙÙˆÙƒØ§Ø¯Ùˆ",
        "type_en":  "Fruits",
        "type_fr":  "Fruits",
        "type_ar":  "ÙÙˆØ§ÙƒÙ‡",
        "image":  "/ingredients-app/avocado.webp"
    },
    {
        "key":  "Salt",
        "name_en":  "Salt",
        "name_fr":  "Sel",
        "name_ar":  "Ù…Ù„Ø­",
        "type_en":  "Spices",
        "type_fr":  "Ã‰pices",
        "type_ar":  "Ø¨Ù‡Ø§Ø±Ø§Øª",
        "image":  "/ingredients-app/salt.webp"
    },
    {
        "key":  "Black Pepper",
        "name_en":  "Black Pepper",
        "name_fr":  "Poivre noir",
        "name_ar":  "ÙÙ„ÙÙ„ Ø£Ø³ÙˆØ¯",
        "type_en":  "Spices",
        "type_fr":  "Ã‰pices",
        "type_ar":  "Ø¨Ù‡Ø§Ø±Ø§Øª",
        "image":  "/ingredients-app/black_pepper.webp"
    },
    {
        "key":  "Paprika",
        "name_en":  "Paprika",
        "name_fr":  "Paprika",
        "name_ar":  "Ø¨Ø§Ø¨Ø±ÙŠÙƒØ§",
        "type_en":  "Spices",
        "type_fr":  "Ã‰pices",
        "type_ar":  "Ø¨Ù‡Ø§Ø±Ø§Øª",
        "image":  "/ingredients-app/paprika.webp"
    },
    {
        "key":  "Cumin",
        "name_en":  "Cumin",
        "name_fr":  "Cumin",
        "name_ar":  "ÙƒÙ…ÙˆÙ†",
        "type_en":  "Spices",
        "type_fr":  "Ã‰pices",
        "type_ar":  "Ø¨Ù‡Ø§Ø±Ø§Øª",
        "image":  "/ingredients-app/cumin.webp"
    },
    {
        "key":  "Oregano",
        "name_en":  "Oregano",
        "name_fr":  "Origan",
        "name_ar":  "Ø£ÙˆØ±ÙŠØºØ§Ù†Ùˆ",
        "type_en":  "Spices",
        "type_fr":  "Ã‰pices",
        "type_ar":  "Ø¨Ù‡Ø§Ø±Ø§Øª",
        "image":  "/ingredients-app/oregano.webp"
    },
    {
        "key":  "Basil",
        "name_en":  "Basil",
        "name_fr":  "Basilic",
        "name_ar":  "Ø±ÙŠØ­Ø§Ù†",
        "type_en":  "Spices",
        "type_fr":  "Ã‰pices",
        "type_ar":  "Ø¨Ù‡Ø§Ø±Ø§Øª",
        "image":  "/ingredients-app/basil.webp"
    },
    {
        "key":  "Milk",
        "name_en":  "Milk",
        "name_fr":  "Lait",
        "name_ar":  "Ø­Ù„ÙŠØ¨",
        "type_en":  "Dairy",
        "type_fr":  "Laitiers",
        "type_ar":  "Ø£Ù„Ø¨Ø§Ù†",
        "image":  "/ingredients-app/milk.webp"
    },
    {
        "key":  "Butter",
        "name_en":  "Butter",
        "name_fr":  "Beurre",
        "name_ar":  "Ø²Ø¨Ø¯Ø©",
        "type_en":  "Dairy",
        "type_fr":  "Laitiers",
        "type_ar":  "Ø£Ù„Ø¨Ø§Ù†",
        "image":  "/ingredients-app/butter.webp"
    },
    {
        "key":  "Cheddar Cheese",
        "name_en":  "Cheddar Cheese",
        "name_fr":  "Fromage cheddar",
        "name_ar":  "Ø¬Ø¨Ù† Ø´ÙŠØ¯Ø±",
        "type_en":  "Dairy",
        "type_fr":  "Laitiers",
        "type_ar":  "Ø£Ù„Ø¨Ø§Ù†",
        "image":  "/ingredients-app/cheddar.webp"
    },
    {
        "key":  "Olive Oil",
        "name_en":  "Olive Oil",
        "name_fr":  "Huile d\u0027olive",
        "name_ar":  "Ø²ÙŠØª Ø²ÙŠØªÙˆÙ†",
        "type_en":  "Fats",
        "type_fr":  "Graisses",
        "type_ar":  "Ø¯Ù‡ÙˆÙ†",
        "image":  "/ingredients-app/olive_oil.webp"
    },
    {
        "key":  "Rice",
        "name_en":  "Rice",
        "name_fr":  "Riz",
        "name_ar":  "Ø£Ø±Ø²",
        "type_en":  "Grains",
        "type_fr":  "CÃ©rÃ©ales",
        "type_ar":  "Ø­Ø¨ÙˆØ¨",
        "image":  "/ingredients-app/rice.webp"
    },
    {
        "key":  "Pasta",
        "name_en":  "Pasta",
        "name_fr":  "PÃ¢tes",
        "name_ar":  "Ù…Ø¹ÙƒØ±ÙˆÙ†Ø©",
        "type_en":  "Grains",
        "type_fr":  "CÃ©rÃ©ales",
        "type_ar":  "Ø­Ø¨ÙˆØ¨",
        "image":  "/ingredients-app/pasta.webp"
    },
    {
        "key":  "Bread",
        "name_en":  "Bread",
        "name_fr":  "Pain",
        "name_ar":  "Ø®Ø¨Ø²",
        "type_en":  "Grains",
        "type_fr":  "CÃ©rÃ©ales",
        "type_ar":  "Ø­Ø¨ÙˆØ¨",
        "image":  "/ingredients-app/bread.webp"
    },
    {
        "key":  "Sugar",
        "name_en":  "Sugar",
        "name_fr":  "Sucre",
        "name_ar":  "Ø³ÙƒØ±",
        "type_en":  "Sugars",
        "type_fr":  "Sucres",
        "type_ar":  "Ø³ÙƒØ±ÙŠØ§Øª",
        "image":  "/ingredients-app/sugar.webp"
    },
    {
        "key":  "Brown Sugar",
        "name_en":  "Brown Sugar",
        "name_fr":  "Cassonade",
        "name_ar":  "Ø³ÙƒØ± Ø¨Ù†ÙŠ",
        "type_en":  "Sugars",
        "type_fr":  "Sucres",
        "type_ar":  "Ø³ÙƒØ±ÙŠØ§Øª",
        "image":  "/ingredients-app/brown_sugar.webp"
    },
    {
        "key":  "Powdered Sugar",
        "name_en":  "Powdered Sugar",
        "name_fr":  "Sucre glace",
        "name_ar":  "Ø³ÙƒØ± Ø¨ÙˆØ¯Ø±Ø©",
        "type_en":  "Sugars",
        "type_fr":  "Sucres",
        "type_ar":  "Ø³ÙƒØ±ÙŠØ§Øª",
        "image":  "/ingredients-app/powdered_sugar.webp"
    },
    {
        "key":  "Honey",
        "name_en":  "Honey",
        "name_fr":  "Miel",
        "name_ar":  "Ø¹Ø³Ù„",
        "type_en":  "Sugars",
        "type_fr":  "Sucres",
        "type_ar":  "Ø³ÙƒØ±ÙŠØ§Øª",
        "image":  "/ingredients-app/honey.webp"
    },
    {
        "key":  "Maple Syrup",
        "name_en":  "Maple Syrup",
        "name_fr":  "Sirop d\u0027Ã©rable",
        "name_ar":  "Ø´Ø±Ø§Ø¨ Ø§Ù„Ù‚ÙŠÙ‚Ø¨",
        "type_en":  "Sugars",
        "type_fr":  "Sucres",
        "type_ar":  "Ø³ÙƒØ±ÙŠØ§Øª",
        "image":  "/ingredients-app/maple_syrup.webp"
    },
    {
        "key":  "Molasses",
        "name_en":  "Molasses",
        "name_fr":  "MÃ©lasse",
        "name_ar":  "Ø¯Ø¨Ø³ Ø§Ù„Ø³ÙƒØ±",
        "type_en":  "Sugars",
        "type_fr":  "Sucres",
        "type_ar":  "Ø³ÙƒØ±ÙŠØ§Øª",
        "image":  "/ingredients-app/molasses.webp"
    },
    {
        "key":  "Corn Syrup",
        "name_en":  "Corn Syrup",
        "name_fr":  "Sirop de maÃ¯s",
        "name_ar":  "Ø´Ø±Ø§Ø¨ Ø§Ù„Ø°Ø±Ø©",
        "type_en":  "Sugars",
        "type_fr":  "Sucres",
        "type_ar":  "Ø³ÙƒØ±ÙŠØ§Øª",
        "image":  "/ingredients-app/corn_syrup.webp"
    },
    {
        "key":  "Vegetable Oil",
        "name_en":  "Vegetable Oil",
        "name_fr":  "Huile vÃ©gÃ©tale",
        "name_ar":  "Ø²ÙŠØª Ù†Ø¨Ø§ØªÙŠ",
        "type_en":  "Fats",
        "type_fr":  "Graisses",
        "type_ar":  "Ø¯Ù‡ÙˆÙ†",
        "image":  "/ingredients-app/vegetable_oil.webp"
    },
    {
        "key":  "Coconut Oil",
        "name_en":  "Coconut Oil",
        "name_fr":  "Huile de noix de coco",
        "name_ar":  "Ø²ÙŠØª Ø¬ÙˆØ² Ø§Ù„Ù‡Ù†Ø¯",
        "type_en":  "Fats",
        "type_fr":  "Graisses",
        "type_ar":  "Ø¯Ù‡ÙˆÙ†",
        "image":  "/ingredients-app/coconut_oil.webp"
    },
    {
        "key":  "Shortening",
        "name_en":  "Shortening",
        "name_fr":  "Shortening",
        "name_ar":  "Ø´ÙˆØ±ØªÙ†ÙŠÙ†Øº",
        "type_en":  "Fats",
        "type_fr":  "Graisses",
        "type_ar":  "Ø¯Ù‡ÙˆÙ†",
        "image":  "/ingredients-app/shortening.webp"
    },
    {
        "key":  "Margarine",
        "name_en":  "Margarine",
        "name_fr":  "Margarine",
        "name_ar":  "Ù…Ø§Ø±Ø¬Ø±ÙŠÙ†",
        "type_en":  "Fats",
        "type_fr":  "Graisses",
        "type_ar":  "Ø¯Ù‡ÙˆÙ†",
        "image":  "/ingredients-app/margarine.webp"
    },
    {
        "key":  "All-Purpose Flour",
        "name_en":  "All-Purpose Flour",
        "name_fr":  "Farine tout usage",
        "name_ar":  "Ø·Ø­ÙŠÙ† Ù…ØªØ¹Ø¯Ø¯ Ø§Ù„Ø§Ø³ØªØ®Ø¯Ø§Ù…Ø§Øª",
        "type_en":  "Grains",
        "type_fr":  "CÃ©rÃ©ales",
        "type_ar":  "Ø­Ø¨ÙˆØ¨",
        "image":  "/ingredients-app/all_purpose_flour.webp"
    },
    {
        "key":  "Whole Wheat Flour",
        "name_en":  "Whole Wheat Flour",
        "name_fr":  "Farine de blÃ© entier",
        "name_ar":  "Ø·Ø­ÙŠÙ† Ø§Ù„Ù‚Ù…Ø­ Ø§Ù„ÙƒØ§Ù…Ù„",
        "type_en":  "Grains",
        "type_fr":  "CÃ©rÃ©ales",
        "type_ar":  "Ø­Ø¨ÙˆØ¨",
        "image":  "/ingredients-app/whole_wheat_flour.webp"
    },
    {
        "key":  "Cornmeal",
        "name_en":  "Cornmeal",
        "name_fr":  "Semoule de maÃ¯s",
        "name_ar":  "Ø¯Ù‚ÙŠÙ‚ Ø§Ù„Ø°Ø±Ø©",
        "type_en":  "Grains",
        "type_fr":  "CÃ©rÃ©ales",
        "type_ar":  "Ø­Ø¨ÙˆØ¨",
        "image":  "/ingredients-app/cornmeal.webp"
    },
    {
        "key":  "Cornstarch",
        "name_en":  "Cornstarch",
        "name_fr":  "FÃ©cule de maÃ¯s",
        "name_ar":  "Ù†Ø´Ø§ Ø§Ù„Ø°Ø±Ø©",
        "type_en":  "Grains",
        "type_fr":  "CÃ©rÃ©ales",
        "type_ar":  "Ø­Ø¨ÙˆØ¨",
        "image":  "/ingredients-app/cornstarch.webp"
    },
    {
        "key":  "Oats",
        "name_en":  "Oats",
        "name_fr":  "Flocons d\u0027avoine",
        "name_ar":  "Ø´ÙˆÙØ§Ù†",
        "type_en":  "Grains",
        "type_fr":  "CÃ©rÃ©ales",
        "type_ar":  "Ø­Ø¨ÙˆØ¨",
        "image":  "/ingredients-app/oats.webp"
    },
    {
        "key":  "Rolled Oats",
        "name_en":  "Rolled Oats",
        "name_fr":  "Flocons d\u0027avoine Ã  l\u0027ancienne",
        "name_ar":  "Ø´ÙˆÙØ§Ù† Ù…Ø¯ÙˆØ±",
        "type_en":  "Grains",
        "type_fr":  "CÃ©rÃ©ales",
        "type_ar":  "Ø­Ø¨ÙˆØ¨",
        "image":  "/ingredients-app/rolled_oats.webp"
    },
    {
        "key":  "Baking Powder",
        "name_en":  "Baking Powder",
        "name_fr":  "Levure chimique",
        "name_ar":  "Ù…Ø³Ø­ÙˆÙ‚ Ø§Ù„Ø®Ø¨Ø²",
        "type_en":  "Leavening Agents",
        "type_fr":  "Agents levant",
        "type_ar":  "Ø¹ÙˆØ§Ù…Ù„ ØªØ®Ù…ÙŠØ±",
        "image":  "/ingredients-app/baking_powder.webp"
    },
    {
        "key":  "Baking Soda",
        "name_en":  "Baking Soda",
        "name_fr":  "Bicarbonate de soude",
        "name_ar":  "Ø¨ÙŠÙƒØ±Ø¨ÙˆÙ†Ø§Øª Ø§Ù„ØµÙˆØ¯Ø§",
        "type_en":  "Leavening Agents",
        "type_fr":  "Agents levant",
        "type_ar":  "Ø¹ÙˆØ§Ù…Ù„ ØªØ®Ù…ÙŠØ±",
        "image":  "/ingredients-app/baking_soda.webp"
    },
    {
        "key":  "Yeast",
        "name_en":  "Yeast",
        "name_fr":  "Levure",
        "name_ar":  "Ø®Ù…ÙŠØ±Ø©",
        "type_en":  "Leavening Agents",
        "type_fr":  "Agents levant",
        "type_ar":  "Ø¹ÙˆØ§Ù…Ù„ ØªØ®Ù…ÙŠØ±",
        "image":  "/ingredients-app/yeast.webp"
    },
    {
        "key":  "Water",
        "name_en":  "Water",
        "name_fr":  "Eau",
        "name_ar":  "Ù…Ø§Ø¡",
        "type_en":  "Liquids",
        "type_fr":  "Liquides",
        "type_ar":  "Ø³ÙˆØ§Ø¦Ù„",
        "image":  "/ingredients-app/water.webp"
    },
    {
        "key":  "Buttermilk",
        "name_en":  "Buttermilk",
        "name_fr":  "Babeurre",
        "name_ar":  "Ù…ØµÙ„ Ø§Ù„Ù„Ø¨Ù†",
        "type_en":  "Dairy",
        "type_fr":  "Laitiers",
        "type_ar":  "Ø£Ù„Ø¨Ø§Ù†",
        "image":  "/ingredients-app/buttermilk.webp"
    },
    {
        "key":  "Heavy Cream",
        "name_en":  "Heavy Cream",
        "name_fr":  "CrÃ¨me Ã©paisse",
        "name_ar":  "ÙƒØ±ÙŠÙ…Ø© Ø«Ù‚ÙŠÙ„Ø©",
        "type_en":  "Dairy",
        "type_fr":  "Laitiers",
        "type_ar":  "Ø£Ù„Ø¨Ø§Ù†",
        "image":  "/ingredients-app/heavy_cream.webp"
    },
    {
        "key":  "Yogurt",
        "name_en":  "Yogurt",
        "name_fr":  "Yaourt",
        "name_ar":  "Ø²Ø¨Ø§Ø¯ÙŠ",
        "type_en":  "Dairy",
        "type_fr":  "Laitiers",
        "type_ar":  "Ø£Ù„Ø¨Ø§Ù†",
        "image":  "/ingredients-app/yogurt.webp"
    },
    {
        "key":  "Sour Cream",
        "name_en":  "Sour Cream",
        "name_fr":  "CrÃ¨me aigre",
        "name_ar":  "ÙƒØ±ÙŠÙ…Ø© Ø­Ø§Ù…Ø¶Ø©",
        "type_en":  "Dairy",
        "type_fr":  "Laitiers",
        "type_ar":  "Ø£Ù„Ø¨Ø§Ù†",
        "image":  "/ingredients-app/sour_cream.webp"
    },
    {
        "key":  "Cream Cheese",
        "name_en":  "Cream Cheese",
        "name_fr":  "Fromage Ã  la crÃ¨me",
        "name_ar":  "Ø¬Ø¨Ù†Ø© ÙƒØ±ÙŠÙ…ÙŠØ©",
        "type_en":  "Dairy",
        "type_fr":  "Laitiers",
        "type_ar":  "Ø£Ù„Ø¨Ø§Ù†",
        "image":  "/ingredients-app/cream_cheese.webp"
    },
    {
        "key":  "Half-and-Half",
        "name_en":  "Half-and-Half",
        "name_fr":  "MoitiÃ©-moitiÃ©",
        "name_ar":  "Ù†ØµÙ ÙˆÙ†ØµÙ",
        "type_en":  "Dairy",
        "type_fr":  "Laitiers",
        "type_ar":  "Ø£Ù„Ø¨Ø§Ù†",
        "image":  "/ingredients-app/half_and_half.webp"
    },
    {
        "key":  "Egg Whites",
        "name_en":  "Egg Whites",
        "name_fr":  "Blancs d\u0027Å“ufs",
        "name_ar":  "Ø¨ÙŠØ§Ø¶ Ø§Ù„Ø¨ÙŠØ¶",
        "type_en":  "Eggs",
        "type_fr":  "Å’ufs",
        "type_ar":  "Ø¨ÙŠØ¶",
        "image":  "/ingredients-app/egg_whites.webp"
    },
    {
        "key":  "Vanilla Extract",
        "name_en":  "Vanilla Extract",
        "name_fr":  "Extrait de vanille",
        "name_ar":  "Ù…Ø³ØªØ®Ù„Øµ Ø§Ù„ÙØ§Ù†ÙŠÙ„ÙŠØ§",
        "type_en":  "Extracts",
        "type_fr":  "Extraits",
        "type_ar":  "Ù…Ø³ØªØ®Ù„ØµØ§Øª",
        "image":  "/ingredients-app/vanilla_extract.webp"
    },
    {
        "key":  "Almond Extract",
        "name_en":  "Almond Extract",
        "name_fr":  "Extrait d\u0027amande",
        "name_ar":  "Ù…Ø³ØªØ®Ù„Øµ Ø§Ù„Ù„ÙˆØ²",
        "type_en":  "Extracts",
        "type_fr":  "Extraits",
        "type_ar":  "Ù…Ø³ØªØ®Ù„ØµØ§Øª",
        "image":  "/ingredients-app/almond_extract.webp"
    },
    {
        "key":  "Cinnamon",
        "name_en":  "Cinnamon",
        "name_fr":  "Cannelle",
        "name_ar":  "Ù‚Ø±ÙØ©",
        "type_en":  "Spices",
        "type_fr":  "Ã‰pices",
        "type_ar":  "Ø¨Ù‡Ø§Ø±Ø§Øª",
        "image":  "/ingredients-app/cinnamon.webp"
    },
    {
        "key":  "Nutmeg",
        "name_en":  "Nutmeg",
        "name_fr":  "Muscade",
        "name_ar":  "Ø¬ÙˆØ²Ø© Ø§Ù„Ø·ÙŠØ¨",
        "type_en":  "Spices",
        "type_fr":  "Ã‰pices",
        "type_ar":  "Ø¨Ù‡Ø§Ø±Ø§Øª",
        "image":  "/ingredients-app/nutmeg.webp"
    },
    {
        "key":  "Ginger",
        "name_en":  "Ginger",
        "name_fr":  "Gingembre",
        "name_ar":  "Ø²Ù†Ø¬Ø¨ÙŠÙ„",
        "type_en":  "Spices",
        "type_fr":  "Ã‰pices",
        "type_ar":  "Ø¨Ù‡Ø§Ø±Ø§Øª",
        "image":  "/ingredients-app/ginger.webp"
    },
    {
        "key":  "Cayenne Pepper",
        "name_en":  "Cayenne Pepper",
        "name_fr":  "Poivre de Cayenne",
        "name_ar":  "ÙÙ„ÙÙ„ ÙƒØ§ÙŠÙŠÙ†",
        "type_en":  "Spices",
        "type_fr":  "Ã‰pices",
        "type_ar":  "Ø¨Ù‡Ø§Ø±Ø§Øª",
        "image":  "/ingredients-app/cayenne_pepper.webp"
    },
    {
        "key":  "Chili Powder",
        "name_en":  "Chili Powder",
        "name_fr":  "Poudre de chili",
        "name_ar":  "Ù…Ø³Ø­ÙˆÙ‚ Ø§Ù„ÙÙ„ÙÙ„ Ø§Ù„Ø­Ø§Ø±",
        "type_en":  "Spices",
        "type_fr":  "Ã‰pices",
        "type_ar":  "Ø¨Ù‡Ø§Ø±Ø§Øª",
        "image":  "/ingredients-app/chili_powder.webp"
    },
    {
        "key":  "Apple Pie Spice",
        "name_en":  "Apple Pie Spice",
        "name_fr":  "Ã‰pices pour tarte aux pommes",
        "name_ar":  "Ø¨Ù‡Ø§Ø±Ø§Øª ÙØ·ÙŠØ±Ø© Ø§Ù„ØªÙØ§Ø­",
        "type_en":  "Spices",
        "type_fr":  "Ã‰pices",
        "type_ar":  "Ø¨Ù‡Ø§Ø±Ø§Øª",
        "image":  "/ingredients-app/apple_pie_spice.webp"
    },
    {
        "key":  "Vinegar",
        "name_en":  "Vinegar",
        "name_fr":  "Vinaigre",
        "name_ar":  "Ø®Ù„",
        "type_en":  "Acids",
        "type_fr":  "Acides",
        "type_ar":  "Ø£Ø­Ù…Ø§Ø¶",
        "image":  "/ingredients-app/vinegar.webp"
    },
    {
        "key":  "White Vinegar",
        "name_en":  "White Vinegar",
        "name_fr":  "Vinaigre blanc",
        "name_ar":  "Ø®Ù„ Ø£Ø¨ÙŠØ¶",
        "type_en":  "Acids",
        "type_fr":  "Acides",
        "type_ar":  "Ø£Ø­Ù…Ø§Ø¶",
        "image":  "/ingredients-app/white_vinegar.webp"
    },
    {
        "key":  "Apple Vinegar",
        "name_en":  "Apple Vinegar",
        "name_fr":  "Vinaigre de cidre",
        "name_ar":  "Ø®Ù„ Ø§Ù„ØªÙØ§Ø­",
        "type_en":  "Acids",
        "type_fr":  "Acides",
        "type_ar":  "Ø£Ø­Ù…Ø§Ø¶",
        "image":  "/ingredients-app/apple_cider_vinegar.webp"
    },
    {
        "key":  "Lemon Juice",
        "name_en":  "Lemon Juice",
        "name_fr":  "Jus de citron",
        "name_ar":  "Ø¹ØµÙŠØ± Ù„ÙŠÙ…ÙˆÙ†",
        "type_en":  "Acids",
        "type_fr":  "Acides",
        "type_ar":  "Ø£Ø­Ù…Ø§Ø¶",
        "image":  "/ingredients-app/lemon_juice.webp"
    },
    {
        "key":  "Lime Juice",
        "name_en":  "Lime Juice",
        "name_fr":  "Jus de lime",
        "name_ar":  "Ø¹ØµÙŠØ± Ù„ÙŠÙ…",
        "type_en":  "Acids",
        "type_fr":  "Acides",
        "type_ar":  "Ø£Ø­Ù…Ø§Ø¶",
        "image":  "/ingredients-app/lime_juice.webp"
    },
    {
        "key":  "Peanut Butter",
        "name_en":  "Peanut Butter",
        "name_fr":  "Beurre de cacahuÃ¨te",
        "name_ar":  "Ø²Ø¨Ø¯Ø© Ø§Ù„ÙÙˆÙ„ Ø§Ù„Ø³ÙˆØ¯Ø§Ù†ÙŠ",
        "type_en":  "Nuts \u0026 Seeds",
        "type_fr":  "Noix et graines",
        "type_ar":  "Ù…ÙƒØ³Ø±Ø§Øª ÙˆØ¨Ø°ÙˆØ±",
        "image":  "/ingredients-app/peanut_butter.webp"
    },
    {
        "key":  "Almonds",
        "name_en":  "Almonds",
        "name_fr":  "Amandes",
        "name_ar":  "Ù„ÙˆØ²",
        "type_en":  "Nuts \u0026 Seeds",
        "type_fr":  "Noix et graines",
        "type_ar":  "Ù…ÙƒØ³Ø±Ø§Øª ÙˆØ¨Ø°ÙˆØ±",
        "image":  "/ingredients-app/almonds.webp"
    },
    {
        "key":  "Walnuts",
        "name_en":  "Walnuts",
        "name_fr":  "Noix",
        "name_ar":  "Ø¬ÙˆØ²",
        "type_en":  "Nuts \u0026 Seeds",
        "type_fr":  "Noix et graines",
        "type_ar":  "Ù…ÙƒØ³Ø±Ø§Øª ÙˆØ¨Ø°ÙˆØ±",
        "image":  "/ingredients-app/walnuts.webp"
    },
    {
        "key":  "Pecans",
        "name_en":  "Pecans",
        "name_fr":  "Pacanes",
        "name_ar":  "Ø¬ÙˆØ² Ø§Ù„Ø¨Ù‚Ø§Ù†",
        "type_en":  "Nuts \u0026 Seeds",
        "type_fr":  "Noix et graines",
        "type_ar":  "Ù…ÙƒØ³Ø±Ø§Øª ÙˆØ¨Ø°ÙˆØ±",
        "image":  "/ingredients-app/pecans.webp"
    },
    {
        "key":  "Pistachios",
        "name_en":  "Pistachios",
        "name_fr":  "Pistaches",
        "name_ar":  "ÙØ³ØªÙ‚",
        "type_en":  "Nuts \u0026 Seeds",
        "type_fr":  "Noix et graines",
        "type_ar":  "Ù…ÙƒØ³Ø±Ø§Øª ÙˆØ¨Ø°ÙˆØ±",
        "image":  "/ingredients-app/pistachios.webp"
    },
    {
        "key":  "Peanuts",
        "name_en":  "Peanuts",
        "name_fr":  "CacahuÃ¨tes",
        "name_ar":  "ÙÙˆÙ„ Ø³ÙˆØ¯Ø§Ù†ÙŠ",
        "type_en":  "Nuts \u0026 Seeds",
        "type_fr":  "Noix et graines",
        "type_ar":  "Ù…ÙƒØ³Ø±Ø§Øª ÙˆØ¨Ø°ÙˆØ±",
        "image":  "/ingredients-app/peanuts.webp"
    },
    {
        "key":  "Soy Sauce",
        "name_en":  "Soy Sauce",
        "name_fr":  "Sauce soja",
        "name_ar":  "ØµÙ„ØµØ© Ø§Ù„ØµÙˆÙŠØ§",
        "type_en":  "Pantry Staples",
        "type_fr":  "Articles de garde-manger",
        "type_ar":  "Ù…ÙˆØ§Ø¯ ØºØ°Ø§Ø¦ÙŠØ© Ø£Ø³Ø§Ø³ÙŠØ©",
        "image":  "/ingredients-app/soy_sauce.webp"
    },
    {
        "key":  "Tomato Paste",
        "name_en":  "Tomato Paste",
        "name_fr":  "ConcentrÃ© de tomates",
        "name_ar":  "Ù…Ø¹Ø¬ÙˆÙ† Ø§Ù„Ø·Ù…Ø§Ø·Ù…",
        "type_en":  "Pantry Staples",
        "type_fr":  "Articles de garde-manger",
        "type_ar":  "Ù…ÙˆØ§Ø¯ ØºØ°Ø§Ø¦ÙŠØ© Ø£Ø³Ø§Ø³ÙŠØ©",
        "image":  "/ingredients-app/tomato_paste.webp"
    },
    {
        "key":  "Mustard",
        "name_en":  "Mustard",
        "name_fr":  "Moutarde",
        "name_ar":  "Ø®Ø±Ø¯Ù„",
        "type_en":  "Pantry Staples",
        "type_fr":  "Articles de garde-manger",
        "type_ar":  "Ù…ÙˆØ§Ø¯ ØºØ°Ø§Ø¦ÙŠØ© Ø£Ø³Ø§Ø³ÙŠØ©",
        "image":  "/ingredients-app/mustard.webp"
    },
    {
        "key":  "Mayonnaise",
        "name_en":  "Mayonnaise",
        "name_fr":  "Mayonnaise",
        "name_ar":  "Ù…Ø§ÙŠÙˆÙ†ÙŠØ²",
        "type_en":  "Pantry Staples",
        "type_fr":  "Articles de garde-manger",
        "type_ar":  "Ù…ÙˆØ§Ø¯ ØºØ°Ø§Ø¦ÙŠØ© Ø£Ø³Ø§Ø³ÙŠØ©",
        "image":  "/ingredients-app/mayonnaise.webp"
    },
    {
        "key":  "Broth",
        "name_en":  "Broth",
        "name_fr":  "Bouillon",
        "name_ar":  "Ù…Ø±Ù‚",
        "type_en":  "Pantry Staples",
        "type_fr":  "Articles de garde-manger",
        "type_ar":  "Ù…ÙˆØ§Ø¯ ØºØ°Ø§Ø¦ÙŠØ© Ø£Ø³Ø§Ø³ÙŠØ©",
        "image":  "/ingredients-app/broth.webp"
    },
    {
        "key":  "Chicken Broth",
        "name_en":  "Chicken Broth",
        "name_fr":  "Bouillon de poulet",
        "name_ar":  "Ù…Ø±Ù‚ Ø§Ù„Ø¯Ø¬Ø§Ø¬",
        "type_en":  "Pantry Staples",
        "type_fr":  "Articles de garde-manger",
        "type_ar":  "Ù…ÙˆØ§Ø¯ ØºØ°Ø§Ø¦ÙŠØ© Ø£Ø³Ø§Ø³ÙŠØ©",
        "image":  "/ingredients-app/chicken_broth.webp"
    },
    {
        "key":  "Vegetable Broth",
        "name_en":  "Vegetable Broth",
        "name_fr":  "Bouillon de lÃ©gumes",
        "name_ar":  "Ù…Ø±Ù‚ Ø§Ù„Ø®Ø¶Ø§Ø±",
        "type_en":  "Pantry Staples",
        "type_fr":  "Articles de garde-manger",
        "type_ar":  "Ù…ÙˆØ§Ø¯ ØºØ°Ø§Ø¦ÙŠØ© Ø£Ø³Ø§Ø³ÙŠØ©",
        "image":  "/ingredients-app/vegetable_broth.webp"
    },
    {
        "key":  "Ketchup",
        "name_en":  "Ketchup",
        "name_fr":  "Ketchup",
        "name_ar":  "ÙƒØ§ØªØ´Ø¨",
        "type_en":  "Pantry Staples",
        "type_fr":  "Articles de garde-manger",
        "type_ar":  "Ù…ÙˆØ§Ø¯ ØºØ°Ø§Ø¦ÙŠØ© Ø£Ø³Ø§Ø³ÙŠØ©",
        "image":  "/ingredients-app/ketchup.webp"
    },
    {
        "key":  "Worcestershire Sauce",
        "name_en":  "Worcestershire Sauce",
        "name_fr":  "Sauce Worcestershire",
        "name_ar":  "ØµÙ„ØµØ© ÙˆØ±Ø³ÙŠØ³ØªØ±Ø´Ø§ÙŠØ±",
        "type_en":  "Pantry Staples",
        "type_fr":  "Articles de garde-manger",
        "type_ar":  "Ù…ÙˆØ§Ø¯ ØºØ°Ø§Ø¦ÙŠØ© Ø£Ø³Ø§Ø³ÙŠØ©",
        "image":  "/ingredients-app/worcestershire_sauce.webp"
    },
    {
        "key":  "Hot Sauce",
        "name_en":  "Hot Sauce",
        "name_fr":  "Sauce piquante",
        "name_ar":  "ØµÙ„ØµØ© Ø­Ø§Ø±Ø©",
        "type_en":  "Pantry Staples",
        "type_fr":  "Articles de garde-manger",
        "type_ar":  "Ù…ÙˆØ§Ø¯ ØºØ°Ø§Ø¦ÙŠØ© Ø£Ø³Ø§Ø³ÙŠØ©",
        "image":  "/ingredients-app/hot_sauce.webp"
    },
    {
        "key":  "Cocoa Powder",
        "name_en":  "Cocoa Powder",
        "name_fr":  "Poudre de cacao",
        "name_ar":  "Ù…Ø³Ø­ÙˆÙ‚ Ø§Ù„ÙƒØ§ÙƒØ§Ùˆ",
        "type_en":  "Pantry Staples",
        "type_fr":  "Articles de garde-manger",
        "type_ar":  "Ù…ÙˆØ§Ø¯ ØºØ°Ø§Ø¦ÙŠØ© Ø£Ø³Ø§Ø³ÙŠØ©",
        "image":  "/ingredients-app/cocoa_powder.webp"
    },
    {
        "key":  "Pudding Mix",
        "name_en":  "Pudding Mix",
        "name_fr":  "MÃ©lange pour pudding",
        "name_ar":  "Ø®Ù„ÙŠØ· Ø§Ù„Ø¨ÙˆØ¯ÙŠÙ†Øº",
        "type_en":  "Pantry Staples",
        "type_fr":  "Articles de garde-manger",
        "type_ar":  "Ù…ÙˆØ§Ø¯ ØºØ°Ø§Ø¦ÙŠØ© Ø£Ø³Ø§Ø³ÙŠØ©",
        "image":  "/ingredients-app/pudding_mix.webp"
    },
    {
        "key":  "Gelatin",
        "name_en":  "Gelatin",
        "name_fr":  "GÃ©latine",
        "name_ar":  "Ø¬ÙŠÙ„Ø§ØªÙŠÙ†",
        "type_en":  "Pantry Staples",
        "type_fr":  "Articles de garde-manger",
        "type_ar":  "Ù…ÙˆØ§Ø¯ ØºØ°Ø§Ø¦ÙŠØ© Ø£Ø³Ø§Ø³ÙŠØ©",
        "image":  "/ingredients-app/gelatin.webp"
    },
    {
        "key":  "Marshmallows",
        "name_en":  "Marshmallows",
        "name_fr":  "Guimauves",
        "name_ar":  "Ù…Ø§Ø±Ø´Ù…Ù„Ùˆ",
        "type_en":  "Pantry Staples",
        "type_fr":  "Articles de garde-manger",
        "type_ar":  "Ù…ÙˆØ§Ø¯ ØºØ°Ø§Ø¦ÙŠØ© Ø£Ø³Ø§Ø³ÙŠØ©",
        "image":  "/ingredients-app/marshmallows.webp"
    },
    {
        "key":  "Chocolate Chips",
        "name_en":  "Chocolate Chips",
        "name_fr":  "PÃ©pites de chocolat",
        "name_ar":  "Ø±Ù‚Ø§Ø¦Ù‚ Ø§Ù„Ø´ÙˆÙƒÙˆÙ„Ø§ØªØ©",
        "type_en":  "Pantry Staples",
        "type_fr":  "Articles de garde-manger",
        "type_ar":  "Ù…ÙˆØ§Ø¯ ØºØ°Ø§Ø¦ÙŠØ© Ø£Ø³Ø§Ø³ÙŠØ©",
        "image":  "/ingredients-app/chocolate_chips.webp"
    },
    {
        "key":  "Coconut",
        "name_en":  "Coconut",
        "name_fr":  "Noix de coco",
        "name_ar":  "Ø¬ÙˆØ² Ø§Ù„Ù‡Ù†Ø¯",
        "type_en":  "Pantry Staples",
        "type_fr":  "Articles de garde-manger",
        "type_ar":  "Ù…ÙˆØ§Ø¯ ØºØ°Ø§Ø¦ÙŠØ© Ø£Ø³Ø§Ø³ÙŠØ©",
        "image":  "/ingredients-app/coconut.webp"
    },
    {
        "key":  "Raisins",
        "name_en":  "Raisins",
        "name_fr":  "Raisins secs",
        "name_ar":  "Ø²Ø¨ÙŠØ¨",
        "type_en":  "Pantry Staples",
        "type_fr":  "Articles de garde-manger",
        "type_ar":  "Ù…ÙˆØ§Ø¯ ØºØ°Ø§Ø¦ÙŠØ© Ø£Ø³Ø§Ø³ÙŠØ©",
        "image":  "/ingredients-app/raisins.webp"
    },
    {
        "key":  "Cranberries",
        "name_en":  "Cranberries",
        "name_fr":  "Canneberges",
        "name_ar":  "ØªÙˆØª Ø¨Ø±ÙŠ",
        "type_en":  "Pantry Staples",
        "type_fr":  "Articles de garde-manger",
        "type_ar":  "Ù…ÙˆØ§Ø¯ ØºØ°Ø§Ø¦ÙŠØ© Ø£Ø³Ø§Ø³ÙŠØ©",
        "image":  "/ingredients-app/cranberries.webp"
    }
];