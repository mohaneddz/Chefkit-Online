export type Lang = "en" | "fr" | "ar";
export type Text = Record<Lang, string>;

export type Group = "protein" | "fresh" | "pantry" | "dairy" | "spice";
export const GROUPS: Group[] = ["protein", "fresh", "pantry", "dairy", "spice"];
export type Avoid = "meat" | "fish" | "dairy" | "eggs" | "gluten" | "nuts";
export const AVOIDS: Avoid[] = ["meat", "fish", "dairy", "eggs", "gluten", "nuts"];

export interface Ingredient {
  id: string;
  group: Group;
  tag?: Avoid;
  name: Text;
  /** Other words people may type or say, in any language. */
  also?: string[];
  /** A replacement, shown when the ingredient is missing. */
  swap?: Text;
}

const KIND: Record<string, Pick<Ingredient, "group" | "tag">> = {
  chicken_breast: { group: "protein", tag: "meat" },
  ground_beef: { group: "protein", tag: "meat" },
  beef: { group: "protein", tag: "meat" },
  merguez: { group: "protein", tag: "meat" },
  salmon: { group: "protein", tag: "fish" },
  eggs: { group: "protein", tag: "eggs" },
  tuna: { group: "protein", tag: "fish" },
  chickpeas: { group: "protein" },
  lentils: { group: "protein" },
  white_beans: { group: "protein" },
  tomato: { group: "fresh" },
  onion: { group: "fresh" },
  garlic: { group: "fresh" },
  bell_pepper: { group: "fresh" },
  potato: { group: "fresh" },
  carrot: { group: "fresh" },
  spinach: { group: "fresh" },
  broccoli: { group: "fresh" },
  zucchini: { group: "fresh" },
  eggplant: { group: "fresh" },
  peas: { group: "fresh" },
  olives: { group: "fresh" },
  lemon: { group: "fresh" },
  avocado: { group: "fresh" },
  basil: { group: "fresh" },
  coriander: { group: "fresh" },
  rice: { group: "pantry" },
  pasta: { group: "pantry", tag: "gluten" },
  couscous: { group: "pantry", tag: "gluten" },
  bread: { group: "pantry", tag: "gluten" },
  flatbread: { group: "pantry", tag: "gluten" },
  all_purpose_flour: { group: "pantry", tag: "gluten" },
  semolina: { group: "pantry", tag: "gluten" },
  yeast: { group: "pantry" },
  cocoa_powder: { group: "pantry" },
  oats: { group: "pantry", tag: "gluten" },
  tomato_paste: { group: "pantry" },
  sugar: { group: "pantry" },
  honey: { group: "pantry" },
  baking_powder: { group: "pantry" },
  almonds: { group: "pantry", tag: "nuts" },
  raisins: { group: "pantry" },
  vinegar: { group: "pantry" },
  cheddar: { group: "dairy", tag: "dairy" },
  milk: { group: "dairy", tag: "dairy" },
  butter: { group: "dairy", tag: "dairy" },
  yogurt: { group: "dairy", tag: "dairy" },
  cumin: { group: "spice" },
  paprika: { group: "spice" },
  cinnamon: { group: "spice" },
};

const i = (id: string, en: string, fr: string, ar: string, also?: string[], swap?: [string, string, string]): Ingredient => ({
  id,
  ...KIND[id],
  name: { en, fr, ar },
  also,
  swap: swap && { en: swap[0], fr: swap[1], ar: swap[2] },
});

