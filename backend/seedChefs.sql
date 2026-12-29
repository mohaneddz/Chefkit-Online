-- Invented and parody chefs for demos. Safe to run again.
-- To undo: delete from public.users where user_id::text like '0c4ef000-%';
-- Their recipes then go back to having no owner.
do $$
declare
  c record;
begin
  for c in select * from (values
  (1,'Gordon Ramsalt','gordonRamsalt','Parody chef. It''s RAW! And it needs salt.',array['Steak','Grills','Meat']::text[],true,9870,14,array['Steak','Meat','Roast Beef','Poultry']),
  (2,'Oum Walima','oumWalima','Parody chef. Measures by eye, never shows her face.',array['Algerian','Couscous','Family meals']::text[],true,9640,12,array['Algerian']),
  (3,'Samira Tabkha','samiraTabkha','Parody chef. If it has no semolina, it is not a recipe.',array['Semolina','Sweets','Ramadan']::text[],true,8720,10,array['Algerian','Moroccan']),
  (4,'Jamie Olive','jamieOlive','Parody chef. Just a drizzle of olive oil. (Empties the bottle.)',array['Quick dinners','Olive oil']::text[],true,8150,12,array['< 30 Mins']),
  (5,'Salt Bey','saltBey','Parody chef. Sprinkles from the elbow.',array['Barbecue','Salt']::text[],true,7930,9,array['Barbecue','Meat']),
  (6,'Amel Benyahia','chef1','Algiers home cooking and Friday couscous',array[]::text[],true,4210,25,array['Moroccan']),
  (7,'Yacine Haddad','chef2','Street food from Oran',array[]::text[],false,380,4,array['Mexican']),
  (8,'Lina Cherif','chef3','Quick weeknight dinners',array[]::text[],true,2630,17,array['Weeknight']),
  (9,'Karim Meziane','chef4','Grills and marinades',array[]::text[],false,940,9,array['Barbecue','Meat']),
  (10,'Sara Boudiaf','chef5','Pastry and Eid sweets',array[]::text[],true,3150,19,array['Pie','Dessert']),
  (11,'Nabil Ferhat','chef6','Seafood from the coast',array[]::text[],false,57,2,array['Seafood','Fish']),
  (12,'Imene Saadi','chef7','Vegetarian everyday meals',array[]::text[],false,1720,13,array['Vegetarian','Vegan','Vegetable']),
  (13,'Walid Amrani','chef8','Breads and doughs',array[]::text[],false,610,7,array['Breads','Yeast Breads']),
  (14,'Nour Belkacem','chef9','Soups for Ramadan',array[]::text[],false,2290,15,array['Lentil','Clear Soup','Chowders','Beans']),
  (15,'Riad Khelifi','chef10','Italian classics at home',array[]::text[],false,145,3,array['Italian','European']),
  (16,'Meriem Ouali','chef11','Healthy lunch boxes',array[]::text[],false,1310,11,array['Healthy']),
  (17,'Sofiane Taleb','chef12','Spice blends and sauces',array[]::text[],false,88,2,array['Sauces','Salad Dressings']),
  (18,'Hana Mansouri','chef13','Breakfast and brunch',array[]::text[],false,1490,12,array['Breakfast','Brunch']),
  (19,'Adel Brahimi','chef14','Slow cooked stews',array[]::text[],false,420,5,array['Stew','One Dish Meal']),
  (20,'Yasmine Kaci','chef15','Cakes and desserts',array[]::text[],false,1105,10,array['Cheesecake','Dessert']),
  (21,'Mourad Zerrouki','chef16','Southern Algerian dishes',array[]::text[],false,34,2,array['African','Moroccan']),
  (22,'Feriel Daoud','chef17','Salads and mezze',array[]::text[],false,760,8,array['Salad Dressings','Greens','Greek']),
  (23,'Ilyes Guerfi','chef18','Student cooking on a budget',array[]::text[],false,505,6,array['Inexpensive','Easy']),
  (24,'Samira Lounis','chef19','Family recipes from Tlemcen',array[]::text[],false,265,4,array['Southwest Asia (middle East)','Lebanese']),
  (25,'Anis Rahmani','chef20','Asian flavours',array[]::text[],false,71,2,array['Asian'])
  ) as v (n, name, avatar, bio, specialties, trending, followers, recipes, tags)
  loop
    insert into public.users (user_id, user_full_name, user_avatar, user_bio, user_specialties,
      user_is_chef, user_is_on_fire, user_followers_count)
    values (('0c4ef000-0000-4000-8000-' || lpad(c.n::text, 12, '0'))::uuid, c.name,
      'https://chefkit-online.vercel.app/chefs/' || c.avatar || '.jpg', c.bio, c.specialties,
      true, c.trending, c.followers)
    on conflict (user_id) do nothing;
    if found then
      update public.recipe set recipe_owner = ('0c4ef000-0000-4000-8000-' || lpad(c.n::text, 12, '0'))::uuid
      where recipe_id in (
        select recipe_id from public.recipe
        where recipe_owner is null and recipe_tags && c.tags and recipe_image_url <> ''
        order by recipe_id limit c.recipes);
    end if;
  end loop;
  -- The Algerian dishes, whose photos ship with the app, go by name.
  update public.recipe set recipe_owner = (case
      when recipe_name in ('Makrout', 'Baghrir', 'Msemen', 'Sfenj', 'Tamina', 'Mesfouf', 'Kesra', 'Matlouh', 'Mhalbi')
        then '0c4ef000-0000-4000-8000-000000000003'
      when recipe_name in ('Zviti', 'Chakhchoukha', 'Berkoukes') then '0c4ef000-0000-4000-8000-000000000021'
      when recipe_name = 'Sardines Chermoula' then '0c4ef000-0000-4000-8000-000000000011'
      else '0c4ef000-0000-4000-8000-000000000002'
    end)::uuid
  where recipe_owner is null and recipe_tags @> array['Algerian'];
  if not exists (select from public.recipe where recipe_owner = '0c4ef000-0000-4000-8000-000000000011' and not recipe_tags @> array['Algerian']) then
    update public.recipe set recipe_owner = '0c4ef000-0000-4000-8000-000000000011'
    where recipe_id in (
      select recipe_id from public.recipe
      where recipe_owner is null and recipe_name ~* '(shrimp|salmon|tuna|grilled fish)' and recipe_image_url <> ''
      order by recipe_id limit 7);
  end if;
  update public.users u
  set user_recipes_count = (select count(*) from public.recipe where recipe_owner = u.user_id)
  where u.user_id::text like '0c4ef000-%';
end $$;

select user_full_name, user_recipes_count, user_is_on_fire from public.users
where user_id::text like '0c4ef000-%' order by user_id;
