// Food difficulty: food values [hunger, saturation modifier].
// Vanilla: strength (hunger x (1 + 2 x saturation)) scaled linearly from 4..20.8 down to 4..14 (steak = 14, cap 15);
//   foods at strength 4 or less and the enchanted golden apple are untouched.
// Fossils cooked meats: strength grows with the creature's adult health (13 smallest .. 39 giants), saturation 0.8.
// Saturation modifier is held at 0.3..0.5 for every food above strength 4 (2026-12-11: high saturation is wasted); same strength, more hunger.
// Uncooked intermediates (Reagenica batter-coated items waiting for the fryer) are weak: [2, 0.2], below raw meat.
// Effects (e.g. golden apple) are kept: the builder starts from the item's existing food properties.
// Mod dishes (generated 2026-12-11): strength = 14 + 11 x ln(cost / 8) up to cost 8, 14 + 6 x ln(cost / 8) above (flattened 2026-12-11), drinks half, min 2. Chain cost = station step
//   (crafting 0.25 (lowered 2026-12-11), furnace/Create/Horse Powered 1, cooking stations 1.5, HaC climate smelting 2, fermenting 4; recomputed after the station move) plus the cost of each
//   distinct ingredient, raw crops 1 and animal products 2, from the live recipe graph. Steak-equivalent at cost 8 = 14. Saturation modifier kept
//   from the mod but held within 0.3..0.5. TofuCraft tofu costs its soy milk + bittern block plus one in-world step (momen two). Vanilla and Fossils values above follow their own rules and are not regenerated.
const FOOD_VALUES = {
 "minecraft:cooked_beef": [
  7,
  0.5
 ],
 "minecraft:cooked_porkchop": [
  7,
  0.5
 ],
 "minecraft:golden_carrot": [
  7,
  0.483
 ],
 "minecraft:cooked_mutton": [
  5,
  0.5
 ],
 "minecraft:cooked_salmon": [
  5,
  0.5
 ],
 "minecraft:golden_apple": [
  4,
  0.5
 ],
 "minecraft:beetroot_soup": [
  5,
  0.444
 ],
 "minecraft:cooked_chicken": [
  5,
  0.444
 ],
 "minecraft:mushroom_stew": [
  5,
  0.444
 ],
 "minecraft:suspicious_stew": [
  5,
  0.444
 ],
 "minecraft:pumpkin_pie": [
  6,
  0.3
 ],
 "minecraft:baked_potato": [
  4,
  0.5
 ],
 "minecraft:bread": [
  4,
  0.5
 ],
 "minecraft:cooked_cod": [
  4,
  0.5
 ],
 "minecraft:cooked_rabbit": [
  4,
  0.5
 ],
 "minecraft:honey_bottle": [
  4,
  0.3
 ],
 "minecraft:carrot": [
  3,
  0.42
 ],
 "minecraft:apple": [
  3,
  0.4
 ],
 "minecraft:chorus_fruit": [
  3,
  0.4
 ],
 "minecraft:spider_eye": [
  2,
  0.5
 ],
 "minecraft:beef": [
  3,
  0.3
 ],
 "minecraft:porkchop": [
  3,
  0.3
 ],
 "minecraft:rabbit": [
  3,
  0.3
 ],
 "minecraft:rotten_flesh": [
  3,
  0.3
 ],
 "fossil:cooked_megalania": [
  14,
  0.5
 ],
 "fossil:cooked_ornitholestes": [
  10,
  0.5
 ],
 "fossil:cooked_parasaurolophus": [
  16,
  0.475
 ],
 "fossil:cooked_pachyrhinosaurus": [
  16,
  0.475
 ],
 "fossil:cooked_diplodocus": [
  20,
  0.475
 ],
 "fossil:cooked_platybelodon": [
  14,
  0.5
 ],
 "fossil:cooked_coelacanth": [
  9,
  0.5
 ],
 "fossil:cooked_stegosaurus": [
  16,
  0.475
 ],
 "fossil:cooked_aquilolamna": [
  10,
  0.5
 ],
 "fossil:cooked_crassigyrinus": [
  10,
  0.5
 ],
 "fossil:cooked_dimetrodon": [
  13,
  0.5
 ],
 "fossil:cooked_triceratops": [
  16,
  0.475
 ],
 "fossil:cooked_walliserops": [
  8,
  0.475
 ],
 "fossil:cooked_confuciusornis": [
  8,
  0.475
 ],
 "fossil:cooked_meganeura": [
  6,
  0.5
 ],
 "fossil:cooked_diplocaulus": [
  8,
  0.475
 ],
 "fossil:cooked_arthropleura": [
  13,
  0.5
 ],
 "fossil:cooked_citipati": [
  10,
  0.5
 ],
 "fossil:cooked_dilophosaurus": [
  13,
  0.5
 ],
 "fossil:cooked_pteranodon": [
  13,
  0.5
 ],
 "fossil:cooked_smilodon": [
  12,
  0.475
 ],
 "fossil:cooked_gastornis": [
  13,
  0.5
 ],
 "fossil:cooked_quetzalcoatlus": [
  14,
  0.5
 ],
 "fossil:cooked_sarcosuchus": [
  16,
  0.475
 ],
 "fossil:cooked_lonchodomas": [
  8,
  0.475
 ],
 "fossil:cooked_mosasaurus": [
  16,
  0.475
 ],
 "fossil:cooked_protoceratops": [
  12,
  0.475
 ],
 "fossil:cooked_compsognathus": [
  8,
  0.475
 ],
 "fossil:cooked_dodo": [
  9,
  0.5
 ],
 "fossil:cooked_nautilus": [
  14,
  0.5
 ],
 "fossil:cooked_tyrannosaurus": [
  16,
  0.475
 ],
 "fossil:cooked_megalograptus": [
  10,
  0.5
 ],
 "fossil:cooked_postosuchus": [
  13,
  0.5
 ],
 "fossil:cooked_dicranurus": [
  8,
  0.475
 ],
 "fossil:cooked_dryosaurus": [
  10,
  0.5
 ],
 "fossil:cooked_henodus": [
  13,
  0.5
 ],
 "fossil:cooked_pachycephalosaurus": [
  12,
  0.475
 ],
 "fossil:cooked_megalodon": [
  16,
  0.475
 ],
 "fossil:cooked_kelenken": [
  14,
  0.5
 ],
 "fossil:cooked_elasmotherium": [
  16,
  0.475
 ],
 "fossil:cooked_quagga": [
  12,
  0.475
 ],
 "fossil:cooked_titanis": [
  14,
  0.5
 ],
 "fossil:cooked_therizinosaurus": [
  16,
  0.475
 ],
 "fossil:cooked_spinosaurus": [
  16,
  0.475
 ],
 "fossil:cooked_velociraptor": [
  10,
  0.5
 ],
 "fossil:cooked_scotoharpes": [
  8,
  0.475
 ],
 "fossil:cooked_edaphosaurus": [
  13,
  0.5
 ],
 "fossil:cooked_dimorphodon": [
  10,
  0.5
 ],
 "fossil:cooked_mammoth": [
  16,
  0.475
 ],
 "fossil:cooked_plesiosaurus": [
  12,
  0.475
 ],
 "fossil:cooked_ichthyosaurus": [
  12,
  0.475
 ],
 "fossil:cooked_sturgeon": [
  9,
  0.5
 ],
 "fossil:cooked_liopleurodon": [
  14,
  0.5
 ],
 "fossil:chicken_soup_cooked": [
  8,
  0.438
 ],
 "fossil:cooked_ankylosaurus": [
  16,
  0.475
 ],
 "fossil:cooked_deinonychus": [
  12,
  0.475
 ],
 "fossil:cooked_tiktaalik": [
  10,
  0.5
 ],
 "fossil:cooked_phorusrhacos": [
  14,
  0.5
 ],
 "fossil:cooked_alligator_gar": [
  9,
  0.5
 ],
 "fossil:cooked_allosaurus": [
  14,
  0.5
 ],
 "fossil:cooked_megaloceros": [
  13,
  0.5
 ],
 "fossil:cooked_psittacosaurus": [
  10,
  0.5
 ],
 "fossil:cooked_brachiosaurus": [
  20,
  0.475
 ],
 "fossil:cooked_ceratosaurus": [
  13,
  0.5
 ],
 "fossil:cooked_gallimimus": [
  13,
  0.5
 ],
 "tofucraft:tofu_chikuwa": [
  2,
  0.5
 ],
 "dcs_climate:food/pancake": [
  12,
  0.3
 ],
 "dcs_climate:food/cup_tea_blue_milk": [
  5,
  0.3
 ],
 "sweetmagic:potatobutter": [
  7,
  0.5
 ],
 "dcs_climate:food/crepe_caramel": [
  13,
  0.3
 ],
 "dcs_climate:food/drink_plum": [
  2,
  0.3
 ],
 "dcs_climate:food/cup_cappuccino_nuts": [
  2,
  0.3
 ],
 "reagenica:beef_stew": [
  9,
  0.5
 ],
 "tofucraft:moyashiohitashi": [
  10,
  0.476
 ],
 "sweetmagic:katsudon": [
  12,
  0.487
 ],
 "dcs_climate:food/stew_tomyumgoong": [
  11,
  0.46
 ],
 "dcs_climate:food/soba_kitsune": [
  11,
  0.307
 ],
 "dcs_climate:food/bread_nuts_baked": [
  5,
  0.457
 ],
 "sweetmagic:salad_ohitasi": [
  10,
  0.466
 ],
 "dcs_climate:food/icecream_melon": [
  9,
  0.339
 ],
 "reagenica:maitake_tempura": [
  1,
  0.5
 ],
 "dcs_climate:food/sashimi_white": [
  2,
  0.303
 ],
 "dcs_climate:food/pasta_ketchup": [
  10,
  0.5
 ],
 "dcs_climate:food/drink_lassi_plane": [
  4,
  0.358
 ],
 "sweetmagic:baked_corn": [
  9,
  0.3
 ],
 "dcs_climate:food/stick_vegi_cooked": [
  7,
  0.3
 ],
 "sweetmagic:icing_cookies": [
  9,
  0.448
 ],
 "dcs_climate:food/deepfry_tonkatsu": [
  9,
  0.359
 ],
 "dcs_climate:food/icecream_cocoa": [
  5,
  0.3
 ],
 "tofucraft:negima": [
  9,
  0.5
 ],
 "urushi:egg_sushi": [
  4,
  0.459
 ],
 "sweetmagic:hotcake": [
  9,
  0.484
 ],
 "quark:cooked_crab_leg": [
  2,
  0.303
 ],
 "urushi:gomoku_gohan": [
  9,
  0.461
 ],
 "reagenica:raw_fried_salmon": [
  2,
  0.2
 ],
 "dcs_climate:food/tempura_fish": [
  7,
  0.406
 ],
 "tofucraft:soulmanju": [
  1,
  0.5
 ],
 "reagenica:nanbanzuke": [
  10,
  0.487
 ],
 "tofucraft:soborotofusaute": [
  11,
  0.484
 ],
 "reagenica:corn_soup": [
  9,
  0.473
 ],
 "dcs_climate:food/ramen_tantan": [
  9,
  0.461
 ],
 "dcs_climate:food/taco_quesadilla": [
  8,
  0.5
 ],
 "dcs_climate:food/stew_cream_salmon": [
  8,
  0.5
 ],
 "reagenica:fugusashi": [
  2,
  0.303
 ],
 "sweetmagic:tri_color_dango": [
  6,
  0.418
 ],
 "urushi:sakura_yokan": [
  5,
  0.5
 ],
 "biomancy:nutrient_bar": [
  1,
  0.5
 ],
 "dcs_climate:food/soup_chinese_crab": [
  8,
  0.5
 ],
 "dcs_climate:food/sandwich_salad": [
  8,
  0.433
 ],
 "sweetmagic:salad_mixoil": [
  10,
  0.5
 ],
 "dcs_climate:food/bottle_sake": [
  5,
  0.3
 ],
 "tofucraft:fukumeni": [
  7,
  0.3
 ],
 "dcs_climate:food/cup_mint": [
  1,
  0.5
 ],
 "dcs_climate:food/icecream_pudding": [
  14,
  0.3
 ],
 "dcs_climate:food/drink_soda_tea": [
  5,
  0.34
 ],
 "sweetmagic:mixed_juice": [
  4,
  0.38
 ],
 "sweetmagic:fried_potato": [
  6,
  0.418
 ],
 "dcs_climate:food/wagashi_kusa": [
  8,
  0.307
 ],
 "dcs_climate:food/donut_rose": [
  12,
  0.311
 ],
 "dcs_climate:food/plate_potato_cooked": [
  6,
  0.476
 ],
 "dcs_climate:food/drink_soda_apple": [
  2,
  0.3
 ],
 "dcs_climate:food/cake_cassata": [
  9,
  0.3
 ],
 "sweetmagic:sunny_side_up": [
  7,
  0.3
 ],
 "dcs_climate:food/hotpot_tofu": [
  8,
  0.5
 ],
 "dcs_climate:food/porridge_simple": [
  3,
  0.492
 ],
 "dcs_climate:food/pasta_puttanesca": [
  9,
  0.5
 ],
 "dcs_climate:food/cup_tea_apple_milk": [
  5,
  0.368
 ],
 "sweetmagic:pizza": [
  11,
  0.476
 ],
 "dcs_climate:food/curry_vegi": [
  9,
  0.5
 ],
 "sweetmagic:yogurt": [
  4,
  0.5
 ],
 "urushi:color_dango": [
  6,
  0.5
 ],
 "dcs_climate:food/kobachi_yakko": [
  9,
  0.5
 ],
 "reagenica:simmered_mizuna_and_mushroom": [
  12,
  0.5
 ],
 "dcs_climate:food/crepe_cream": [
  10,
  0.324
 ],
 "dcs_climate:food/soup_sorrel": [
  9,
  0.461
 ],
 "sweetmagic:butadon": [
  10,
  0.5
 ],
 "urushi:mustard_leaf_and_cod_caviar_gyudon": [
  12,
  0.474
 ],
 "dcs_climate:food/drink_lassi_citrus": [
  4,
  0.349
 ],
 "urushi:tsuna_sushi": [
  4,
  0.459
 ],
 "dcs_climate:food/large_bowl_fish_carpaccio": [
  7,
  0.337
 ],
 "reagenica:meatsauce_spaghetti": [
  9,
  0.5
 ],
 "sweetmagic:ice_strawberrie": [
  9,
  0.463
 ],
 "dcs_climate:food/wabowl_miso_age": [
  10,
  0.5
 ],
 "dcs_climate:food/curry_beans": [
  9,
  0.5
 ],
 "dcs_climate:food/casserole_parmigiana_baked": [
  8,
  0.429
 ],
 "sweetmagic:cake_roll": [
  8,
  0.5
 ],
 "dcs_climate:food/kobachi_white": [
  10,
  0.5
 ],
 "sweetmagic:cookie_jam": [
  9,
  0.5
 ],
 "dcs_climate:food/pizza_sausage_baked": [
  9,
  0.484
 ],
 "dcs_climate:food/drink_soda_grape_white": [
  2,
  0.3
 ],
 "sweetmagic:pumpkin_nituke": [
  3,
  0.492
 ],
 "dcs_climate:food/soup_minestrone": [
  8,
  0.494
 ],
 "tofucraft:moyashiitame": [
  10,
  0.492
 ],
 "dcs_climate:food/plate_big_chicken_cooked": [
  9,
  0.458
 ],
 "sweetmagic:fruit_crepe": [
  12,
  0.3
 ],
 "dcs_climate:food/cake_greentea": [
  6,
  0.3
 ],
 "tofucraft:kinako_mochi": [
  4,
  0.5
 ],
 "dcs_climate:food/drink_pomelo": [
  2,
  0.3
 ],
 "dcs_climate:food/creamsoda_melon": [
  6,
  0.3
 ],
 "reagenica:raw_fried_cod": [
  2,
  0.2
 ],
 "urushi:mandarin_slice": [
  1,
  0.5
 ],
 "sweetmagic:salad_fruit": [
  6,
  0.5
 ],
 "sweetmagic:cooked_rice": [
  3,
  0.369
 ],
 "dcs_climate:food/omelet_vegi": [
  7,
  0.5
 ],
 "dcs_climate:food/cake_jelly_rose": [
  13,
  0.3
 ],
 "dcs_climate:food/drink_mandarin": [
  2,
  0.3
 ],
 "sweetmagic:peppers_with_soy_sauce_and_bonito": [
  10,
  0.467
 ],
 "dcs_climate:food/fried_egg": [
  2,
  0.303
 ],
 "sweetmagic:pretzel": [
  8,
  0.5
 ],
 "dcs_climate:food/curry_green": [
  10,
  0.476
 ],
 "tofucraft:tofu_buns_burger": [
  6,
  0.5
 ],
 "reagenica:fig_and_meat_saute": [
  10,
  0.474
 ],
 "dcs_climate:food/deepfry_croquette_corn": [
  10,
  0.404
 ],
 "dcs_climate:food/soup_cream_shrimp": [
  9,
  0.5
 ],
 "tofucraft:tofugrilled": [
  5,
  0.3
 ],
 "urushi:butadon": [
  11,
  0.498
 ],
 "tofucraft:oage": [
  5,
  0.5
 ],
 "urushi:tkg": [
  4,
  0.38
 ],
 "tofucraft:saltymelon": [
  1,
  0.5
 ],
 "dcs_climate:food/ramen_naeng_myeon": [
  11,
  0.478
 ],
 "sweetmagic:pumpkin_soup": [
  8,
  0.447
 ],
 "dcs_climate:food/dumpling_buckwheat": [
  1,
  0.5
 ],
 "dcs_climate:food/taco_avocado": [
  10,
  0.459
 ],
 "sweetmagic:sushi_egg": [
  11,
  0.458
 ],
 "dcs_climate:food/stew_tomyumgai": [
  11,
  0.46
 ],
 "dcs_climate:food/drink_tea_barley": [
  1,
  0.5
 ],
 "dcs_climate:food/drink_mango": [
  2,
  0.3
 ],
 "reagenica:dango_kinako": [
  10,
  0.456
 ],
 "dcs_climate:food/stew_erwten": [
  8,
  0.449
 ],
 "sweetmagic:icebox_cookie": [
  8,
  0.5
 ],
 "reagenica:salmon_marinade": [
  9,
  0.448
 ],
 "sweetmagic:panna_cotta": [
  9,
  0.477
 ],
 "dcs_climate:food/stew_offal": [
  7,
  0.5
 ],
 "dcs_climate:food/tart_apple_baked": [
  10,
  0.5
 ],
 "sweetmagic:french_toast": [
  11,
  0.437
 ],
 "dcs_climate:food/saute_fuyung_dan": [
  8,
  0.5
 ],
 "sweetmagic:strawberry_tart": [
  9,
  0.5
 ],
 "dcs_climate:food/muesli": [
  5,
  0.327
 ],
 "dcs_climate:food/icecream_guava": [
  9,
  0.339
 ],
 "reagenica:garden_salad": [
  2,
  0.5
 ],
 "reagenica:mayocorn_gunkan": [
  11,
  0.5
 ],
 "dcs_climate:food/pasta_krill": [
  8,
  0.468
 ],
 "dcs_climate:food/oat_milk": [
  1,
  0.5
 ],
 "dcs_climate:food/rice_omerice": [
  12,
  0.5
 ],
 "dcs_climate:food/saute_cashew_chicken": [
  10,
  0.5
 ],
 "urushi:green_onion_and_raw_egg_gyudon": [
  12,
  0.472
 ],
 "sweetmagic:applepie": [
  10,
  0.451
 ],
 "reagenica:pork_onion": [
  12,
  0.498
 ],
 "dcs_climate:food/bottle_wine": [
  3,
  0.3
 ],
 "dcs_climate:food/saute_yuxiang_qiezi": [
  12,
  0.471
 ],
 "dcs_climate:food/plate_pumpkin_cooked": [
  9,
  0.458
 ],
 "sweetmagic:coconut_juice": [
  3,
  0.34
 ],
 "dcs_climate:food/cake_berry": [
  12,
  0.3
 ],
 "dcs_climate:food/deepfry_croquette_crab": [
  10,
  0.423
 ],
 "tofucraft:inari": [
  10,
  0.482
 ],
 "reagenica:ikura_gunkan": [
  11,
  0.493
 ],
 "reagenica:popcorn": [
  1,
  0.5
 ],
 "urushi:salmon_sushi": [
  5,
  0.488
 ],
 "urushi:roasted_rice_cake": [
  2,
  0.5
 ],
 "dcs_climate:food/icecream_berry": [
  9,
  0.339
 ],
 "sweetmagic:white_chocolate": [
  6,
  0.418
 ],
 "urushi:fried_shrimp": [
  7,
  0.5
 ],
 "dcs_climate:food/sundae_peach": [
  11,
  0.31
 ],
 "dcs_climate:food/large_bowl_acqua_pazza": [
  8,
  0.5
 ],
 "dcs_climate:food/stick_chicken_cooked": [
  6,
  0.3
 ],
 "dcs_climate:food/grilled_salmon": [
  5,
  0.3
 ],
 "dcs_climate:food/icecream_nuts": [
  10,
  0.3
 ],
 "dcs_climate:food/crepe_tuna": [
  11,
  0.329
 ],
 "sweetmagic:sukiyaki": [
  11,
  0.469
 ],
 "dcs_climate:food/kobachi_tikuzen": [
  11,
  0.5
 ],
 "sweetmagic:melon_bread": [
  9,
  0.428
 ],
 "sweetmagic:mont_blanc": [
  7,
  0.5
 ],
 "dcs_climate:food/taco_fish": [
  11,
  0.458
 ],
 "dcs_climate:food/saute_mabo_tofu": [
  10,
  0.489
 ],
 "sweetmagic:macaroon": [
  7,
  0.475
 ],
 "sweetmagic:croquette": [
  8,
  0.449
 ],
 "dcs_climate:food/plate_beef_cooked": [
  5,
  0.5
 ],
 "dcs_climate:food/bread_cream_baked": [
  8,
  0.433
 ],
 "tofucraft:hiyayakko": [
  11,
  0.326
 ],
 "sweetmagic:itigo_daihuku": [
  6,
  0.418
 ],
 "rats:confit_byaldi": [
  9,
  0.493
 ],
 "dcs_climate:food/soup_leaves": [
  6,
  0.5
 ],
 "dcs_climate:food/drink_soda_melon": [
  2,
  0.3
 ],
 "dcs_climate:food/drink_vegetable": [
  2,
  0.489
 ],
 "tofucraft:nanbantofu": [
  10,
  0.496
 ],
 "dcs_climate:food/bottle_wine_white": [
  3,
  0.3
 ],
 "dcs_climate:food/deepfry_croquette_potato": [
  9,
  0.39
 ],
 "dcs_climate:food/tempura_prawn": [
  7,
  0.406
 ],
 "dcs_climate:food/cake_butter": [
  10,
  0.33
 ],
 "tofucraft:tofunian_soy_chocolate": [
  5,
  0.349
 ],
 "sweetmagic:vienna_coffee": [
  3,
  0.38
 ],
 "dcs_climate:food/casserole_shepherds_pie_baked": [
  10,
  0.445
 ],
 "dcs_climate:food/chazuke_ume": [
  10,
  0.386
 ],
 "dcs_climate:food/bread_sausage_baked": [
  6,
  0.49
 ],
 "tofucraft:smoketofu": [
  1,
  0.5
 ],
 "sweetmagic:banana_smoothy": [
  8,
  0.488
 ],
 "rats:potato_pancake": [
  1,
  0.5
 ],
 "dcs_climate:food/salad_nuts": [
  3,
  0.3
 ],
 "urushi:matcha_yokan": [
  6,
  0.44
 ],
 "create:builders_tea": [
  1,
  0.5
 ],
 "rats:cheese": [
  2,
  0.303
 ],
 "dcs_climate:food/drink_grape_white": [
  1,
  0.5
 ],
 "urushi:minced_tuna_bowl": [
  5,
  0.437
 ],
 "dcs_climate:food/tart_berry_baked": [
  10,
  0.487
 ],
 "dcs_climate:food/casserole_gratin_onion_baked": [
  9,
  0.436
 ],
 "sweetmagic:donut_strawberrychoco": [
  10,
  0.5
 ],
 "dcs_climate:food/drink_soda_peach": [
  2,
  0.3
 ],
 "dcs_climate:food/hotpot_malatang": [
  7,
  0.5
 ],
 "dcs_climate:food/cup_mallow": [
  1,
  0.5
 ],
 "dcs_climate:food/pasta_squid": [
  8,
  0.5
 ],
 "sweetmagic:amazake": [
  3,
  0.492
 ],
 "sweetmagic:baked_green_onion": [
  3,
  0.444
 ],
 "sweetmagic:applecandy": [
  4,
  0.5
 ],
 "sweetmagic:salad_coleslaw": [
  12,
  0.36
 ],
 "dcs_climate:food/stick_offal_cooked": [
  6,
  0.3
 ],
 "sweetmagic:rum": [
  4,
  0.331
 ],
 "sweetmagic:soy_soup": [
  11,
  0.39
 ],
 "sweetmagic:sushi_salmon": [
  10,
  0.5
 ],
 "dcs_climate:food/wabowl_miso_eggplant": [
  9,
  0.5
 ],
 "dcs_climate:food/cake_jelly_grape": [
  12,
  0.3
 ],
 "urushi:kusa_dango": [
  5,
  0.5
 ],
 "sweetmagic:yule_log": [
  12,
  0.3
 ],
 "sweetmagic:red_bean_dango": [
  6,
  0.433
 ],
 "dcs_climate:food/food_umeboshi": [
  8,
  0.3
 ],
 "dcs_climate:food/cup_rosehip": [
  2,
  0.3
 ],
 "reagenica:sumeshi": [
  10,
  0.5
 ],
 "sweetmagic:milkshake": [
  4,
  0.38
 ],
 "dcs_climate:food/casserole_stuffing_baked": [
  9,
  0.399
 ],
 "dcs_climate:food/cup_tea_berry_milk": [
  5,
  0.368
 ],
 "dcs_climate:food/kobachi_namasu": [
  8,
  0.5
 ],
 "dcs_climate:food/tart_quiche_baked": [
  10,
  0.456
 ],
 "dcs_climate:food/donut_mint": [
  11,
  0.327
 ],
 "dcs_climate:food/saute_green_squid": [
  7,
  0.475
 ],
 "northstar:strawberry_ice_cream": [
  1,
  0.5
 ],
 "tofucraft:tastystew": [
  9,
  0.5
 ],
 "urushi:abura_age": [
  6,
  0.3
 ],
 "sweetmagic:pine_smoothy": [
  7,
  0.406
 ],
 "sweetmagic:omelet": [
  5,
  0.5
 ],
 "dcs_climate:food/icecream_vanilla": [
  11,
  0.3
 ],
 "dcs_climate:food/soup_leek": [
  6,
  0.5
 ],
 "dcs_climate:food/stick_beef_cooked": [
  5,
  0.383
 ],
 "tofucraft:mabodofu": [
  11,
  0.491
 ],
 "dcs_climate:food/tart_cocoa_baked": [
  5,
  0.484
 ],
 "dcs_climate:food/rice_boiled": [
  3,
  0.318
 ],
 "sweetmagic:salad_mixcorn": [
  13,
  0.3
 ],
 "dcs_climate:food/ramen_shoyu": [
  10,
  0.5
 ],
 "tofucraft:hell_mabou": [
  9,
  0.453
 ],
 "rats:herb_bundle": [
  1,
  0.5
 ],
 "dcs_climate:food/chazuke_tarako": [
  9,
  0.352
 ],
 "urushi:rice_ball": [
  1,
  0.5
 ],
 "sweetmagic:cocoa_liqueur": [
  3,
  0.5
 ],
 "sweetmagic:mille_feuille": [
  12,
  0.344
 ],
 "tofucraft:tofuhamburg": [
  1,
  0.5
 ],
 "dcs_climate:food/cup_tea_green_milk": [
  3,
  0.3
 ],
 "dcs_climate:food/stick_corn_cooked": [
  4,
  0.3
 ],
 "dcs_climate:food/stew_bakkutteh": [
  7,
  0.5
 ],
 "reagenica:tomato_soup": [
  8,
  0.5
 ],
 "dcs_climate:food/rice_pilav": [
  7,
  0.449
 ],
 "dcs_climate:food/bread_tortilla_baked": [
  8,
  0.384
 ],
 "dcs_climate:food/cup_cappuccino_cocoa": [
  2,
  0.3
 ],
 "tofucraft:ricetofu": [
  6,
  0.418
 ],
 "sweetmagic:fluit_mix": [
  7,
  0.3
 ],
 "dcs_climate:food/salad_salmon": [
  4,
  0.38
 ],
 "sweetmagic:cheese_gyudon": [
  11,
  0.479
 ],
 "dcs_climate:food/drink_soda_berry": [
  3,
  0.3
 ],
 "dcs_climate:food/deepfry_croquette_pumpkin": [
  9,
  0.407
 ],
 "sweetmagic:donut_choco": [
  10,
  0.5
 ],
 "reagenica:onigiri_salmon": [
  10,
  0.496
 ],
 "dcs_climate:food/soup_chilibeans": [
  8,
  0.494
 ],
 "urushi:cheese_gyudon_with_onsen_egg": [
  12,
  0.484
 ],
 "dcs_climate:food/drink_lemon": [
  2,
  0.3
 ],
 "sweetmagic:butter_role": [
  9,
  0.428
 ],
 "dcs_climate:food/cake_cream_mango": [
  10,
  0.3
 ],
 "reagenica:dango_sanshoku": [
  10,
  0.46
 ],
 "dcs_climate:food/wagashi_sakura": [
  9,
  0.3
 ],
 "dcs_climate:food/tart_quiche_salmon_baked": [
  10,
  0.456
 ],
 "dcs_climate:food/kobachi_flower": [
  12,
  0.497
 ],
 "dcs_climate:food/kobachi_poisson_cru": [
  6,
  0.44
 ],
 "dcs_climate:food/stew_palmnuts": [
  8,
  0.494
 ],
 "dcs_climate:food/phat_thai_chicken": [
  10,
  0.5
 ],
 "dcs_climate:food/ramen_tomyum": [
  11,
  0.5
 ],
 "sweetmagic:condensed_milk_shaved_ice": [
  4,
  0.317
 ],
 "dcs_climate:food/crepe_sugar": [
  9,
  0.306
 ],
 "dcs_climate:food/drink_soda_guava": [
  3,
  0.3
 ],
 "dcs_climate:food/stick_potato_cooked": [
  4,
  0.3
 ],
 "tofucraft:onigiri_salt": [
  3,
  0.369
 ],
 "urushi:tsuna_sashimi": [
  1,
  0.5
 ],
 "sweetmagic:coconuts_cookie": [
  9,
  0.448
 ],
 "dcs_climate:food/cup_tea_black": [
  5,
  0.309
 ],
 "reagenica:roasted_soybeans": [
  1,
  0.5
 ],
 "sweetmagic:scone": [
  8,
  0.5
 ],
 "urushi:yokan": [
  4,
  0.5
 ],
 "tofucraft:soymeatdon": [
  9,
  0.5
 ],
 "urushi:kusa_mochi": [
  5,
  0.5
 ],
 "dcs_climate:food/plate_fish_cooked": [
  5,
  0.5
 ],
 "dcs_climate:food/wagashi_daifuku": [
  9,
  0.3
 ],
 "dcs_climate:food/curry_butter_chicken": [
  10,
  0.5
 ],
 "tofucraft:kinako_bread": [
  7,
  0.5
 ],
 "sweetmagic:canele": [
  10,
  0.47
 ],
 "sweetmagic:apple_jelly": [
  6,
  0.455
 ],
 "dcs_climate:food/iwashi_mentai": [
  13,
  0.3
 ],
 "sweetmagic:eclair": [
  10,
  0.483
 ],
 "dcs_climate:food/galette_complete": [
  9,
  0.5
 ],
 "dcs_climate:food/stew_tomyumpla": [
  11,
  0.46
 ],
 "reagenica:chicken_saute": [
  13,
  0.475
 ],
 "dcs_climate:food/curry_vindaloo": [
  11,
  0.46
 ],
 "dcs_climate:food/kobachi_tuna_avocado": [
  9,
  0.5
 ],
 "dcs_climate:food/grilled_crab": [
  2,
  0.303
 ],
 "dcs_climate:food/dumpling_cereals": [
  1,
  0.5
 ],
 "tofucraft:zunda_ingot": [
  7,
  0.5
 ],
 "sweetmagic:kurikinton": [
  6,
  0.5
 ],
 "dcs_climate:food/plate_meat_cooked": [
  5,
  0.5
 ],
 "dcs_climate:food/stick_fish_cooked": [
  6,
  0.3
 ],
 "urushi:roasted_shiitake": [
  1,
  0.5
 ],
 "dcs_climate:food/pasta_cod": [
  9,
  0.5
 ],
 "urushi:rice_cake": [
  1,
  0.5
 ],
 "sweetmagic:gyuudon": [
  10,
  0.5
 ],
 "dcs_climate:food/hotpot_chicken": [
  8,
  0.5
 ],
 "dcs_climate:food/cake_lemon": [
  12,
  0.3
 ],
 "urushi:yakitori": [
  5,
  0.5
 ],
 "sweetmagic:castella": [
  10,
  0.407
 ],
 "dcs_climate:food/soup_cream_spinach": [
  8,
  0.5
 ],
 "tofucraft:okarastick": [
  4,
  0.38
 ],
 "dcs_climate:food/cup_coffee": [
  3,
  0.3
 ],
 "sweetmagic:sandwich_fruit": [
  10,
  0.463
 ],
 "sweetmagic:dumpling": [
  10,
  0.5
 ],
 "sweetmagic:devil_cake": [
  13,
  0.3
 ],
 "sweetmagic:raspberrypie": [
  9,
  0.5
 ],
 "dcs_climate:food/drink_lassi_mango": [
  4,
  0.349
 ],
 "dcs_climate:food/stew_kharcho": [
  9,
  0.455
 ],
 "dcs_climate:food/icecream_citrus": [
  9,
  0.339
 ],
 "rats:plague_stew": [
  5,
  0.349
 ],
 "sweetmagic:baked_shrimp": [
  5,
  0.327
 ],
 "sweetmagic:sweet_potato": [
  9,
  0.5
 ],
 "dcs_climate:food/udon_simple": [
  9,
  0.311
 ],
 "dcs_climate:food/rice_jambalaya": [
  8,
  0.439
 ],
 "rats:assorted_vegetables": [
  1,
  0.5
 ],
 "dcs_climate:food/sashimi_tuna": [
  2,
  0.303
 ],
 "sweetmagic:imokenpi": [
  7,
  0.319
 ],
 "reagenica:seasoned_gohan": [
  12,
  0.477
 ],
 "sweetmagic:sponge_cake": [
  9,
  0.457
 ],
 "tofucraft:rice_nether_natto": [
  2,
  0.5
 ],
 "urushi:salt_ramen": [
  7,
  0.47
 ],
 "dcs_climate:food/cup_cappuccino": [
  1,
  0.5
 ],
 "urushi:gyudon": [
  11,
  0.5
 ],
 "dcs_climate:food/curry_spinach": [
  9,
  0.5
 ],
 "dcs_climate:food/saute_gan_shao_yu": [
  12,
  0.477
 ],
 "reagenica:cooked_matsutake": [
  1,
  0.5
 ],
 "reagenica:fruit_salad": [
  4,
  0.412
 ],
 "dcs_climate:food/soba_tenpura": [
  12,
  0.3
 ],
 "reagenica:sushi_fugu": [
  11,
  0.481
 ],
 "sweetmagic:riceball_salt": [
  7,
  0.5
 ],
 "dcs_climate:food/stew_cream_mushroom": [
  8,
  0.5
 ],
 "dcs_climate:food/taco_meat": [
  10,
  0.5
 ],
 "reagenica:sushi_seabream": [
  11,
  0.472
 ],
 "sweetmagic:natto_rice": [
  4,
  0.5
 ],
 "dcs_climate:food/pasta_prawn": [
  8,
  0.5
 ],
 "reagenica:onigiri_tunamayo": [
  11,
  0.457
 ],
 "dcs_climate:food/cup_tea_berry": [
  5,
  0.334
 ],
 "urushi:salmon_roe_sushi": [
  6,
  0.5
 ],
 "sweetmagic:berryorange_juice": [
  3,
  0.3
 ],
 "dcs_climate:food/kobachi_taro_squid": [
  11,
  0.477
 ],
 "urushi:karaage": [
  9,
  0.5
 ],
 "sweetmagic:gateau_chocolat": [
  5,
  0.5
 ],
 "dcs_climate:food/cup_saffron": [
  1,
  0.5
 ],
 "dcs_climate:food/rice_hainan_chicken": [
  7,
  0.5
 ],
 "sweetmagic:caramel_popcorn": [
  10,
  0.339
 ],
 "sweetmagic:kurigohan": [
  7,
  0.5
 ],
 "dcs_climate:food/donut_cinnamon": [
  11,
  0.314
 ],
 "dcs_climate:food/rice_taimeshi": [
  7,
  0.449
 ],
 "sweetmagic:salmondon": [
  10,
  0.5
 ],
 "dcs_climate:food/ramen_laksa": [
  11,
  0.467
 ],
 "dcs_climate:food/chazuke_tai": [
  9,
  0.406
 ],
 "northstar:ice_cream_cone": [
  4,
  0.3
 ],
 "dcs_climate:food/rice_fish": [
  8,
  0.362
 ],
 "tofucraft:nattohiyayakko": [
  11,
  0.343
 ],
 "dcs_climate:food/cake_cream_vanilla": [
  10,
  0.3
 ],
 "sweetmagic:choco_pie": [
  9,
  0.5
 ],
 "dcs_climate:food/plate_bone_marrow_cooked": [
  6,
  0.5
 ],
 "sweetmagic:sweet_and_sour_pork": [
  11,
  0.5
 ],
 "dcs_climate:food/dumpling_tubers": [
  1,
  0.5
 ],
 "dcs_climate:food/sweetpotato_cassava_cooked": [
  2,
  0.3
 ],
 "dcs_climate:food/curry_biriyani": [
  11,
  0.5
 ],
 "tofucraft:okara_donut": [
  4,
  0.38
 ],
 "dcs_climate:food/soup_cream_corn": [
  8,
  0.5
 ],
 "sweetmagic:japanese_fried_chicken": [
  13,
  0.3
 ],
 "urushi:inari": [
  7,
  0.46
 ],
 "dcs_climate:food/kobachi_chicken": [
  11,
  0.467
 ],
 "dcs_climate:food/soup_cream_potato": [
  8,
  0.5
 ],
 "urushi:mitarashi_dango": [
  6,
  0.44
 ],
 "sweetmagic:waffle": [
  9,
  0.457
 ],
 "sweetmagic:pork_soup": [
  10,
  0.5
 ],
 "dcs_climate:food/donut_cocoa": [
  6,
  0.3
 ],
 "tofucraft:tofusteak": [
  1,
  0.5
 ],
 "dcs_climate:food/salad_melon": [
  3,
  0.3
 ],
 "tofucraft:pudding_soymilk": [
  4,
  0.335
 ],
 "tofucraft:crimson_soup": [
  4,
  0.489
 ],
 "dcs_climate:food/udon_kitsune": [
  11,
  0.3
 ],
 "dcs_climate:food/cake_tarte_tatin": [
  11,
  0.3
 ],
 "dcs_climate:food/rice_napa": [
  4,
  0.412
 ],
 "sweetmagic:seaplant_soup": [
  9,
  0.3
 ],
 "sweetmagic:saba_miso": [
  9,
  0.5
 ],
 "sweetmagic:german_tree_cake": [
  9,
  0.5
 ],
 "rats:rat_burger": [
  5,
  0.457
 ],
 "urushi:sweetfish_with_salt": [
  2,
  0.5
 ],
 "dcs_climate:food/omelet_basic": [
  6,
  0.418
 ],
 "sweetmagic:marshmallow": [
  7,
  0.5
 ],
 "dcs_climate:food/pasta_oil": [
  7,
  0.5
 ],
 "dcs_climate:food/porridge_milk": [
  2,
  0.5
 ],
 "reagenica:candied_fig": [
  9,
  0.5
 ],
 "dcs_climate:food/plate_stuffed_bellpepper_cooked": [
  9,
  0.458
 ],
 "reagenica:tarako": [
  1,
  0.5
 ],
 "dcs_climate:food/deepfry_karaage": [
  9,
  0.359
 ],
 "dcs_climate:food/casserole_janssons_frestelese_baked": [
  11,
  0.366
 ],
 "dcs_climate:food/pasta_carbonara": [
  9,
  0.5
 ],
 "sweetmagic:bagel": [
  6,
  0.433
 ],
 "dcs_climate:food/tart_peach_baked": [
  11,
  0.456
 ],
 "tofucraft:misodengaku": [
  9,
  0.5
 ],
 "dcs_climate:food/crepe_baked": [
  5,
  0.3
 ],
 "tofucraft:hell_red_soup": [
  8,
  0.5
 ],
 "tofucraft:zundamanju": [
  6,
  0.3
 ],
 "dcs_climate:food/donut_berry": [
  11,
  0.327
 ],
 "sweetmagic:cheese_cake": [
  10,
  0.455
 ],
 "sweetmagic:kiritanpo": [
  7,
  0.455
 ],
 "sweetmagic:chocolate_muffin": [
  10,
  0.383
 ],
 "dcs_climate:food/sausage_curry": [
  11,
  0.5
 ],
 "dcs_climate:food/drink_soda_plum": [
  3,
  0.3
 ],
 "dcs_climate:food/soup_gaspacho": [
  7,
  0.5
 ],
 "dcs_climate:food/rice_jollof": [
  8,
  0.439
 ],
 "urushi:so": [
  1,
  0.5
 ],
 "dcs_climate:food/wabowl_miso_carp": [
  10,
  0.484
 ],
 "reagenica:pizza_margherita": [
  7,
  0.5
 ],
 "reagenica:mentaiko": [
  12,
  0.491
 ],
 "reagenica:raisin_bread": [
  2,
  0.5
 ],
 "tofucraft:steamed_bread": [
  5,
  0.372
 ],
 "sweetmagic:salad_caesar": [
  12,
  0.475
 ],
 "dcs_climate:food/drink_soda_mango": [
  3,
  0.3
 ],
 "tofucraft:meatwrapped_yuba": [
  4,
  0.459
 ],
 "dcs_climate:food/pizza_mentai_baked": [
  10,
  0.482
 ],
 "sweetmagic:raw_egg_rice": [
  5,
  0.5
 ],
 "sweetmagic:hamburger": [
  13,
  0.5
 ],
 "dcs_climate:food/curry_rice": [
  10,
  0.467
 ],
 "dcs_climate:food/sandwich_salmon": [
  8,
  0.417
 ],
 "sweetmagic:steak_hamburg": [
  6,
  0.413
 ],
 "sweetmagic:cafe_latte": [
  3,
  0.418
 ],
 "reagenica:onigiri_miso": [
  11,
  0.478
 ],
 "tofucraft:tofusomenbowl_glass": [
  13,
  0.3
 ],
 "sweetmagic:baked_banana": [
  3,
  0.444
 ],
 "dcs_climate:food/drink_soda_grape": [
  2,
  0.3
 ],
 "dcs_climate:food/zarusoba_siso": [
  14,
  0.3
 ],
 "dcs_climate:food/tempura_umesiso": [
  10,
  0.393
 ],
 "reagenica:kakiage": [
  6,
  0.483
 ],
 "create:honeyed_apple": [
  8,
  0.443
 ],
 "sweetmagic:roll_cabbage": [
  9,
  0.5
 ],
 "tofucraft:yakionigiri_shoyu": [
  9,
  0.455
 ],
 "reagenica:maitake_salmon_gohan": [
  12,
  0.477
 ],
 "dcs_climate:food/stick_lettuce_cooked": [
  7,
  0.3
 ],
 "dcs_climate:food/large_bowl_fish": [
  8,
  0.439
 ],
 "sweetmagic:lemon_cookie": [
  9,
  0.481
 ],
 "dcs_climate:food/curry_massaman": [
  10,
  0.451
 ],
 "tofucraft:yakionigiri_miso": [
  9,
  0.455
 ],
 "dcs_climate:food/sandwich_egg": [
  6,
  0.455
 ],
 "dcs_climate:food/sandwich_fruit": [
  8,
  0.3
 ],
 "sweetmagic:blueberry_muffin": [
  9,
  0.481
 ],
 "dcs_climate:food/cup_coffee_cardamom": [
  3,
  0.403
 ],
 "dcs_climate:food/kobachi_pumpkin": [
  11,
  0.456
 ],
 "reagenica:fig_vinegar_drink": [
  4,
  0.5
 ],
 "sweetmagic:sandwich": [
  10,
  0.5
 ],
 "sweetmagic:spinach_egg": [
  10,
  0.5
 ],
 "dcs_climate:food/ramen_tantan_sesami": [
  9,
  0.461
 ],
 "dcs_climate:food/salad_tofu": [
  8,
  0.3
 ],
 "sweetmagic:baked_sweetpotato": [
  5,
  0.383
 ],
 "dcs_climate:food/tempura_vegi": [
  10,
  0.3
 ],
 "sweetmagic:lemon_shaved_ice": [
  7,
  0.3
 ],
 "dcs_climate:food/drink_guava": [
  2,
  0.3
 ],
 "tofucraft:monster_jerky": [
  4,
  0.3
 ],
 "tofucraft:nanban": [
  10,
  0.473
 ],
 "sweetmagic:fish_and_chips": [
  10,
  0.451
 ],
 "dcs_climate:food/food_tsukemono": [
  7,
  0.3
 ],
 "dcs_climate:food/rice_mushroom": [
  4,
  0.459
 ],
 "dcs_climate:food/rice_paellia": [
  8,
  0.477
 ],
 "sweetmagic:youkan": [
  6,
  0.469
 ],
 "dcs_climate:food/drink_apple": [
  1,
  0.5
 ],
 "sweetmagic:ice_choco": [
  10,
  0.46
 ],
 "dcs_climate:food/saute_baiqieji": [
  8,
  0.477
 ],
 "urushi:shrimp_sushi": [
  4,
  0.459
 ],
 "sweetmagic:sauteed_mushrooms": [
  8,
  0.498
 ],
 "sweetmagic:honey_lemon": [
  3,
  0.318
 ],
 "dcs_climate:food/cup_tea_lemon": [
  5,
  0.34
 ],
 "urushi:syari": [
  1,
  0.5
 ],
 "reagenica:berry_vinegar_drink": [
  4,
  0.5
 ],
 "dcs_climate:food/food_yogult": [
  7,
  0.319
 ],
 "dcs_climate:food/saute_koushuiji": [
  11,
  0.5
 ],
 "dcs_climate:food/donut_coconut": [
  11,
  0.327
 ],
 "dcs_climate:food/sausage_saute": [
  9,
  0.497
 ],
 "dcs_climate:food/bread_square_baked": [
  3,
  0.3
 ],
 "sweetmagic:strawberry_jelly": [
  6,
  0.455
 ],
 "dcs_climate:food/zarusoba": [
  14,
  0.3
 ],
 "dcs_climate:food/porridge_saffron": [
  8,
  0.5
 ],
 "dcs_climate:food/pizza_tomato_baked": [
  6,
  0.5
 ],
 "sweetmagic:maritozzo": [
  12,
  0.3
 ],
 "create:sweet_roll": [
  3,
  0.5
 ],
 "tofucraft:cooked_tofufish": [
  2,
  0.303
 ],
 "dcs_climate:food/soup_cream_parsnip": [
  8,
  0.5
 ],
 "sweetmagic:butter_toast": [
  8,
  0.38
 ],
 "dcs_climate:food/ramen_okinawa": [
  11,
  0.5
 ],
 "dcs_climate:food/bread_flat_baked": [
  2,
  0.5
 ],
 "dcs_climate:food/sweetpotato_cooked": [
  4,
  0.331
 ],
 "tofucraft:soy_chocolate": [
  4,
  0.3
 ],
 "dcs_climate:food/food_sauerkraut": [
  9,
  0.306
 ],
 "sweetmagic:coconut_milk_liqueur": [
  4,
  0.466
 ],
 "dcs_climate:food/stick_eggplant_cooked": [
  4,
  0.3
 ],
 "dcs_climate:food/plate_big_garlic_cooked": [
  8,
  0.462
 ],
 "tofucraft:chikuwa": [
  6,
  0.49
 ],
 "rats:string_cheese": [
  4,
  0.3
 ],
 "dcs_climate:food/kobachi_skipjack_avocado": [
  9,
  0.5
 ],
 "tofucraft:goheimochi": [
  9,
  0.484
 ],
 "dcs_climate:food/phat_thai_prawn": [
  10,
  0.5
 ],
 "dcs_climate:food/crepe_berry": [
  13,
  0.3
 ],
 "dcs_climate:food/kobachi_age": [
  11,
  0.5
 ],
 "dcs_climate:food/hotpot_crab": [
  8,
  0.494
 ],
 "sweetmagic:cream_filled_roll": [
  10,
  0.492
 ],
 "dcs_climate:food/saute_sanbeiji": [
  10,
  0.5
 ],
 "dcs_climate:food/cup_caffe_latte": [
  1,
  0.5
 ],
 "reagenica:carrot_stick_with_misomayo": [
  9,
  0.5
 ],
 "tofucraft:ricesoborotofu": [
  10,
  0.489
 ],
 "sweetmagic:cream_puff": [
  10,
  0.451
 ],
 "dcs_climate:food/cup_hibiscus": [
  2,
  0.3
 ],
 "sweetmagic:cream_brulee": [
  8,
  0.449
 ],
 "dcs_climate:food/saute_green": [
  5,
  0.5
 ],
 "rats:cooked_rat": [
  1,
  0.5
 ],
 "reagenica:beans_soup": [
  9,
  0.467
 ],
 "dcs_climate:food/wabowl_miso_tofu": [
  10,
  0.5
 ],
 "dcs_climate:food/casserole_gratin_shrimp_baked": [
  11,
  0.386
 ],
 "dcs_climate:food/sashimi_salmon": [
  2,
  0.303
 ],
 "sweetmagic:salmon_meuniere": [
  8,
  0.5
 ],
 "reagenica:fried_salmon": [
  7,
  0.5
 ],
 "dcs_climate:food/plate_stuffed_paprika_cooked": [
  9,
  0.458
 ],
 "dcs_climate:food/soup_tarator": [
  8,
  0.5
 ],
 "dcs_climate:food/food_kimchi": [
  11,
  0.3
 ],
 "tofucraft:agedashi_tofu": [
  10,
  0.495
 ],
 "dcs_climate:food/rice_ketchup": [
  10,
  0.5
 ],
 "reagenica:ginkgo_gohan": [
  10,
  0.478
 ],
 "dcs_climate:food/cup_tea_apple": [
  5,
  0.334
 ],
 "dcs_climate:food/zarusoba_tea": [
  7,
  0.3
 ],
 "sweetmagic:ogura_toast": [
  10,
  0.486
 ],
 "dcs_climate:food/rice_chaofan": [
  8,
  0.5
 ],
 "reagenica:chicken_saute_with_potato": [
  13,
  0.475
 ],
 "dcs_climate:food/soba_simple": [
  10,
  0.3
 ],
 "dcs_climate:food/salad_citrus": [
  3,
  0.3
 ],
 "dcs_climate:food/deepfry_croquette_fish": [
  10,
  0.356
 ],
 "reagenica:meat_wine": [
  5,
  0.465
 ],
 "urushi:squid_sushi": [
  5,
  0.488
 ],
 "dcs_climate:food/curry_fish": [
  10,
  0.451
 ],
 "sweetmagic:baked_eggplant": [
  5,
  0.327
 ],
 "urushi:sakura_mochi": [
  5,
  0.5
 ],
 "reagenica:corn_bread": [
  2,
  0.5
 ],
 "tofucraft:rice_nether_natto_leek": [
  4,
  0.459
 ],
 "dcs_climate:food/sandwich_reuben": [
  11,
  0.38
 ],
 "dcs_climate:food/kobachi_pork": [
  10,
  0.487
 ],
 "dcs_climate:food/udon_tenpura": [
  11,
  0.325
 ],
 "sweetmagic:tiramisu": [
  10,
  0.301
 ],
 "dcs_climate:food/casserole_moussaka_baked": [
  10,
  0.388
 ],
 "dcs_climate:food/ramen_tonkotsu": [
  9,
  0.484
 ],
 "dcs_climate:food/pizza_margherita_baked": [
  8,
  0.481
 ],
 "reagenica:roasted_ginkgo": [
  1,
  0.5
 ],
 "tofucraft:ricenattoleek": [
  4,
  0.459
 ],
 "dcs_climate:food/soup_chinese_egg": [
  8,
  0.459
 ],
 "reagenica:raw_kakiage": [
  2,
  0.2
 ],
 "dcs_climate:food/drink_melon": [
  1,
  0.5
 ],
 "sweetmagic:salmon_carpaccio": [
  7,
  0.495
 ],
 "dcs_climate:food/stick_mutton_cooked": [
  6,
  0.3
 ],
 "reagenica:pizza_corn": [
  7,
  0.5
 ],
 "sweetmagic:fruit_wine": [
  1,
  0.5
 ],
 "urushi:pickled_japanese_apricot": [
  1,
  0.5
 ],
 "dcs_climate:food/pasta_beef": [
  9,
  0.5
 ],
 "dcs_climate:food/stew_consomme_vegetable": [
  8,
  0.494
 ],
 "dcs_climate:food/cup_cocoa_milk": [
  3,
  0.3
 ],
 "reagenica:cooked_onion": [
  1,
  0.5
 ],
 "dcs_climate:food/tart_quiche_cod_baked": [
  10,
  0.456
 ],
 "dcs_climate:food/soup_cream_pumpkin": [
  8,
  0.5
 ],
 "tofucraft:tttburger": [
  8,
  0.447
 ],
 "tofucraft:miso_cheese_dengaku": [
  10,
  0.451
 ],
 "tofucraft:tofuegg": [
  8,
  0.3
 ],
 "dcs_climate:food/donut_jelly": [
  12,
  0.3
 ],
 "dcs_climate:food/icecream_watermelon": [
  10,
  0.3
 ],
 "tofucraft:ricenatto": [
  2,
  0.5
 ],
 "dcs_climate:food/cup_tea_black_milk": [
  5,
  0.346
 ],
 "sweetmagic:riceball_grilled": [
  11,
  0.418
 ],
 "tofucraft:soy_karaage": [
  9,
  0.5
 ],
 "dcs_climate:food/creamsoda_mallow": [
  6,
  0.3
 ],
 "sweetmagic:softcream_strawberry": [
  8,
  0.493
 ],
 "sweetmagic:short_cake": [
  7,
  0.5
 ],
 "tofucraft:onigiri": [
  1,
  0.5
 ],
 "sweetmagic:orange_jelly": [
  6,
  0.455
 ],
 "reagenica:nori": [
  1,
  0.5
 ],
 "dcs_climate:food/cup_tea_chai": [
  5,
  0.357
 ],
 "sweetmagic:peach_compote": [
  4,
  0.5
 ],
 "sweetmagic:pork_cutlet": [
  8,
  0.453
 ],
 "reagenica:pot_au_feu": [
  9,
  0.5
 ],
 "sweetmagic:peppers_stuffed_with_meat": [
  11,
  0.496
 ],
 "sweetmagic:jam_toast": [
  10,
  0.396
 ],
 "dcs_climate:food/ramen_houtou": [
  10,
  0.5
 ],
 "dcs_climate:food/fish_meuniere": [
  9,
  0.33
 ],
 "sweetmagic:strawberry_milk": [
  3,
  0.418
 ],
 "dcs_climate:food/rice_seki": [
  4,
  0.459
 ],
 "dcs_climate:food/sashimi_blue": [
  2,
  0.303
 ],
 "sweetmagic:omelet_rice": [
  11,
  0.5
 ],
 "reagenica:onion_soup": [
  9,
  0.467
 ],
 "dcs_climate:food/saute_yuxiang_rousi": [
  12,
  0.484
 ],
 "urushi:cheese_gyudon": [
  12,
  0.469
 ],
 "reagenica:onigiri_soysauce": [
  11,
  0.478
 ],
 "sweetmagic:chocolate": [
  6,
  0.418
 ],
 "dcs_climate:food/kobachi_radish_squid": [
  11,
  0.477
 ],
 "dcs_climate:food/stick_pork_cooked": [
  5,
  0.383
 ],
 "tofucraft:riceburger": [
  7,
  0.449
 ],
 "dcs_climate:food/drink_soda_blue": [
  3,
  0.3
 ],
 "urushi:cooked_sweetfish_with_salt": [
  4,
  0.412
 ],
 "tofucraft:kinakomanju": [
  5,
  0.327
 ],
 "dcs_climate:food/cup_cocoa": [
  2,
  0.3
 ],
 "sweetmagic:steamed_bun": [
  5,
  0.5
 ],
 "sweetmagic:fried_rice": [
  11,
  0.496
 ],
 "dcs_climate:food/drink_milkshake": [
  5,
  0.315
 ],
 "sweetmagic:softcream_chocolate": [
  10,
  0.454
 ],
 "sweetmagic:riceball_salmon": [
  8,
  0.5
 ],
 "dcs_climate:food/salad_potato": [
  6,
  0.3
 ],
 "urushi:gravel_sushi": [
  3,
  0.444
 ],
 "dcs_climate:food/cup_coffee_milk": [
  4,
  0.3
 ],
 "dcs_climate:food/bread_round_baked": [
  2,
  0.393
 ],
 "dcs_climate:food/sashimi_squid": [
  2,
  0.303
 ],
 "dcs_climate:food/stew_borsch": [
  9,
  0.461
 ],
 "dcs_climate:food/wabowl_miso_pork": [
  10,
  0.5
 ],
 "dcs_climate:food/drink_soda_citrus": [
  3,
  0.3
 ],
 "dcs_climate:food/ramen_lanzhou_beef": [
  9,
  0.455
 ],
 "tofucraft:tofucookie": [
  5,
  0.349
 ],
 "dcs_climate:food/simmered_fish": [
  14,
  0.3
 ],
 "dcs_climate:food/bread_corn_baked": [
  8,
  0.419
 ],
 "dcs_climate:food/soba_tsukimi": [
  11,
  0.3
 ],
 "sweetmagic:witch_cake": [
  10,
  0.5
 ],
 "dcs_climate:food/cup_hot_milk": [
  1,
  0.5
 ],
 "dcs_climate:food/large_bowl_lamb": [
  9,
  0.467
 ],
 "dcs_climate:food/sundae_affogato": [
  10,
  0.324
 ],
 "mna:mana_coffee": [
  3,
  0.469
 ],
 "dcs_climate:food/bottle_beer": [
  5,
  0.3
 ],
 "sweetmagic:peach_jelly": [
  6,
  0.455
 ],
 "reagenica:pumpkin_tempura": [
  4,
  0.474
 ],
 "dcs_climate:food/pizza_romana_baked": [
  10,
  0.474
 ],
 "sweetmagic:japanese_mixed_rice": [
  11,
  0.5
 ],
 "dcs_climate:food/tart_pistachio_baked": [
  10,
  0.484
 ],
 "dcs_climate:food/large_bowl_beef": [
  9,
  0.467
 ],
 "rats:potato_knishes": [
  10,
  0.452
 ],
 "sweetmagic:croissant": [
  9,
  0.483
 ],
 "dcs_climate:food/crepe_cocoa": [
  6,
  0.319
 ],
 "dcs_climate:food/kobachi_bamboo": [
  11,
  0.456
 ],
 "sweetmagic:salad_caprese": [
  9,
  0.3
 ],
 "reagenica:matsutake_gohan": [
  10,
  0.463
 ],
 "dcs_climate:food/drink_grape": [
  1,
  0.5
 ],
 "urushi:baked_mochocho": [
  7,
  0.485
 ],
 "tofucraft:nethermanju": [
  1,
  0.5
 ],
 "dcs_climate:food/cup_mallow_lemon": [
  2,
  0.3
 ],
 "dcs_climate:food/cup_tea_green": [
  2,
  0.3
 ],
 "reagenica:sushi": [
  11,
  0.481
 ],
 "create:chocolate_glazed_berries": [
  5,
  0.454
 ],
 "sweetmagic:stew": [
  9,
  0.5
 ],
 "dcs_climate:food/fried_egg_bacon": [
  8,
  0.5
 ],
 "dcs_climate:food/cup_tea_green_sakura": [
  2,
  0.459
 ],
 "sweetmagic:cup_cake": [
  4,
  0.5
 ],
 "reagenica:gohan": [
  9,
  0.478
 ],
 "dcs_climate:food/cup_cappuccino_syrup": [
  5,
  0.3
 ],
 "dcs_climate:food/bread_cinnamon_baked": [
  6,
  0.38
 ],
 "urushi:ohagi": [
  4,
  0.5
 ],
 "dcs_climate:food/saute_gan_shao_xia": [
  9,
  0.484
 ],
 "tofucraft:red_soup": [
  9,
  0.5
 ],
 "dcs_climate:food/stew_lampredotto": [
  6,
  0.476
 ],
 "sweetmagic:madeleine": [
  9,
  0.5
 ],
 "tofucraft:koyadofustew": [
  11,
  0.362
 ],
 "dcs_climate:food/drink_berry": [
  2,
  0.3
 ],
 "reagenica:onigiri_mentai": [
  13,
  0.494
 ],
 "dcs_climate:food/soup_jute": [
  9,
  0.445
 ],
 "dcs_climate:food/tart_lemon_baked": [
  9,
  0.5
 ],
 "dcs_climate:food/curry_red": [
  10,
  0.476
 ],
 "tofucraft:edamame_rice": [
  3,
  0.369
 ],
 "tofucraft:steamed_bread_cocoa": [
  4,
  0.38
 ],
 "sweetmagic:boiled_edamame": [
  3,
  0.42
 ],
 "dcs_climate:food/sandwich_blt": [
  10,
  0.356
 ],
 "dcs_climate:food/rice_barley": [
  1,
  0.5
 ],
 "tofucraft:tastybeefstew": [
  9,
  0.5
 ],
 "reagenica:oyakodon": [
  12,
  0.5
 ],
 "dcs_climate:food/chazuke_sake": [
  5,
  0.33
 ],
 "dcs_climate:food/wabowl_shiruko": [
  5,
  0.5
 ],
 "dcs_climate:food/plate_legs_cooked": [
  4,
  0.5
 ],
 "tofucraft:tofuminced": [
  7,
  0.319
 ],
 "dcs_climate:food/tart_quiche_potato_baked": [
  9,
  0.5
 ],
 "reagenica:sausage": [
  11,
  0.466
 ],
 "sweetmagic:cake_chiffon": [
  6,
  0.5
 ],
 "tofucraft:tofuzunda": [
  10,
  0.3
 ],
 "dcs_climate:food/icecream_grape": [
  9,
  0.339
 ],
 "dcs_climate:food/kobachi_sweetpotato": [
  5,
  0.5
 ],
 "reagenica:raw_tonkatsu": [
  2,
  0.2
 ],
 "sweetmagic:softcream_vannila": [
  10,
  0.335
 ],
 "dcs_climate:food/tempura_ikaten": [
  7,
  0.406
 ],
 "dcs_climate:food/stew_cream_shrimp": [
  8,
  0.5
 ],
 "reagenica:chawanmushi": [
  10,
  0.5
 ],
 "dcs_climate:food/pizza_tonno_baked": [
  9,
  0.455
 ],
 "sweetmagic:talttatan": [
  9,
  0.5
 ],
 "sweetmagic:apple_muffin": [
  9,
  0.481
 ],
 "reagenica:tonkatsu": [
  7,
  0.5
 ],
 "dcs_climate:food/large_bowl_cabbage": [
  7,
  0.5
 ],
 "sweetmagic:sandwitch_egg": [
  10,
  0.5
 ],
 "sweetmagic:buridaikon": [
  10,
  0.425
 ],
 "reagenica:raw_pumpkin_tempura": [
  2,
  0.2
 ],
 "urushi:hiyayakko": [
  5,
  0.349
 ],
 "dcs_climate:food/crepe_apple": [
  13,
  0.3
 ],
 "tofucraft:apricotjerry_bread": [
  5,
  0.5
 ],
 "sweetmagic:choko_cornet": [
  12,
  0.415
 ],
 "sweetmagic:toast": [
  10,
  0.313
 ],
 "tofucraft:zunda_mochi": [
  5,
  0.437
 ],
 "dcs_climate:food/cake_chocolate": [
  12,
  0.3
 ],
 "urushi:cooked_sweetfish": [
  2,
  0.303
 ],
 "tofucraft:edamame_boild": [
  1,
  0.5
 ],
 "dcs_climate:food/porridge_squid": [
  8,
  0.5
 ],
 "sweetmagic:nikujaga": [
  11,
  0.447
 ],
 "sweetmagic:donut_plane": [
  9,
  0.486
 ],
 "dcs_climate:food/stew_cullenskink": [
  9,
  0.461
 ],
 "reagenica:cream_stew": [
  10,
  0.498
 ],
 "dcs_climate:food/cake_baklava": [
  11,
  0.3
 ],
 "dcs_climate:food/sundae_cocoa": [
  6,
  0.3
 ],
 "reagenica:apple_vinegar_drink": [
  4,
  0.5
 ],
 "dcs_climate:food/bread_anko_baked": [
  7,
  0.406
 ],
 "dcs_climate:food/kobachi_namerou": [
  9,
  0.5
 ],
 "dcs_climate:food/wabowl_miso_mushroom": [
  10,
  0.499
 ],
 "dcs_climate:food/wagashi_bota": [
  7,
  0.306
 ],
 "urushi:rice": [
  1,
  0.5
 ],
 "sweetmagic:pudding": [
  7,
  0.5
 ],
 "dcs_climate:food/drink_peach": [
  1,
  0.5
 ],
 "dcs_climate:food/icecream_mango": [
  9,
  0.339
 ],
 "dcs_climate:food/cup_tea_blue_jasmine": [
  4,
  0.398
 ],
 "sweetmagic:sweetpotato_seed": [
  1,
  0.5
 ],
 "dcs_climate:food/casserole_doria_baked": [
  10,
  0.494
 ],
 "sweetmagic:milk_pack": [
  1,
  0.5
 ],
 "dcs_climate:food/stew_goulash": [
  8,
  0.5
 ],
 "dcs_climate:food/udon_tsukimi": [
  11,
  0.3
 ],
 "dcs_climate:food/donut_sugar": [
  11,
  0.3
 ],
 "dcs_climate:food/cake_cream_sesami": [
  8,
  0.331
 ],
 "northstar:chocolate_ice_cream": [
  4,
  0.5
 ],
 "dcs_climate:food/salad_green": [
  3,
  0.3
 ],
 "dcs_climate:food/ramen_miso": [
  10,
  0.5
 ],
 "urushi:kitsune_udon": [
  8,
  0.447
 ],
 "sweetmagic:orange_tart": [
  9,
  0.5
 ],
 "sweetmagic:cocoa": [
  3,
  0.418
 ],
 "dcs_climate:food/large_bowl_carpaccio": [
  8,
  0.3
 ],
 "tofucraft:tofufried_pouch": [
  6,
  0.455
 ],
 "tofucraft:soystick": [
  2,
  0.5
 ],
 "dcs_climate:food/cup_tea_blue": [
  4,
  0.331
 ],
 "dcs_climate:food/pasta_roe": [
  10,
  0.5
 ],
 "dcs_climate:food/pasta_basil": [
  7,
  0.5
 ],
 "dcs_climate:food/kobachi_taro": [
  11,
  0.456
 ],
 "reagenica:pork_miso_grill": [
  12,
  0.5
 ],
 "sweetmagic:salad_potate": [
  8,
  0.462
 ],
 "tofucraft:tofuannin": [
  8,
  0.3
 ],
 "dcs_climate:food/grilled_white_fish": [
  5,
  0.3
 ],
 "dcs_climate:food/sandwich_marmalade": [
  8,
  0.3
 ],
 "tofucraft:edamame_templa": [
  7,
  0.3
 ],
 "sweetmagic:salt_popcorn": [
  5,
  0.349
 ],
 "reagenica:ikura": [
  1,
  0.5
 ],
 "dcs_climate:food/pasta_tomato": [
  8,
  0.486
 ],
 "reagenica:fried_cod": [
  7,
  0.5
 ],
 "sweetmagic:strawberry_shaved_ice": [
  7,
  0.3
 ],
 "reagenica:sushi_salmon": [
  10,
  0.5
 ],
 "fossil:cooked_egg": [
  10,
  0.5
 ],
 "urushi:tonkotsu_ramen": [
  19,
  0.5
 ],
 "reagenica:minestrone": [
  15,
  0.5
 ],
 "urushi:soy_source_ramen": [
  19,
  0.5
 ],
 "reagenica:chikuzenni": [
  18,
  0.5
 ],
 "urushi:miso_ramen": [
  19,
  0.5
 ],
 "fossil:chicken_soup_raw": [
  10,
  0.5
 ],
 "sweetmagic:chocolate_cake": [
  8,
  0.438
 ],
 "reagenica:nikujaga": [
  20,
  0.475
 ],
 "minecraft:enchanted_golden_apple": [
  7,
  0.471
 ],
 "reagenica:raw_maitake_tempura": [
  2,
  0.2
 ]
}
ItemEvents.modification(event => {
  Object.keys(FOOD_VALUES).forEach(id => {
    try {
      event.modify(id, item => {
        item.setFoodProperties(food => {
          food.hunger(FOOD_VALUES[id][0])
          food.saturation(FOOD_VALUES[id][1])
        })
      })
    } catch (e) {
      console.warn('food_values.js failed for ' + id + ': ' + e)
    }
  })
})
