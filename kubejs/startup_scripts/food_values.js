// Food difficulty: food values [hunger, saturation modifier].
// Vanilla: strength (hunger x (1 + 2 x saturation)) scaled linearly from 4..20.8 down to 4..14 (steak = 14, cap 15);
//   foods at strength 4 or less and the enchanted golden apple are untouched.
// Fossils cooked meats: strength grows with the creature's adult health (13 smallest .. 39 giants), saturation 0.8.
// Saturation modifier is held at 0.3..0.5 for every food above strength 4 (2026-12-11: high saturation is wasted); same strength, more hunger.
// 2026-12-13 audit: every remaining food with hunger > 0 was added (user: touch all foods). Raw/found items and dupes use the vanilla
//   compression (4..20.8 -> 4..14, saturation 0.3..0.5), strength <= 4 kept as is; missed dishes set by hand (Create Fishery cooked
//   seafood/seafood steak, HaC Irish stew, Sweet Magic mochi sweets, rabbit stew kept at the user's 10/0.6). MTS foods are left out (IV ignores them).
// Table values are BEFORE the x1.25 saturation scale applied at the bottom (2026-12-13).
// Uncooked intermediates (Reagenica batter-coated items waiting for the fryer) are weak: [2, 0.2], below raw meat.
// Effects (e.g. golden apple) are kept: the builder starts from the item's existing food properties.
// Mod dishes (generated 2026-12-11): strength = 14 + 6 x ln(cost / 8) (flattened above cost 8, then below it so cheap dishes match vanilla bread/cooked fish, 2026-12-11), drinks half, min 2. Chain cost = station step
//   (crafting 0.25 (lowered 2026-12-11), furnace/Create/Horse Powered 1, cooking stations 1.5, HaC climate smelting 2, fermenting 4; recomputed after the station move) plus the cost of each
//   distinct ingredient, raw crops 1 and animal products 2, from the live recipe graph. Steak-equivalent at cost 8 = 14. Saturation modifier kept
//   from the mod but held within 0.3..0.5. TofuCraft tofu costs its soy milk + bittern block plus one in-world step (momen two). Vanilla and Fossils values above follow their own rules and are not regenerated.
const FOOD_VALUES = {
 "createfisheryindustry:lobster_soup": [
  9,
  0.5
 ],
 "createfisheryindustry:mussel_soup": [
  10,
  0.45
 ],
 "createfisheryindustry:seafood_chowder": [
  13,
  0.47
 ],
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
  4,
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
  3,
  0.301
 ],
 "dcs_climate:food/cup_cappuccino_nuts": [
  3,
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
  6,
  0.465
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
  4,
  0.378
 ],
 "dcs_climate:food/sashimi_white": [
  5,
  0.312
 ],
 "dcs_climate:food/pasta_ketchup": [
  10,
  0.5
 ],
 "dcs_climate:food/drink_lassi_plane": [
  4,
  0.366
 ],
 "sweetmagic:baked_corn": [
  9,
  0.3
 ],
 "dcs_climate:food/stick_vegi_cooked": [
  8,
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
  5,
  0.5
 ],
 "sweetmagic:hotcake": [
  9,
  0.484
 ],
 "quark:cooked_crab_leg": [
  4,
  0.5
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
  0.449
 ],
 "tofucraft:soulmanju": [
  4,
  0.3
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
  4,
  0.5
 ],
 "sweetmagic:tri_color_dango": [
  6,
  0.5
 ],
 "urushi:sakura_yokan": [
  6,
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
  8,
  0.3
 ],
 "dcs_climate:food/cup_mint": [
  2,
  0.378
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
  7,
  0.384
 ],
 "dcs_climate:food/wagashi_kusa": [
  8,
  0.338
 ],
 "dcs_climate:food/donut_rose": [
  12,
  0.311
 ],
 "dcs_climate:food/plate_potato_cooked": [
  6,
  0.5
 ],
 "dcs_climate:food/drink_soda_apple": [
  3,
  0.301
 ],
 "dcs_climate:food/cake_cassata": [
  9,
  0.3
 ],
 "sweetmagic:sunny_side_up": [
  8,
  0.3
 ],
 "dcs_climate:food/hotpot_tofu": [
  8,
  0.5
 ],
 "dcs_climate:food/porridge_simple": [
  5,
  0.461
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
  6,
  0.427
 ],
 "urushi:color_dango": [
  7,
  0.443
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
  0.361
 ],
 "urushi:tsuna_sushi": [
  5,
  0.5
 ],
 "dcs_climate:food/large_bowl_fish_carpaccio": [
  8,
  0.3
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
  3,
  0.301
 ],
 "sweetmagic:pumpkin_nituke": [
  5,
  0.461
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
  5,
  0.5
 ],
 "dcs_climate:food/drink_pomelo": [
  3,
  0.301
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
  2,
  0.3
 ],
 "sweetmagic:salad_fruit": [
  7,
  0.443
 ],
 "sweetmagic:cooked_rice": [
  5,
  0.421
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
  3,
  0.301
 ],
 "sweetmagic:peppers_with_soy_sauce_and_bonito": [
  10,
  0.467
 ],
 "dcs_climate:food/fried_egg": [
  5,
  0.312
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
  7,
  0.433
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
  7,
  0.3
 ],
 "urushi:butadon": [
  11,
  0.498
 ],
 "tofucraft:oage": [
  6,
  0.488
 ],
 "urushi:tkg": [
  5,
  0.5
 ],
 "tofucraft:saltymelon": [
  4,
  0.331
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
  2,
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
  2,
  0.476
 ],
 "dcs_climate:food/drink_mango": [
  3,
  0.301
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
  6,
  0.406
 ],
 "dcs_climate:food/icecream_guava": [
  9,
  0.339
 ],
 "reagenica:garden_salad": [
  4,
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
  2,
  0.449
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
  0.432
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
  0.488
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
  3,
  0.447
 ],
 "urushi:salmon_sushi": [
  6,
  0.479
 ],
 "urushi:roasted_rice_cake": [
  4,
  0.5
 ],
 "dcs_climate:food/icecream_berry": [
  9,
  0.339
 ],
 "sweetmagic:white_chocolate": [
  6,
  0.5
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
  7,
  0.3
 ],
 "dcs_climate:food/grilled_salmon": [
  7,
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
  0.486
 ],
 "sweetmagic:croquette": [
  8,
  0.449
 ],
 "dcs_climate:food/plate_beef_cooked": [
  6,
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
  0.5
 ],
 "rats:confit_byaldi": [
  9,
  0.493
 ],
 "dcs_climate:food/soup_leaves": [
  7,
  0.443
 ],
 "dcs_climate:food/drink_soda_melon": [
  3,
  0.301
 ],
 "dcs_climate:food/drink_vegetable": [
  3,
  0.39
 ],
 "tofucraft:nanbantofu": [
  10,
  0.496
 ],
 "dcs_climate:food/bottle_wine_white": [
  3,
  0.432
 ],
 "dcs_climate:food/deepfry_croquette_potato": [
  9,
  0.39
 ],
 "dcs_climate:food/tempura_prawn": [
  7,
  0.449
 ],
 "dcs_climate:food/cake_butter": [
  10,
  0.33
 ],
 "tofucraft:tofunian_soy_chocolate": [
  7,
  0.3
 ],
 "sweetmagic:vienna_coffee": [
  3,
  0.5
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
  0.5
 ],
 "tofucraft:smoketofu": [
  4,
  0.3
 ],
 "sweetmagic:banana_smoothy": [
  8,
  0.488
 ],
 "rats:potato_pancake": [
  3,
  0.5
 ],
 "dcs_climate:food/salad_nuts": [
  5,
  0.36
 ],
 "urushi:matcha_yokan": [
  6,
  0.5
 ],
 "create:builders_tea": [
  2,
  0.5
 ],
 "rats:cheese": [
  4,
  0.5
 ],
 "dcs_climate:food/drink_grape_white": [
  2,
  0.407
 ],
 "urushi:minced_tuna_bowl": [
  6,
  0.456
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
  3,
  0.301
 ],
 "dcs_climate:food/hotpot_malatang": [
  7,
  0.5
 ],
 "dcs_climate:food/cup_mallow": [
  2,
  0.378
 ],
 "dcs_climate:food/pasta_squid": [
  8,
  0.5
 ],
 "sweetmagic:amazake": [
  5,
  0.461
 ],
 "sweetmagic:baked_green_onion": [
  5,
  0.445
 ],
 "sweetmagic:applecandy": [
  6,
  0.432
 ],
 "sweetmagic:salad_coleslaw": [
  12,
  0.36
 ],
 "dcs_climate:food/stick_offal_cooked": [
  7,
  0.3
 ],
 "sweetmagic:rum": [
  6,
  0.332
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
  6,
  0.5
 ],
 "sweetmagic:yule_log": [
  12,
  0.3
 ],
 "sweetmagic:red_bean_dango": [
  6,
  0.5
 ],
 "dcs_climate:food/food_umeboshi": [
  8,
  0.33
 ],
 "dcs_climate:food/cup_rosehip": [
  3,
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
  0.486
 ],
 "northstar:strawberry_ice_cream": [
  3,
  0.447
 ],
 "tofucraft:tastystew": [
  9,
  0.5
 ],
 "urushi:abura_age": [
  7,
  0.307
 ],
 "sweetmagic:pine_smoothy": [
  7,
  0.449
 ],
 "sweetmagic:omelet": [
  6,
  0.5
 ],
 "dcs_climate:food/icecream_vanilla": [
  11,
  0.3
 ],
 "dcs_climate:food/soup_leek": [
  7,
  0.443
 ],
 "dcs_climate:food/stick_beef_cooked": [
  6,
  0.432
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
  5,
  0.404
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
  4,
  0.378
 ],
 "dcs_climate:food/chazuke_tarako": [
  9,
  0.352
 ],
 "urushi:rice_ball": [
  3,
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
  3,
  0.447
 ],
 "dcs_climate:food/cup_tea_green_milk": [
  3,
  0.432
 ],
 "dcs_climate:food/stick_corn_cooked": [
  6,
  0.32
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
  0.472
 ],
 "dcs_climate:food/bread_tortilla_baked": [
  8,
  0.384
 ],
 "dcs_climate:food/cup_cappuccino_cocoa": [
  3,
  0.3
 ],
 "tofucraft:ricetofu": [
  6,
  0.5
 ],
 "sweetmagic:fluit_mix": [
  8,
  0.3
 ],
 "dcs_climate:food/salad_salmon": [
  6,
  0.35
 ],
 "sweetmagic:cheese_gyudon": [
  11,
  0.479
 ],
 "dcs_climate:food/drink_soda_berry": [
  4,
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
  3,
  0.301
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
  0.5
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
  0.343
 ],
 "dcs_climate:food/crepe_sugar": [
  9,
  0.306
 ],
 "dcs_climate:food/drink_soda_guava": [
  4,
  0.3
 ],
 "dcs_climate:food/stick_potato_cooked": [
  5,
  0.484
 ],
 "tofucraft:onigiri_salt": [
  5,
  0.421
 ],
 "urushi:tsuna_sashimi": [
  3,
  0.447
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
  3,
  0.447
 ],
 "sweetmagic:scone": [
  8,
  0.5
 ],
 "urushi:yokan": [
  6,
  0.432
 ],
 "tofucraft:soymeatdon": [
  9,
  0.5
 ],
 "urushi:kusa_mochi": [
  6,
  0.5
 ],
 "dcs_climate:food/plate_fish_cooked": [
  6,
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
  0.5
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
  5,
  0.312
 ],
 "dcs_climate:food/dumpling_cereals": [
  2,
  0.5
 ],
 "tofucraft:zunda_ingot": [
  7,
  0.5
 ],
 "sweetmagic:kurikinton": [
  7,
  0.455
 ],
 "dcs_climate:food/plate_meat_cooked": [
  6,
  0.5
 ],
 "dcs_climate:food/stick_fish_cooked": [
  7,
  0.3
 ],
 "urushi:roasted_shiitake": [
  4,
  0.3
 ],
 "dcs_climate:food/pasta_cod": [
  9,
  0.5
 ],
 "urushi:rice_cake": [
  3,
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
  6,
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
  6,
  0.35
 ],
 "dcs_climate:food/cup_coffee": [
  3,
  0.432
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
  0.361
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
  7,
  0.3
 ],
 "sweetmagic:baked_shrimp": [
  6,
  0.406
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
  2,
  0.3
 ],
 "dcs_climate:food/sashimi_tuna": [
  5,
  0.312
 ],
 "sweetmagic:imokenpi": [
  7,
  0.401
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
  5,
  0.404
 ],
 "urushi:salt_ramen": [
  7,
  0.484
 ],
 "dcs_climate:food/cup_cappuccino": [
  2,
  0.378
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
  3,
  0.447
 ],
 "reagenica:fruit_salad": [
  5,
  0.5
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
  5,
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
  0.406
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
  2,
  0.378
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
  8,
  0.351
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
  6,
  0.301
 ],
 "dcs_climate:food/rice_fish": [
  8,
  0.368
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
  7,
  0.449
 ],
 "sweetmagic:sweet_and_sour_pork": [
  11,
  0.5
 ],
 "dcs_climate:food/dumpling_tubers": [
  2,
  0.331
 ],
 "dcs_climate:food/sweetpotato_cassava_cooked": [
  5,
  0.3
 ],
 "dcs_climate:food/curry_biriyani": [
  11,
  0.5
 ],
 "tofucraft:okara_donut": [
  6,
  0.35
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
  0.478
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
  0.5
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
  5,
  0.36
 ],
 "tofucraft:pudding_soymilk": [
  4,
  0.353
 ],
 "tofucraft:crimson_soup": [
  5,
  0.5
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
  6,
  0.362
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
  6,
  0.465
 ],
 "urushi:sweetfish_with_salt": [
  4,
  0.5
 ],
 "dcs_climate:food/omelet_basic": [
  6,
  0.5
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
  3,
  0.456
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
  3,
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
  0.5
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
  7,
  0.3
 ],
 "tofucraft:hell_red_soup": [
  8,
  0.5
 ],
 "tofucraft:zundamanju": [
  7,
  0.319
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
  8,
  0.353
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
  4,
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
  5,
  0.3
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
  5,
  0.404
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
  4,
  0.3
 ],
 "tofucraft:meatwrapped_yuba": [
  5,
  0.5
 ],
 "dcs_climate:food/pizza_mentai_baked": [
  10,
  0.482
 ],
 "sweetmagic:raw_egg_rice": [
  6,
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
  0.5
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
  5,
  0.445
 ],
 "dcs_climate:food/drink_soda_grape": [
  3,
  0.301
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
  0.5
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
  8,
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
  7,
  0.401
 ],
 "dcs_climate:food/sandwich_fruit": [
  8,
  0.33
 ],
 "sweetmagic:blueberry_muffin": [
  9,
  0.481
 ],
 "dcs_climate:food/cup_coffee_cardamom": [
  4,
  0.3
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
  0.317
 ],
 "sweetmagic:baked_sweetpotato": [
  7,
  0.3
 ],
 "dcs_climate:food/tempura_vegi": [
  10,
  0.3
 ],
 "sweetmagic:lemon_shaved_ice": [
  8,
  0.3
 ],
 "dcs_climate:food/drink_guava": [
  3,
  0.301
 ],
 "tofucraft:monster_jerky": [
  6,
  0.301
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
  8,
  0.3
 ],
 "dcs_climate:food/rice_mushroom": [
  6,
  0.379
 ],
 "dcs_climate:food/rice_paellia": [
  8,
  0.477
 ],
 "sweetmagic:youkan": [
  6,
  0.5
 ],
 "dcs_climate:food/drink_apple": [
  2,
  0.407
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
  5,
  0.5
 ],
 "sweetmagic:sauteed_mushrooms": [
  8,
  0.498
 ],
 "sweetmagic:honey_lemon": [
  6,
  0.3
 ],
 "dcs_climate:food/cup_tea_lemon": [
  5,
  0.34
 ],
 "urushi:syari": [
  4,
  0.3
 ],
 "reagenica:berry_vinegar_drink": [
  4,
  0.5
 ],
 "dcs_climate:food/food_yogult": [
  8,
  0.3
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
  5,
  0.395
 ],
 "sweetmagic:strawberry_jelly": [
  6,
  0.5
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
  7,
  0.433
 ],
 "sweetmagic:maritozzo": [
  12,
  0.3
 ],
 "create:sweet_roll": [
  5,
  0.484
 ],
 "tofucraft:cooked_tofufish": [
  4,
  0.5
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
  5,
  0.378
 ],
 "dcs_climate:food/sweetpotato_cooked": [
  6,
  0.332
 ],
 "tofucraft:soy_chocolate": [
  6,
  0.301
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
  6,
  0.32
 ],
 "dcs_climate:food/plate_big_garlic_cooked": [
  8,
  0.462
 ],
 "tofucraft:chikuwa": [
  6,
  0.5
 ],
 "rats:string_cheese": [
  5,
  0.484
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
  2,
  0.378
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
  3,
  0.3
 ],
 "sweetmagic:cream_brulee": [
  8,
  0.449
 ],
 "dcs_climate:food/saute_green": [
  6,
  0.5
 ],
 "rats:cooked_rat": [
  3,
  0.447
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
  5,
  0.312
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
  5,
  0.36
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
  6,
  0.479
 ],
 "dcs_climate:food/curry_fish": [
  10,
  0.451
 ],
 "sweetmagic:baked_eggplant": [
  7,
  0.3
 ],
 "urushi:sakura_mochi": [
  6,
  0.5
 ],
 "reagenica:corn_bread": [
  5,
  0.404
 ],
 "tofucraft:rice_nether_natto_leek": [
  5,
  0.5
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
  3,
  0.447
 ],
 "tofucraft:ricenattoleek": [
  5,
  0.5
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
  2,
  0.407
 ],
 "sweetmagic:salmon_carpaccio": [
  7,
  0.497
 ],
 "dcs_climate:food/stick_mutton_cooked": [
  7,
  0.3
 ],
 "reagenica:pizza_corn": [
  7,
  0.5
 ],
 "sweetmagic:fruit_wine": [
  2,
  0.5
 ],
 "urushi:pickled_japanese_apricot": [
  4,
  0.331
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
  4,
  0.3
 ],
 "reagenica:cooked_onion": [
  3,
  0.447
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
  0.33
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
  5,
  0.404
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
  3,
  0.5
 ],
 "sweetmagic:orange_jelly": [
  6,
  0.5
 ],
 "reagenica:nori": [
  3,
  0.447
 ],
 "dcs_climate:food/cup_tea_chai": [
  5,
  0.357
 ],
 "sweetmagic:peach_compote": [
  5,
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
  0.5
 ],
 "dcs_climate:food/rice_seki": [
  6,
  0.379
 ],
 "dcs_climate:food/sashimi_blue": [
  5,
  0.312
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
  0.5
 ],
 "dcs_climate:food/kobachi_radish_squid": [
  11,
  0.477
 ],
 "dcs_climate:food/stick_pork_cooked": [
  6,
  0.432
 ],
 "tofucraft:riceburger": [
  7,
  0.472
 ],
 "dcs_climate:food/drink_soda_blue": [
  3,
  0.416
 ],
 "urushi:cooked_sweetfish_with_salt": [
  5,
  0.5
 ],
 "tofucraft:kinakomanju": [
  6,
  0.406
 ],
 "dcs_climate:food/cup_cocoa": [
  3,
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
  7,
  0.319
 ],
 "urushi:gravel_sushi": [
  5,
  0.445
 ],
 "dcs_climate:food/cup_coffee_milk": [
  4,
  0.3
 ],
 "dcs_climate:food/bread_round_baked": [
  5,
  0.331
 ],
 "dcs_climate:food/sashimi_squid": [
  5,
  0.312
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
  4,
  0.3
 ],
 "dcs_climate:food/ramen_lanzhou_beef": [
  9,
  0.455
 ],
 "tofucraft:tofucookie": [
  7,
  0.3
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
  2,
  0.449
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
  0.5
 ],
 "dcs_climate:food/bottle_beer": [
  5,
  0.3
 ],
 "sweetmagic:peach_jelly": [
  6,
  0.5
 ],
 "reagenica:pumpkin_tempura": [
  5,
  0.5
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
  2,
  0.407
 ],
 "urushi:baked_mochocho": [
  7,
  0.492
 ],
 "tofucraft:nethermanju": [
  4,
  0.3
 ],
 "dcs_climate:food/cup_mallow_lemon": [
  3,
  0.3
 ],
 "dcs_climate:food/cup_tea_green": [
  3,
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
  3,
  0.379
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
  7,
  0.366
 ],
 "urushi:ohagi": [
  5,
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
  0.5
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
  3,
  0.301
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
  5,
  0.421
 ],
 "tofucraft:steamed_bread_cocoa": [
  4,
  0.38
 ],
 "sweetmagic:boiled_edamame": [
  6,
  0.3
 ],
 "dcs_climate:food/sandwich_blt": [
  10,
  0.356
 ],
 "dcs_climate:food/rice_barley": [
  4,
  0.449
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
  6,
  0.5
 ],
 "dcs_climate:food/plate_legs_cooked": [
  5,
  0.5
 ],
 "tofucraft:tofuminced": [
  8,
  0.3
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
  7,
  0.458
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
  6,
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
  0.449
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
  6,
  0.416
 ],
 "dcs_climate:food/crepe_apple": [
  13,
  0.3
 ],
 "tofucraft:apricotjerry_bread": [
  6,
  0.488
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
  6,
  0.456
 ],
 "dcs_climate:food/cake_chocolate": [
  12,
  0.3
 ],
 "urushi:cooked_sweetfish": [
  4,
  0.5
 ],
 "tofucraft:edamame_boild": [
  4,
  0.378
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
  0.449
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
  8,
  0.3
 ],
 "urushi:rice": [
  3,
  0.447
 ],
 "sweetmagic:pudding": [
  7,
  0.5
 ],
 "dcs_climate:food/drink_peach": [
  2,
  0.407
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
  4,
  0.3
 ],
 "dcs_climate:food/casserole_doria_baked": [
  10,
  0.494
 ],
 "sweetmagic:milk_pack": [
  2,
  0.3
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
  9,
  0.3
 ],
 "northstar:chocolate_ice_cream": [
  5,
  0.5
 ],
 "dcs_climate:food/salad_green": [
  5,
  0.36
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
  0.5
 ],
 "dcs_climate:food/large_bowl_carpaccio": [
  8,
  0.325
 ],
 "tofucraft:tofufried_pouch": [
  6,
  0.5
 ],
 "tofucraft:soystick": [
  4,
  0.5
 ],
 "dcs_climate:food/cup_tea_blue": [
  4,
  0.351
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
  0.308
 ],
 "dcs_climate:food/grilled_white_fish": [
  7,
  0.3
 ],
 "dcs_climate:food/sandwich_marmalade": [
  8,
  0.33
 ],
 "tofucraft:edamame_templa": [
  8,
  0.3
 ],
 "sweetmagic:salt_popcorn": [
  7,
  0.3
 ],
 "reagenica:ikura": [
  3,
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
  8,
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
 ],
 "biomancy:acid_extract": [
  1,
  0.2
 ],
 "biomancy:bloomberry": [
  1,
  0.6
 ],
 "biomancy:living_flesh": [
  2,
  0.4
 ],
 "biomancy:mob_gland": [
  1,
  0.2
 ],
 "biomancy:mob_marrow": [
  1,
  0.2
 ],
 "biomancy:nutrient_paste": [
  1,
  0.6
 ],
 "biomancy:toxin_gland": [
  3,
  0.3
 ],
 "biomancy:volatile_gland": [
  3,
  0.3
 ],
 "biomancy:withered_mob_marrow": [
  1,
  0.2
 ],
 "create:bar_of_chocolate": [
  4,
  0.42
 ],
 "createfisheryindustry:cod_steak": [
  2,
  0.4
 ],
 "createfisheryindustry:cooked_blue_mussel": [
  3,
  0.5
 ],
 "createfisheryindustry:cooked_cod_steak": [
  4,
  0.5
 ],
 "createfisheryindustry:cooked_lobster": [
  5,
  0.5
 ],
 "createfisheryindustry:cooked_mediterranean_mussel": [
  3,
  0.5
 ],
 "createfisheryindustry:cooked_salmon_steak": [
  5,
  0.5
 ],
 "createfisheryindustry:fish_skin": [
  1,
  0.4
 ],
 "createfisheryindustry:raw_blue_mussel": [
  2,
  0.3
 ],
 "createfisheryindustry:raw_lobster": [
  3,
  0.3
 ],
 "createfisheryindustry:raw_mediterranean_mussel": [
  2,
  0.4
 ],
 "createfisheryindustry:roasted_fish_skin": [
  2,
  0.5
 ],
 "createfisheryindustry:salmon_steak": [
  2,
  0.4
 ],
 "createfisheryindustry:seafood_steak": [
  8,
  0.47
 ],
 "dcs_climate:food/crop_apium_wild": [
  1,
  0.0
 ],
 "dcs_climate:food/crop_brassica_rare": [
  1,
  0.0
 ],
 "dcs_climate:food/crop_capsicum_rare": [
  1,
  0.0
 ],
 "dcs_climate:food/crop_cherry_common": [
  1,
  0.0
 ],
 "dcs_climate:food/crop_cherry_rare": [
  2,
  0.0
 ],
 "dcs_climate:food/crop_cinnamon_rare": [
  1,
  0.0
 ],
 "dcs_climate:food/crop_citrus_common": [
  2,
  0.0
 ],
 "dcs_climate:food/crop_citrus_rare": [
  1,
  0.0
 ],
 "dcs_climate:food/crop_citrus_wild": [
  2,
  0.0
 ],
 "dcs_climate:food/crop_erica_rare": [
  2,
  0.0
 ],
 "dcs_climate:food/crop_gourd_common": [
  1,
  0.0
 ],
 "dcs_climate:food/crop_gourd_rare": [
  2,
  0.0
 ],
 "dcs_climate:food/crop_grape_common": [
  2,
  0.0
 ],
 "dcs_climate:food/crop_grape_rare": [
  2,
  0.0
 ],
 "dcs_climate:food/crop_grape_wild": [
  1,
  0.0
 ],
 "dcs_climate:food/crop_morningglory_common": [
  1,
  0.0
 ],
 "dcs_climate:food/crop_morus_common": [
  1,
  0.0
 ],
 "dcs_climate:food/crop_morus_wild": [
  1,
  0.0
 ],
 "dcs_climate:food/crop_palm_common": [
  2,
  0.0
 ],
 "dcs_climate:food/crop_palm_wild": [
  2,
  0.0
 ],
 "dcs_climate:food/crop_reed_rare": [
  1,
  0.0
 ],
 "dcs_climate:food/crop_rose_common": [
  1,
  0.0
 ],
 "dcs_climate:food/crop_solanum_epic": [
  2,
  0.0
 ],
 "dcs_climate:food/crop_solanum_rare": [
  2,
  0.0
 ],
 "dcs_climate:food/crop_sumac_common": [
  2,
  0.0
 ],
 "dcs_climate:food/crop_sumac_rare": [
  2,
  0.0
 ],
 "dcs_climate:food/demitasse_espresso": [
  4,
  0.0
 ],
 "dcs_climate:food/large_bowl_caprese": [
  4,
  0.43
 ],
 "dcs_climate:food/salad_simple": [
  3,
  0.3
 ],
 "dcs_climate:food/stew_irish": [
  8,
  0.5
 ],
 "fossil:berry_crataegus": [
  2,
  0.1
 ],
 "fossil:berry_ephedra": [
  2,
  0.1
 ],
 "fossil:berry_vaccinium": [
  2,
  0.1
 ],
 "fossil:meat_alligator_gar": [
  3,
  0.3
 ],
 "fossil:meat_allosaurus": [
  3,
  0.3
 ],
 "fossil:meat_ankylosaurus": [
  3,
  0.3
 ],
 "fossil:meat_aquilolamna": [
  3,
  0.3
 ],
 "fossil:meat_arthropleura": [
  3,
  0.3
 ],
 "fossil:meat_brachiosaurus": [
  3,
  0.3
 ],
 "fossil:meat_ceratosaurus": [
  3,
  0.3
 ],
 "fossil:meat_citipati": [
  3,
  0.3
 ],
 "fossil:meat_coelacanth": [
  3,
  0.3
 ],
 "fossil:meat_compsognathus": [
  3,
  0.3
 ],
 "fossil:meat_confuciusornis": [
  3,
  0.3
 ],
 "fossil:meat_crassigyrinus": [
  3,
  0.3
 ],
 "fossil:meat_deinonychus": [
  3,
  0.3
 ],
 "fossil:meat_dicranurus": [
  3,
  0.3
 ],
 "fossil:meat_dilophosaurus": [
  3,
  0.3
 ],
 "fossil:meat_dimetrodon": [
  3,
  0.3
 ],
 "fossil:meat_dimorphodon": [
  3,
  0.3
 ],
 "fossil:meat_diplocaulus": [
  3,
  0.3
 ],
 "fossil:meat_diplodocus": [
  3,
  0.3
 ],
 "fossil:meat_dodo": [
  3,
  0.3
 ],
 "fossil:meat_dryosaurus": [
  3,
  0.3
 ],
 "fossil:meat_edaphosaurus": [
  3,
  0.3
 ],
 "fossil:meat_elasmotherium": [
  3,
  0.3
 ],
 "fossil:meat_gallimimus": [
  3,
  0.3
 ],
 "fossil:meat_gastornis": [
  3,
  0.3
 ],
 "fossil:meat_henodus": [
  3,
  0.3
 ],
 "fossil:meat_ichthyosaurus": [
  3,
  0.3
 ],
 "fossil:meat_kelenken": [
  3,
  0.3
 ],
 "fossil:meat_liopleurodon": [
  3,
  0.3
 ],
 "fossil:meat_lonchodomas": [
  3,
  0.3
 ],
 "fossil:meat_mammoth": [
  3,
  0.3
 ],
 "fossil:meat_megalania": [
  3,
  0.3
 ],
 "fossil:meat_megaloceros": [
  3,
  0.3
 ],
 "fossil:meat_megalodon": [
  3,
  0.3
 ],
 "fossil:meat_megalograptus": [
  3,
  0.3
 ],
 "fossil:meat_meganeura": [
  3,
  0.3
 ],
 "fossil:meat_mosasaurus": [
  3,
  0.3
 ],
 "fossil:meat_nautilus": [
  3,
  0.3
 ],
 "fossil:meat_ornitholestes": [
  3,
  0.3
 ],
 "fossil:meat_pachycephalosaurus": [
  3,
  0.3
 ],
 "fossil:meat_pachyrhinosaurus": [
  3,
  0.3
 ],
 "fossil:meat_parasaurolophus": [
  3,
  0.3
 ],
 "fossil:meat_phorusrhacos": [
  3,
  0.3
 ],
 "fossil:meat_platybelodon": [
  3,
  0.3
 ],
 "fossil:meat_plesiosaurus": [
  3,
  0.3
 ],
 "fossil:meat_postosuchus": [
  3,
  0.3
 ],
 "fossil:meat_protoceratops": [
  3,
  0.3
 ],
 "fossil:meat_psittacosaurus": [
  3,
  0.3
 ],
 "fossil:meat_pteranodon": [
  3,
  0.3
 ],
 "fossil:meat_quagga": [
  3,
  0.3
 ],
 "fossil:meat_quetzalcoatlus": [
  3,
  0.3
 ],
 "fossil:meat_sarcosuchus": [
  3,
  0.3
 ],
 "fossil:meat_scotoharpes": [
  3,
  0.3
 ],
 "fossil:meat_smilodon": [
  3,
  0.3
 ],
 "fossil:meat_spinosaurus": [
  3,
  0.3
 ],
 "fossil:meat_stegosaurus": [
  3,
  0.3
 ],
 "fossil:meat_sturgeon": [
  3,
  0.3
 ],
 "fossil:meat_therizinosaurus": [
  3,
  0.3
 ],
 "fossil:meat_tiktaalik": [
  3,
  0.3
 ],
 "fossil:meat_titanis": [
  3,
  0.3
 ],
 "fossil:meat_triceratops": [
  3,
  0.3
 ],
 "fossil:meat_tyrannosaurus": [
  3,
  0.3
 ],
 "fossil:meat_velociraptor": [
  3,
  0.3
 ],
 "fossil:meat_walliserops": [
  3,
  0.3
 ],
 "minecraft:beetroot": [
  1,
  0.6
 ],
 "minecraft:chicken": [
  2,
  0.3
 ],
 "minecraft:cod": [
  2,
  0.1
 ],
 "minecraft:cookie": [
  2,
  0.1
 ],
 "minecraft:dried_kelp": [
  1,
  0.3
 ],
 "minecraft:glow_berries": [
  2,
  0.1
 ],
 "minecraft:melon_slice": [
  2,
  0.3
 ],
 "minecraft:mutton": [
  2,
  0.3
 ],
 "minecraft:poisonous_potato": [
  2,
  0.3
 ],
 "minecraft:potato": [
  1,
  0.3
 ],
 "minecraft:pufferfish": [
  1,
  0.1
 ],
 "minecraft:rabbit_stew": [
  10,
  0.6
 ],
 "minecraft:salmon": [
  2,
  0.1
 ],
 "minecraft:sweet_berries": [
  2,
  0.1
 ],
 "minecraft:tropical_fish": [
  1,
  0.1
 ],
 "northstar:chocolate_ice_cream_bucket": [
  4,
  0.48
 ],
 "northstar:martian_strawberry": [
  3,
  0.4
 ],
 "northstar:strawberry_ice_cream_bucket": [
  5,
  0.38
 ],
 "northstar:vanilla_ice_cream": [
  6,
  0.35
 ],
 "northstar:vanilla_ice_cream_bucket": [
  4,
  0.42
 ],
 "opium:blue_crystal": [
  1,
  0.1
 ],
 "opium:magic_mushroom": [
  1,
  0.1
 ],
 "quark:ancient_fruit": [
  3,
  0.4
 ],
 "quark:crab_leg": [
  1,
  0.3
 ],
 "rats:blue_cheese": [
  3,
  0.37
 ],
 "rats:contaminated_food": [
  2,
  0.5
 ],
 "rats:nether_cheese": [
  3,
  0.37
 ],
 "rats:ratfish": [
  1,
  0.35
 ],
 "rats:raw_rat": [
  3,
  0.3
 ],
 "rats:treacle": [
  2,
  0.5
 ],
 "reagenica:dango_mitarashi": [
  7,
  0.38
 ],
 "reagenica:fig": [
  4,
  0.3
 ],
 "reagenica:grape": [
  4,
  0.3
 ],
 "reagenica:miso_soup": [
  7,
  0.38
 ],
 "reagenica:mizuna": [
  4,
  0.3
 ],
 "reagenica:onigiri_salt": [
  7,
  0.38
 ],
 "reagenica:tomato": [
  4,
  0.3
 ],
 "sweetmagic:apple_juice": [
  6,
  0.41
 ],
 "sweetmagic:baked_rice_cake": [
  8,
  0.5
 ],
 "sweetmagic:banana": [
  4,
  0.45
 ],
 "sweetmagic:beefstew": [
  9,
  0.42
 ],
 "sweetmagic:beer": [
  5,
  0.33
 ],
 "sweetmagic:blueberry_seed": [
  3,
  0.4
 ],
 "sweetmagic:cabbage": [
  2,
  0.5
 ],
 "sweetmagic:cheese": [
  4,
  0.45
 ],
 "sweetmagic:chestnut": [
  4,
  0.45
 ],
 "sweetmagic:coconut": [
  4,
  0.45
 ],
 "sweetmagic:coffee": [
  3,
  0.3
 ],
 "sweetmagic:corn": [
  3,
  0.3
 ],
 "sweetmagic:corn_soup": [
  6,
  0.33
 ],
 "sweetmagic:edamame": [
  3,
  0.31
 ],
 "sweetmagic:eggplant": [
  3,
  0.3
 ],
 "sweetmagic:estor_apple": [
  3,
  0.3
 ],
 "sweetmagic:fried_shrimp": [
  7,
  0.47
 ],
 "sweetmagic:fugu_sashimi": [
  4,
  0.33
 ],
 "sweetmagic:gratin": [
  7,
  0.36
 ],
 "sweetmagic:green_onion": [
  3,
  0.3
 ],
 "sweetmagic:greenpepper": [
  3,
  0.3
 ],
 "sweetmagic:j_radish": [
  3,
  0.3
 ],
 "sweetmagic:kinakomochi": [
  8,
  0.45
 ],
 "sweetmagic:lemon": [
  3,
  0.3
 ],
 "sweetmagic:lemonade": [
  7,
  0.36
 ],
 "sweetmagic:lettuce": [
  2,
  0.5
 ],
 "sweetmagic:mochi": [
  4,
  0.46
 ],
 "sweetmagic:natto": [
  3,
  0.46
 ],
 "sweetmagic:ohagi": [
  8,
  0.45
 ],
 "sweetmagic:onion_seed": [
  3,
  0.3
 ],
 "sweetmagic:orange": [
  3,
  0.3
 ],
 "sweetmagic:orange_juice": [
  6,
  0.41
 ],
 "sweetmagic:oyakodon": [
  9,
  0.37
 ],
 "sweetmagic:peach": [
  3,
  0.3
 ],
 "sweetmagic:peach_tart": [
  6,
  0.38
 ],
 "sweetmagic:pineapple": [
  4,
  0.31
 ],
 "sweetmagic:raspberry_seed": [
  3,
  0.44
 ],
 "sweetmagic:sake": [
  5,
  0.44
 ],
 "sweetmagic:salad_green": [
  5,
  0.34
 ],
 "sweetmagic:salmon_sashimi": [
  4,
  0.33
 ],
 "sweetmagic:shrimp": [
  2,
  0.5
 ],
 "sweetmagic:soy_milk": [
  3,
  0.37
 ],
 "sweetmagic:soybean_seed": [
  3,
  0.31
 ],
 "sweetmagic:spinach": [
  3,
  0.3
 ],
 "sweetmagic:strawberry_seed": [
  3,
  0.4
 ],
 "sweetmagic:sweet_azuki_bean_soup": [
  8,
  0.45
 ],
 "sweetmagic:tomato_seed": [
  3,
  0.3
 ],
 "sweetmagic:watercup": [
  1,
  0.5
 ],
 "sweetmagic:whitenet": [
  4,
  0.45
 ],
 "sweetmagic:zunda": [
  7,
  0.39
 ],
 "tofucraft:apricot": [
  2,
  0.3
 ],
 "tofucraft:chili": [
  1,
  0.1
 ],
 "tofucraft:misosoup": [
  4,
  0.36
 ],
 "tofucraft:natto": [
  1,
  0.1
 ],
 "tofucraft:nether_natto": [
  1,
  0.1
 ],
 "tofucraft:nikujaga": [
  5,
  0.35
 ],
 "tofucraft:pudding": [
  3,
  0.4
 ],
 "tofucraft:raw_tofufish": [
  1,
  0.1
 ],
 "tofucraft:shudofu": [
  3,
  0.3
 ],
 "tofucraft:soy_cheese": [
  3,
  0.34
 ],
 "tofucraft:soy_nether_cheese": [
  3,
  0.34
 ],
 "tofucraft:soy_soul_cheese": [
  3,
  0.34
 ],
 "tofucraft:soymeat": [
  1,
  0.1
 ],
 "tofucraft:soysause_ramen": [
  8,
  0.4
 ],
 "tofucraft:sprouts": [
  1,
  0.1
 ],
 "tofucraft:sukiyaki": [
  12,
  0.31
 ],
 "tofucraft:tofudried": [
  2,
  0.22
 ],
 "tofucraft:tofufried": [
  2,
  0.5
 ],
 "tofucraft:tofuhell": [
  2,
  0.3
 ],
 "tofucraft:tofuishi": [
  2,
  0.3
 ],
 "tofucraft:tofukinu": [
  2,
  0.1
 ],
 "tofucraft:tofumiso": [
  4,
  0.36
 ],
 "tofucraft:tofumomen": [
  2,
  0.1
 ],
 "tofucraft:tofusesame": [
  3,
  0.37
 ],
 "tofucraft:tofusoul": [
  2,
  0.3
 ],
 "tofucraft:tofustrawberry": [
  2,
  0.3
 ],
 "tofucraft:tomato_soybean_stew": [
  5,
  0.32
 ],
 "tofucraft:yuba": [
  1,
  0.1
 ],
 "tofucraft:yudofu": [
  3,
  0.3
 ],
 "urushi:lantern_plant_fruit": [
  2,
  0.4
 ],
 "urushi:miso_soup": [
  4,
  0.37
 ],
 "urushi:salmon_sashimi": [
  2,
  0.4
 ],
 "urushi:sekihan": [
  6,
  0.41
 ],
 "urushi:squid_sashimi": [
  2,
  0.4
 ],
 "urushi:sweetfish": [
  2,
  0.4
 ],
 "urushi:tofu": [
  3,
  0.48
 ],
 "urushi:tsuna": [
  2,
  0.4
 ],
 "urushi:yomotsuhegui_fruit": [
  2,
  0.4
 ]
}
// Saturation +25% (user, 2026-12-13): every saturation modifier in the table above is multiplied by SATURATION_SCALE,
// hunger unchanged (the 0.3..0.5 band is now 0.375..0.625). Only foods in this table; others keep their mod values.
// The IV MRE (iv_food.js) uses the same scale.
const SATURATION_SCALE = 1.25
ItemEvents.modification(event => {
  Object.keys(FOOD_VALUES).forEach(id => {
    try {
      event.modify(id, item => {
        item.setFoodProperties(food => {
          food.hunger(FOOD_VALUES[id][0])
          food.saturation(Math.round(FOOD_VALUES[id][1] * SATURATION_SCALE * 1000) / 1000)
        })
      })
    } catch (e) {
      console.warn('food_values.js failed for ' + id + ': ' + e)
    }
  })
  console.info('food_values.js: ' + Object.keys(FOOD_VALUES).length + ' foods set, saturation x' + SATURATION_SCALE)
})
