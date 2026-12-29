import type { Text } from "./ingredients";

export interface Help {
  id: string;
  /** Words that mean this, without accents, in the three languages. */
  words: RegExp;
  text: Text;
}

const h = (id: string, words: RegExp, en: string, fr: string, ar: string): Help => ({ id, words, text: { en, fr, ar } });

/** Cooking words that a beginner may not know. Also offered under a step in "Guide me". */
export const TERMS: Help[] = [
  h("simmer", /\bsimmer|mijot|fremir|fremissement|نار هادئة|الطهي الهادئ/, "Simmer: cook on low heat with small, slow bubbles. If the bubbles are big and fast, turn the heat down.", "Mijoter : cuire à feu doux avec de petites bulles lentes. Si les bulles sont grosses et rapides, baissez le feu.", "الطهي على نار هادئة: فقاعات صغيرة وبطيئة. إذا كانت الفقاعات كبيرة وسريعة فخفض النار."),
  h("boil", /\bboil|bouill|bouillir|يغلي|تغلي|اغل|غليان|اسلق|سلق/, "Boil: cook in water with big bubbles that do not stop when you stir.", "Faire bouillir : cuire dans l'eau avec de grosses bulles qui continuent même si vous remuez.", "الغلي أو السلق: الطهي في ماء فيه فقاعات كبيرة لا تتوقف مع التحريك."),
  h("knead", /\bknead|petri|اعجن|عجن/, "Knead: push the dough away with your palm, fold it back, turn it and repeat until it is smooth.", "Pétrir : poussez la pâte avec la paume, repliez-la, tournez-la et recommencez jusqu'à ce qu'elle soit lisse.", "العجن: ادفع العجينة براحة يدك ثم اطوها وأدرها وكرر حتى تصبح ناعمة."),
  h("drain", /\bdrain|egoutt|صف |صفه|صفها|تصفية|المصف/, "Drain: pour the food into a strainer so that the water runs out.", "Égoutter : versez les aliments dans une passoire pour enlever l'eau.", "التصفية: اسكب الطعام في مصفاة حتى ينزل الماء."),
  h("grate", /\bgrat(?:e|ed|ing)\b|\brap(?:e|ez|er)\b|ابشر|بشر/, "Grate: rub the food against a grater to make thin strips. Keep your fingers away from the end.", "Râper : frottez l'aliment contre une râpe pour faire de fines lamelles. Éloignez vos doigts à la fin.", "البشر: مرر الطعام على المبشرة لتحصل على شرائح رفيعة. أبعد أصابعك في النهاية."),
  h("beat", /\bbeat|\bwhisk|battez|battre|fouett|اخفق|خفق/, "Beat: stir fast with a fork or whisk until everything is one colour.", "Battre : remuez vite avec une fourchette ou un fouet jusqu'à obtenir une seule couleur.", "الخفق: حرك بسرعة بشوكة أو مضرب حتى يصبح اللون واحدًا."),
  h("mash", /\bmash|\bcrush|ecras|اهرس|هرس/, "Mash: press the soft food with a fork until there are no big pieces.", "Écraser : pressez l'aliment tendre avec une fourchette jusqu'à ce qu'il n'y ait plus de gros morceaux.", "الهرس: اضغط على الطعام الطري بالشوكة حتى تختفي القطع الكبيرة."),
  h("blend", /\bblend|mixez|mixer|الخلاط/, "Blend: mix in a blender until smooth. Let hot food cool a little first, and do not fill the blender.", "Mixer : passez au mixeur jusqu'à obtenir une texture lisse. Laissez d'abord tiédir et ne remplissez pas le mixeur.", "الخلط في الخلاط: اخلط حتى ينعم. اترك الطعام الساخن يبرد قليلًا أولًا ولا تملأ الخلاط."),
  h("golden", /\bgolden|\bbrowned?\b|dorer|dore|يتحمر|تتحمر|تحمير/, "Golden: the outside has turned light brown. Dark brown means the heat is too high.", "Doré : l'extérieur est devenu brun clair. S'il est brun foncé, le feu est trop fort.", "التحمير: يصبح السطح بنيًا فاتحًا. إذا صار بنيًا داكنًا فالنار قوية جدًا."),
  h("rest", /\blet (?:it|them|the \w+) rest|\bresting\b|laissez? reposer|reposer|يرتاح|ترتاح/, "Rest: leave the food alone, without heat, for the time given.", "Laisser reposer : ne touchez plus à la préparation, hors du feu, pendant le temps indiqué.", "الراحة: اترك الطعام دون لمسه وبعيدًا عن النار المدة المذكورة."),
  h("pinch", /\bpinch|pincee|رشة/, "A pinch: what you can hold between your thumb and one finger.", "Une pincée : ce que vous tenez entre le pouce et un doigt.", "رشة: ما تمسكه بين الإبهام وإصبع واحد."),
  h("measures", /\b(?:table|tea) ?spoon|\bcups?\b|cuilleres?|\btasses?\b|ملعقة|ملعقتان|ملاعق|كوب/, "A tablespoon is 15 ml, a teaspoon is 5 ml and a cup is about 240 ml.", "Une cuillère à soupe fait 15 ml, une cuillère à café 5 ml et une tasse environ 240 ml.", "الملعقة الكبيرة 15 مل، والصغيرة 5 مل، والكوب نحو 240 مل."),
];