export const INGREDIENTS: Ingredient[] = [
  i("chicken_breast", "Chicken", "Poulet", "دجاج", ["chicken breast", "blanc de poulet", "djaj", "الدجاج"], ["Turkey, cooked the same way", "De la dinde, avec la même cuisson", "ديك رومي بنفس طريقة الطهي"]),
  i("ground_beef", "Minced beef", "Viande hachée", "لحم مفروم", ["ground beef", "minced meat", "mince", "beef", "bœuf haché", "boeuf hache", "كفتة"], ["Minced turkey or chicken", "De la dinde ou du poulet haché", "ديك رومي أو دجاج مفروم"]),
  i("beef", "Beef strips", "Lamelles de bœuf", "شرائح لحم بقري", ["steak", "lamelles de boeuf", "bifteck", "شرائح اللحم"], ["Chicken strips", "Des lamelles de poulet", "شرائح دجاج"]),
  i("merguez", "Merguez", "Merguez", "مرقاز", ["sausage", "sausages", "saucisse", "saucisses"], ["Minced beef with a little cumin and paprika", "De la viande hachée avec un peu de cumin et de paprika", "لحم مفروم مع قليل من الكمون والبابريكا"]),
  i("chickpeas", "Chickpeas", "Pois chiches", "حمص", ["chickpea", "pois chiche", "الحمص"], ["White beans", "Des haricots blancs", "فاصوليا بيضاء"]),
  i("lentils", "Lentils", "Lentilles", "عدس", ["lentil", "lentille", "العدس"], ["Canned chickpeas, added near the end", "Des pois chiches en boîte, ajoutés vers la fin", "حمص معلب يضاف قرب النهاية"]),
  i("white_beans", "White beans", "Haricots blancs", "فاصوليا بيضاء", ["beans", "white bean", "haricot blanc", "loubia", "لوبيا", "فاصوليا"], ["Chickpeas", "Des pois chiches", "حمص"]),
  i("tuna", "Tuna", "Thon", "تونة", ["التونة", "تن"], ["Canned sardines", "Des sardines en boîte", "سردين معلب"]),
  i("salmon", "Salmon", "Saumon", "سلمون", ["fish", "poisson", "سمك"], ["Any firm fish fillet", "Un autre filet de poisson ferme", "أي شرائح سمك متماسكة"]),
  i("eggs", "Eggs", "Œufs", "بيض", ["egg", "oeuf", "oeufs", "œuf", "بيضة", "البيض"]),
  i("tomato", "Tomatoes", "Tomates", "طماطم", ["tomato", "tomate", "الطماطم"], ["Canned tomatoes", "Des tomates en conserve", "طماطم معلبة"]),
  i("onion", "Onion", "Oignon", "بصل", ["onions", "oignons", "البصل"], ["Leek or spring onion", "Du poireau ou de la ciboule", "كراث أو بصل أخضر"]),
  i("garlic", "Garlic", "Ail", "ثوم", ["الثوم"], ["A pinch of garlic powder", "Une pincée d'ail en poudre", "رشة من مسحوق الثوم"]),
  i("bell_pepper", "Peppers", "Poivrons", "فلفل حلو", ["pepper", "bell pepper", "poivron", "فلفل"], ["Courgettes, cooked the same way", "Des courgettes, avec la même cuisson", "كوسة بنفس طريقة الطهي"]),
  i("potato", "Potatoes", "Pommes de terre", "بطاطا", ["potato", "patate", "patates", "pomme de terre", "بطاطس", "البطاطا"], ["Sweet potato, with a shorter cooking time", "De la patate douce, cuite moins longtemps", "بطاطا حلوة مع وقت طهي أقل"]),
  i("carrot", "Carrots", "Carottes", "جزر", ["carrot", "carotte", "الجزر"], ["Pumpkin or sweet potato", "De la courge ou de la patate douce", "يقطين أو بطاطا حلوة"]),
  i("spinach", "Spinach", "Épinards", "سبانخ", ["epinard", "epinards", "السبانخ"], ["Chard leaves", "Des feuilles de blettes", "أوراق السلق"]),
  i("broccoli", "Broccoli", "Brocoli", "بروكلي", ["brocolis"], ["Cauliflower", "Du chou-fleur", "قرنبيط"]),
  i("zucchini", "Courgettes", "Courgettes", "كوسة", ["zucchini", "zucchinis", "courgette", "الكوسة", "قرعة"], ["Aubergine or peppers", "De l'aubergine ou des poivrons", "باذنجان أو فلفل حلو"]),
  i("eggplant", "Aubergines", "Aubergines", "باذنجان", ["eggplant", "aubergine", "الباذنجان"], ["Courgettes", "Des courgettes", "كوسة"]),
  i("peas", "Peas", "Petits pois", "بازلاء", ["pea", "green peas", "petit pois", "جلبانة", "البازلاء"], ["Green beans, cut small", "Des haricots verts coupés petit", "فاصولياء خضراء مقطعة صغيرة"]),
  i("olives", "Olives", "Olives", "زيتون", ["olive", "الزيتون"], ["Capers, but fewer", "Des câpres, en plus petite quantité", "كبر بكمية أقل"]),
  i("lemon", "Lemon", "Citron", "ليمون", ["lemons", "citrons", "الليمون"], ["A little vinegar", "Un peu de vinaigre", "قليل من الخل"]),
  i("avocado", "Avocado", "Avocat", "أفوكادو", ["avocados", "avocats"]),
  i("basil", "Basil", "Basilic", "ريحان", ["حبق"], ["Dried oregano", "De l'origan séché", "زعتر بري مجفف"]),
  i("coriander", "Coriander", "Coriandre", "كزبرة", ["cilantro", "parsley", "persil", "معدنوس", "قزبر"], ["Parsley", "Du persil", "بقدونس"]),
  i("couscous", "Couscous", "Couscous", "كسكس", ["كسكسي", "طعام"], ["Fine bulgur", "Du boulgour fin", "برغل ناعم"]),
  i("rice", "Rice", "Riz", "أرز", ["الأرز", "رز"]),
  i("pasta", "Pasta", "Pâtes", "معكرونة", ["pate", "pates", "macaroni", "spaghetti", "مقرونة"], ["Any other pasta shape", "Une autre forme de pâtes", "أي شكل آخر من المعكرونة"]),
  i("bread", "Bread", "Pain", "خبز", ["الخبز"]),
  i("flatbread", "Flatbread", "Galettes", "خبز رقيق", ["wrap", "wraps", "galette", "tortilla", "tortillas", "رقاق"], ["Any soft bread", "Un autre pain moelleux", "أي خبز طري"]),
  i("all_purpose_flour", "Flour", "Farine", "دقيق", ["فرينة", "طحين"]),
  i("semolina", "Semolina", "Semoule", "سميد", ["semoule de ble", "smid", "السميد"]),
  i("yeast", "Baker's yeast", "Levure de boulanger", "خميرة الخبز", ["yeast", "dry yeast", "levure boulangere", "خميرة"]),
  i("cocoa_powder", "Cocoa", "Cacao", "كاكاو", ["cocoa powder", "cacao en poudre", "الكاكاو"]),
  i("oats", "Oats", "Flocons d'avoine", "شوفان", ["oatmeal", "avoine"]),
  i("cheddar", "Cheese", "Fromage", "جبن", ["cheddar", "الجبن", "جبنة"], ["Any cheese that melts", "Tout fromage qui fond", "أي جبن يذوب"]),
  i("milk", "Milk", "Lait", "حليب", ["الحليب"], ["Unsweetened oat or soy drink", "Une boisson d'avoine ou de soja sans sucre", "مشروب شوفان أو صويا غير محلى"]),
  i("butter", "Butter", "Beurre", "زبدة", ["الزبدة"], ["Oil, in a slightly smaller amount", "De l'huile, en quantité un peu plus petite", "زيت بكمية أقل قليلًا"]),
  i("yogurt", "Yogurt", "Yaourt", "ياغورت", ["yoghurt", "yogourt", "زبادي", "يوغرت"]),
  i("tomato_paste", "Tomato paste", "Concentré de tomate", "معجون طماطم", ["concentre de tomate", "concentre"], ["Fresh tomatoes, cooked for longer", "Des tomates fraîches, cuites plus longtemps", "طماطم طازجة تطهى مدة أطول"]),
  i("sugar", "Sugar", "Sucre", "سكر", ["السكر"], ["Honey, a little less", "Du miel, un peu moins", "عسل بكمية أقل قليلًا"]),
  i("honey", "Honey", "Miel", "عسل", ["العسل"], ["Sugar", "Du sucre", "سكر"]),
  i("baking_powder", "Baking powder", "Levure chimique", "خميرة كيميائية", ["levure"]),
  i("almonds", "Almonds", "Amandes", "لوز", ["almond", "amande", "اللوز"], ["Sesame seeds", "Des graines de sésame", "بذور السمسم"]),
  i("raisins", "Raisins", "Raisins secs", "زبيب", ["raisin sec", "الزبيب"], ["Chopped dried apricots or prunes", "Des abricots secs ou des pruneaux coupés", "مشمش مجفف أو برقوق مقطع"]),
  i("cumin", "Cumin", "Cumin", "كمون", ["الكمون"]),
  i("paprika", "Paprika", "Paprika", "بابريكا", ["فلفل عكري", "felfel akri"]),
  i("cinnamon", "Cinnamon", "Cannelle", "قرفة", ["القرفة"]),
  i("vinegar", "Vinegar", "Vinaigre", "خل", ["الخل"], ["Lemon juice", "Du jus de citron", "عصير ليمون"]),
];

export const INGREDIENT = Object.fromEntries(INGREDIENTS.map((x) => [x.id, x])) as Record<string, Ingredient>;