/** Things that go wrong, and what to do. */
export const RESCUES: Help[] = [
  h("salty", /too (?:much )?salt|trop (?:de sel|sale)|مالح|الملح كثير|كثير من الملح/, "Too salty: add water or more vegetables, then taste again. A little lemon also helps. In a dry dish, serve it with plain rice or bread.", "Trop salé : ajoutez de l'eau ou des légumes, puis goûtez. Un peu de citron aide aussi. Pour un plat sec, servez-le avec du riz nature ou du pain.", "مالح جدًا: أضف ماء أو مزيدًا من الخضر ثم تذوق. قليل من الليمون يساعد أيضًا. إذا كان الطبق جافًا فقدمه مع أرز سادة أو خبز."),
  h("burnt", /\bburn|\bburnt|\bstick|brul|attach|\bcolle|احترق|يحترق|يلتصق|التصق/, "Burning or sticking: take the pan off the heat now. Move the good part to a clean pan without scraping the bottom, add a little water and use lower heat.", "Ça brûle ou ça colle : retirez la casserole du feu. Mettez la partie intacte dans une autre casserole sans gratter le fond, ajoutez un peu d'eau et baissez le feu.", "يحترق أو يلتصق: ارفع القدر عن النار الآن. انقل الجزء السليم إلى قدر نظيف دون كشط القاع، وأضف قليلًا من الماء وخفض النار."),
  h("thin", /too (?:thin|watery|liquid|runny)|trop (?:liquide|clair)|سائل جدا|خفيف جدا|كثير الماء/, "Too thin: cook without a lid for a few more minutes and stir. The extra water goes away.", "Trop liquide : laissez cuire quelques minutes sans couvercle en remuant. L'eau en trop s'évapore.", "سائل جدًا: اطبخ دون غطاء بضع دقائق أخرى مع التحريك حتى يتبخر الماء الزائد."),
  h("thick", /too (?:thick|dry)|trop (?:epais|sec)|كثيف جدا|جاف جدا/, "Too thick or dry: add hot water, two spoons at a time, and stir until you like it.", "Trop épais ou sec : ajoutez de l'eau chaude, deux cuillères à la fois, en remuant.", "كثيف أو جاف جدًا: أضف ماء ساخنًا، ملعقتين في كل مرة، مع التحريك."),
  h("spicy", /too (?:spicy|hot)|trop (?:epice|piquant)|حار جدا/, "Too spicy: serve it with yogurt, bread or rice. More water alone does not help much.", "Trop épicé : servez avec du yaourt, du pain ou du riz. Ajouter seulement de l'eau aide peu.", "حار جدًا: قدمه مع الياغورت أو الخبز أو الأرز. الماء وحده لا يساعد كثيرًا."),
  h("fire", /\bfire\b|on fire|\bflames?\b|prend feu|incendie|flammes|حريق|اشتعل/, "Turn off the heat. If oil burns, cover the pan with a lid and never use water. If the fire does not stop at once, leave and call the emergency services.", "Coupez le feu. Si l'huile brûle, couvrez la casserole et n'utilisez jamais d'eau. Si le feu ne s'arrête pas aussitôt, sortez et appelez les secours.", "أطفئ الموقد. إذا اشتعل الزيت فغط القدر ولا تستعمل الماء أبدًا. إذا لم تنطفئ النار فورًا فاخرج واتصل بالطوارئ."),
  h("keep", /\bleftovers?|\bkeep (?:it|this|them)|\bstore\b|\bfridge|\bfreez|conserv|\brestes?\b|frigo|refrigerat|congel|ثلاجة|احفظ|تجميد|بقايا/, "Leftovers: put them in the fridge within two hours. Eat them within three days, and heat them until steaming hot. Most cooked dishes can also be frozen on the first day.", "Les restes : mettez-les au réfrigérateur dans les deux heures. Mangez-les dans les trois jours, bien réchauffés. La plupart des plats cuits se congèlent aussi le premier jour.", "البقايا: ضعها في الثلاجة خلال ساعتين. كلها خلال ثلاثة أيام بعد تسخينها جيدًا. يمكن أيضًا تجميد معظم الأطباق المطبوخة في اليوم الأول."),
];

/** Safe signs that food is cooked, by kind of food. */
export const COOKED: Record<"chicken" | "mince" | "beef" | "fish" | "eggs", Text> = {
  chicken: { en: "Chicken is ready when the thickest part has no pink and the juice is clear (74 °C with a thermometer).", fr: "Le poulet est prêt quand le morceau le plus épais n'est plus rose et que le jus est clair (74 °C au thermomètre).", ar: "ينضج الدجاج عندما لا يبقى لون وردي في أسمك جزء ويصبح السائل صافيًا (74 درجة بمقياس الحرارة)." },
  mince: { en: "Minced meat and merguez are ready when no pink is left inside (71 °C with a thermometer).", fr: "La viande hachée et les merguez sont prêtes quand l'intérieur n'est plus rose (71 °C au thermomètre).", ar: "ينضج اللحم المفروم والمرقاز عندما لا يبقى لون وردي في الداخل (71 درجة بمقياس الحرارة)." },
  beef: { en: "Thin beef strips are ready when they are brown on all sides.", fr: "Les fines lamelles de bœuf sont prêtes quand elles sont brunes de tous les côtés.", ar: "تنضج شرائح اللحم الرقيقة عندما يصبح لونها بنيًا من كل الجهات." },
  fish: { en: "Fish is ready when it is no longer see-through and breaks easily with a fork (63 °C with a thermometer).", fr: "Le poisson est prêt quand il n'est plus translucide et se défait à la fourchette (63 °C au thermomètre).", ar: "ينضج السمك عندما لا يبقى شفافًا ويتفتت بالشوكة بسهولة (63 درجة بمقياس الحرارة)." },
  eggs: { en: "Eggs are ready when the white is firm. For children, older people and pregnant women, cook the yolk firm too.", fr: "Les œufs sont prêts quand le blanc est ferme. Pour les enfants, les personnes âgées et les femmes enceintes, le jaune doit être ferme aussi.", ar: "ينضج البيض عندما يتماسك البياض. للأطفال وكبار السن والحوامل اطبخ الصفار حتى يتماسك أيضًا." },
};
