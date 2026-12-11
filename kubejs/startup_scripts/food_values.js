// Food difficulty: food values [hunger, saturation modifier].
// Vanilla: strength (hunger x (1 + 2 x saturation)) scaled linearly from 4..20.8 down to 4..14 (steak = 14, cap 15);
//   foods at strength 4 or less and the enchanted golden apple are untouched.
// Fossils cooked meats: strength grows with the creature's adult health (13 smallest .. 39 giants), saturation 0.8.
// Saturation modifier is never above 1.0 for any food (2026-12-11): foods that had more get extra hunger instead, same strength.
// Uncooked intermediates (Reagenica batter-coated items waiting for the fryer) are weak: [2, 0.2], below raw meat.
// Effects (e.g. golden apple) are kept: the builder starts from the item's existing food properties.
// Mod dishes (generated 2026-12-11): strength = 14 + 11 x ln(chain cost / 3), drinks half, min 2. Chain cost = station step
//   (crafting 0.25 (lowered 2026-12-11), furnace/Create/Horse Powered 1, cooking stations 1.5, HaC climate smelting 2, fermenting 4; recomputed after the station move) plus the cost of each
//   distinct ingredient, raw crops 1 and animal products 2, from the live recipe graph. Steak (cost 3) = 14. Saturation modifier kept
//   from the mod but held within 0.4..1.0. Vanilla and Fossils values above follow their own rules and are not regenerated.
const FOOD_VALUES = {
 "minecraft:cooked_beef": [
  5,
  0.9
 ],
 "minecraft:cooked_porkchop": [
  5,
  0.9
 ],
 "minecraft:golden_carrot": [
  5,
  0.876
 ],
 "minecraft:cooked_mutton": [
  4,
  0.86
 ],
 "minecraft:cooked_salmon": [
  4,
  0.86
 ],
 "minecraft:golden_apple": [
  3,
  1.0
 ],
 "minecraft:beetroot_soup": [
  4,
  0.68
 ],
 "minecraft:cooked_chicken": [
  4,
  0.68
 ],
 "minecraft:mushroom_stew": [
  4,
  0.68
 ],
 "minecraft:suspicious_stew": [
  4,
  0.68
 ],
 "minecraft:pumpkin_pie": [
  6,
  0.27
 ],
 "minecraft:baked_potato": [
  4,
  0.52
 ],
 "minecraft:bread": [
  4,
  0.52
 ],
 "minecraft:cooked_cod": [
  4,
  0.52
 ],
 "minecraft:cooked_rabbit": [
  4,
  0.52
 ],
 "minecraft:honey_bottle": [
  5,
  0.09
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
  0.68
 ],
 "minecraft:beef": [
  3,
  0.25
 ],
 "minecraft:porkchop": [
  3,
  0.25
 ],
 "minecraft:rabbit": [
  3,
  0.25
 ],
 "minecraft:rotten_flesh": [
  4,
  0.06
 ],
 "fossil:cooked_megalania": [
  11,
  0.8
 ],
 "fossil:cooked_ornitholestes": [
  8,
  0.8
 ],
 "fossil:cooked_parasaurolophus": [
  12,
  0.8
 ],
 "fossil:cooked_pachyrhinosaurus": [
  12,
  0.8
 ],
 "fossil:cooked_diplodocus": [
  15,
  0.8
 ],
 "fossil:cooked_platybelodon": [
  11,
  0.8
 ],
 "fossil:cooked_coelacanth": [
  7,
  0.8
 ],
 "fossil:cooked_stegosaurus": [
  12,
  0.8
 ],
 "fossil:cooked_aquilolamna": [
  8,
  0.8
 ],
 "fossil:cooked_crassigyrinus": [
  8,
  0.8
 ],
 "fossil:cooked_dimetrodon": [
  10,
  0.8
 ],
 "fossil:cooked_triceratops": [
  12,
  0.8
 ],
 "fossil:cooked_walliserops": [
  6,
  0.8
 ],
 "fossil:cooked_confuciusornis": [
  6,
  0.8
 ],
 "fossil:cooked_meganeura": [
  5,
  0.8
 ],
 "fossil:cooked_diplocaulus": [
  6,
  0.8
 ],
 "fossil:cooked_arthropleura": [
  10,
  0.8
 ],
 "fossil:cooked_citipati": [
  8,
  0.8
 ],
 "fossil:cooked_dilophosaurus": [
  10,
  0.8
 ],
 "fossil:cooked_pteranodon": [
  10,
  0.8
 ],
 "fossil:cooked_smilodon": [
  9,
  0.8
 ],
 "fossil:cooked_gastornis": [
  10,
  0.8
 ],
 "fossil:cooked_quetzalcoatlus": [
  11,
  0.8
 ],
 "fossil:cooked_sarcosuchus": [
  12,
  0.8
 ],
 "fossil:cooked_lonchodomas": [
  6,
  0.8
 ],
 "fossil:cooked_mosasaurus": [
  12,
  0.8
 ],
 "fossil:cooked_protoceratops": [
  9,
  0.8
 ],
 "fossil:cooked_compsognathus": [
  6,
  0.8
 ],
 "fossil:cooked_dodo": [
  7,
  0.8
 ],
 "fossil:cooked_nautilus": [
  11,
  0.8
 ],
 "fossil:cooked_tyrannosaurus": [
  12,
  0.8
 ],
 "fossil:cooked_megalograptus": [
  8,
  0.8
 ],
 "fossil:cooked_postosuchus": [
  10,
  0.8
 ],
 "fossil:cooked_dicranurus": [
  6,
  0.8
 ],
 "fossil:cooked_dryosaurus": [
  8,
  0.8
 ],
 "fossil:cooked_henodus": [
  10,
  0.8
 ],
 "fossil:cooked_pachycephalosaurus": [
  9,
  0.8
 ],
 "fossil:cooked_megalodon": [
  12,
  0.8
 ],
 "fossil:cooked_kelenken": [
  11,
  0.8
 ],
 "fossil:cooked_elasmotherium": [
  12,
  0.8
 ],
 "fossil:cooked_quagga": [
  9,
  0.8
 ],
 "fossil:cooked_titanis": [
  11,
  0.8
 ],
 "fossil:cooked_therizinosaurus": [
  12,
  0.8
 ],
 "fossil:cooked_spinosaurus": [
  12,
  0.8
 ],
 "fossil:cooked_velociraptor": [
  8,
  0.8
 ],
 "fossil:cooked_scotoharpes": [
  6,
  0.8
 ],
 "fossil:cooked_edaphosaurus": [
  10,
  0.8
 ],
 "fossil:cooked_dimorphodon": [
  8,
  0.8
 ],
 "fossil:cooked_mammoth": [
  12,
  0.8
 ],
 "fossil:cooked_plesiosaurus": [
  9,
  0.8
 ],
 "fossil:cooked_ichthyosaurus": [
  9,
  0.8
 ],
 "fossil:cooked_sturgeon": [
  7,
  0.8
 ],
 "fossil:cooked_liopleurodon": [
  11,
  0.8
 ],
 "fossil:chicken_soup_cooked": [
  6,
  0.75
 ],
 "fossil:cooked_ankylosaurus": [
  12,
  0.8
 ],
 "fossil:cooked_deinonychus": [
  9,
  0.8
 ],
 "fossil:cooked_tiktaalik": [
  8,
  0.8
 ],
 "fossil:cooked_phorusrhacos": [
  11,
  0.8
 ],
 "fossil:cooked_alligator_gar": [
  7,
  0.8
 ],
 "fossil:cooked_allosaurus": [
  11,
  0.8
 ],
 "fossil:cooked_megaloceros": [
  10,
  0.8
 ],
 "fossil:cooked_psittacosaurus": [
  8,
  0.8
 ],
 "fossil:cooked_brachiosaurus": [
  15,
  0.8
 ],
 "fossil:cooked_ceratosaurus": [
  10,
  0.8
 ],
 "fossil:cooked_gallimimus": [
  10,
  0.8
 ],
 "tofucraft:tofu_chikuwa": [
  7,
  0.563
 ],
 "dcs_climate:food/pancake": [
  18,
  0.413
 ],
 "dcs_climate:food/cup_tea_blue_milk": [
  7,
  0.432
 ],
 "sweetmagic:potatobutter": [
  12,
  0.506
 ],
 "dcs_climate:food/crepe_caramel": [
  19,
  0.407
 ],
 "dcs_climate:food/drink_plum": [
  5,
  0.337
 ],
 "dcs_climate:food/cup_cappuccino_nuts": [
  4,
  0.481
 ],
 "reagenica:beef_stew": [
  11,
  0.973
 ],
 "tofucraft:moyashiohitashi": [
  17,
  0.526
 ],
 "sweetmagic:katsudon": [
  18,
  0.682
 ],
 "dcs_climate:food/stew_tomyumgoong": [
  17,
  0.613
 ],
 "dcs_climate:food/soba_kitsune": [
  16,
  0.424
 ],
 "dcs_climate:food/bread_nuts_baked": [
  11,
  0.426
 ],
 "sweetmagic:salad_ohitasi": [
  17,
  0.516
 ],
 "dcs_climate:food/icecream_melon": [
  14,
  0.402
 ],
 "reagenica:maitake_tempura": [
  4,
  0.999
 ],
 "dcs_climate:food/sashimi_white": [
  8,
  0.375
 ],
 "dcs_climate:food/pasta_ketchup": [
  17,
  0.599
 ],
 "dcs_climate:food/drink_lassi_plane": [
  7,
  0.375
 ],
 "sweetmagic:baked_corn": [
  12,
  0.434
 ],
 "dcs_climate:food/stick_vegi_cooked": [
  12,
  0.401
 ],
 "sweetmagic:icing_cookies": [
  15,
  0.473
 ],
 "dcs_climate:food/deepfry_tonkatsu": [
  15,
  0.415
 ],
 "dcs_climate:food/icecream_cocoa": [
  7,
  0.402
 ],
 "tofucraft:negima": [
  14,
  0.678
 ],
 "urushi:egg_sushi": [
  8,
  0.654
 ],
 "sweetmagic:hotcake": [
  13,
  0.673
 ],
 "quark:cooked_crab_leg": [
  5,
  0.9
 ],
 "urushi:gomoku_gohan": [
  11,
  0.797
 ],
 "reagenica:raw_fried_salmon": [
  2,
  0.2
 ],
 "dcs_climate:food/tempura_fish": [
  13,
  0.403
 ],
 "tofucraft:soulmanju": [
  6,
  0.403
 ],
 "reagenica:nanbanzuke": [
  12,
  0.972
 ],
 "tofucraft:soborotofusaute": [
  15,
  0.759
 ],
 "reagenica:corn_soup": [
  10,
  1.061
 ],
 "dcs_climate:food/ramen_tantan": [
  14,
  0.601
 ],
 "dcs_climate:food/taco_quesadilla": [
  15,
  0.481
 ],
 "dcs_climate:food/stew_cream_salmon": [
  13,
  0.642
 ],
 "reagenica:fugusashi": [
  5,
  0.9
 ],
 "sweetmagic:tri_color_dango": [
  8,
  0.863
 ],
 "urushi:sakura_yokan": [
  8,
  0.852
 ],
 "biomancy:nutrient_bar": [
  1,
  1.685
 ],
 "dcs_climate:food/soup_chinese_crab": [
  14,
  0.576
 ],
 "dcs_climate:food/sandwich_salad": [
  15,
  0.383
 ],
 "sweetmagic:salad_mixoil": [
  18,
  0.522
 ],
 "dcs_climate:food/bottle_sake": [
  8,
  0.384
 ],
 "tofucraft:fukumeni": [
  12,
  0.397
 ],
 "dcs_climate:food/cup_mint": [
  3,
  0.5
 ],
 "dcs_climate:food/icecream_pudding": [
  20,
  0.469
 ],
 "dcs_climate:food/drink_soda_tea": [
  8,
  0.435
 ],
 "sweetmagic:mixed_juice": [
  5,
  0.746
 ],
 "sweetmagic:fried_potato": [
  12,
  0.409
 ],
 "dcs_climate:food/wagashi_kusa": [
  13,
  0.412
 ],
 "dcs_climate:food/donut_rose": [
  19,
  0.415
 ],
 "dcs_climate:food/plate_potato_cooked": [
  10,
  0.625
 ],
 "dcs_climate:food/drink_soda_apple": [
  5,
  0.337
 ],
 "dcs_climate:food/cake_cassata": [
  14,
  0.385
 ],
 "sweetmagic:sunny_side_up": [
  12,
  0.397
 ],
 "dcs_climate:food/hotpot_tofu": [
  12,
  0.635
 ],
 "dcs_climate:food/porridge_simple": [
  8,
  0.547
 ],
 "dcs_climate:food/pasta_puttanesca": [
  15,
  0.615
 ],
 "dcs_climate:food/cup_tea_apple_milk": [
  9,
  0.36
 ],
 "sweetmagic:pizza": [
  16,
  0.703
 ],
 "dcs_climate:food/curry_vegi": [
  16,
  0.581
 ],
 "sweetmagic:yogurt": [
  10,
  0.475
 ],
 "urushi:color_dango": [
  9,
  0.796
 ],
 "dcs_climate:food/kobachi_yakko": [
  14,
  0.586
 ],
 "reagenica:simmered_mizuna_and_mushroom": [
  14,
  1.052
 ],
 "dcs_climate:food/crepe_cream": [
  16,
  0.417
 ],
 "dcs_climate:food/soup_sorrel": [
  14,
  0.564
 ],
 "sweetmagic:butadon": [
  14,
  0.838
 ],
 "urushi:mustard_leaf_and_cod_caviar_gyudon": [
  14,
  0.998
 ],
 "dcs_climate:food/drink_lassi_citrus": [
  7,
  0.37
 ],
 "urushi:tsuna_sushi": [
  8,
  0.654
 ],
 "dcs_climate:food/large_bowl_fish_carpaccio": [
  13,
  0.366
 ],
 "reagenica:meatsauce_spaghetti": [
  11,
  0.934
 ],
 "sweetmagic:ice_strawberrie": [
  16,
  0.434
 ],
 "dcs_climate:food/wabowl_miso_age": [
  16,
  0.616
 ],
 "dcs_climate:food/curry_beans": [
  16,
  0.581
 ],
 "dcs_climate:food/casserole_parmigiana_baked": [
  15,
  0.38
 ],
 "sweetmagic:cake_roll": [
  10,
  0.941
 ],
 "dcs_climate:food/kobachi_white": [
  16,
  0.596
 ],
 "sweetmagic:cookie_jam": [
  16,
  0.474
 ],
 "dcs_climate:food/pizza_sausage_baked": [
  16,
  0.487
 ],
 "dcs_climate:food/drink_soda_grape_white": [
  5,
  0.337
 ],
 "sweetmagic:pumpkin_nituke": [
  8,
  0.547
 ],
 "dcs_climate:food/soup_minestrone": [
  13,
  0.588
 ],
 "tofucraft:moyashiitame": [
  17,
  0.544
 ],
 "dcs_climate:food/plate_big_chicken_cooked": [
  10,
  1.037
 ],
 "sweetmagic:fruit_crepe": [
  18,
  0.403
 ],
 "dcs_climate:food/cake_greentea": [
  9,
  0.404
 ],
 "tofucraft:kinako_mochi": [
  9,
  0.559
 ],
 "dcs_climate:food/drink_pomelo": [
  5,
  0.337
 ],
 "dcs_climate:food/creamsoda_melon": [
  9,
  0.374
 ],
 "reagenica:raw_fried_cod": [
  2,
  0.2
 ],
 "urushi:mandarin_slice": [
  2,
  0.592
 ],
 "sweetmagic:salad_fruit": [
  11,
  0.56
 ],
 "sweetmagic:cooked_rice": [
  8,
  0.5
 ],
 "dcs_climate:food/omelet_vegi": [
  10,
  0.746
 ],
 "dcs_climate:food/cake_jelly_rose": [
  20,
  0.402
 ],
 "dcs_climate:food/drink_mandarin": [
  5,
  0.337
 ],
 "sweetmagic:peppers_with_soy_sauce_and_bonito": [
  16,
  0.58
 ],
 "dcs_climate:food/fried_egg": [
  8,
  0.375
 ],
 "sweetmagic:pretzel": [
  11,
  0.808
 ],
 "dcs_climate:food/curry_green": [
  16,
  0.591
 ],
 "tofucraft:tofu_buns_burger": [
  7,
  0.774
 ],
 "reagenica:fig_and_meat_saute": [
  11,
  1.047
 ],
 "dcs_climate:food/deepfry_croquette_corn": [
  18,
  0.397
 ],
 "dcs_climate:food/soup_cream_shrimp": [
  15,
  0.615
 ],
 "tofucraft:tofugrilled": [
  5,
  0.454
 ],
 "urushi:butadon": [
  13,
  1.014
 ],
 "tofucraft:oage": [
  6,
  0.667
 ],
 "urushi:tkg": [
  7,
  0.774
 ],
 "tofucraft:saltymelon": [
  6,
  0.443
 ],
 "dcs_climate:food/ramen_naeng_myeon": [
  18,
  0.571
 ],
 "sweetmagic:pumpkin_soup": [
  10,
  0.77
 ],
 "dcs_climate:food/dumpling_buckwheat": [
  4,
  0.386
 ],
 "dcs_climate:food/taco_avocado": [
  17,
  0.508
 ],
 "sweetmagic:sushi_egg": [
  19,
  0.494
 ],
 "dcs_climate:food/stew_tomyumgai": [
  17,
  0.613
 ],
 "dcs_climate:food/drink_tea_barley": [
  4,
  0.34
 ],
 "dcs_climate:food/drink_mango": [
  5,
  0.337
 ],
 "reagenica:dango_kinako": [
  11,
  1.054
 ],
 "dcs_climate:food/stew_erwten": [
  12,
  0.624
 ],
 "sweetmagic:icebox_cookie": [
  14,
  0.509
 ],
 "reagenica:salmon_marinade": [
  10,
  1.021
 ],
 "sweetmagic:panna_cotta": [
  13,
  0.668
 ],
 "dcs_climate:food/stew_offal": [
  12,
  0.587
 ],
 "dcs_climate:food/tart_apple_baked": [
  18,
  0.498
 ],
 "sweetmagic:french_toast": [
  20,
  0.389
 ],
 "dcs_climate:food/saute_fuyung_dan": [
  12,
  0.755
 ],
 "sweetmagic:strawberry_tart": [
  11,
  1.002
 ],
 "dcs_climate:food/muesli": [
  11,
  0.366
 ],
 "dcs_climate:food/icecream_guava": [
  14,
  0.402
 ],
 "reagenica:garden_salad": [
  5,
  1.021
 ],
 "reagenica:mayocorn_gunkan": [
  13,
  1.051
 ],
 "dcs_climate:food/pasta_krill": [
  13,
  0.558
 ],
 "dcs_climate:food/oat_milk": [
  4,
  0.315
 ],
 "dcs_climate:food/rice_omerice": [
  20,
  0.597
 ],
 "dcs_climate:food/saute_cashew_chicken": [
  14,
  0.806
 ],
 "urushi:green_onion_and_raw_egg_gyudon": [
  14,
  0.996
 ],
 "sweetmagic:applepie": [
  14,
  0.683
 ],
 "reagenica:pork_onion": [
  14,
  1.023
 ],
 "dcs_climate:food/bottle_wine": [
  5,
  0.481
 ],
 "dcs_climate:food/saute_yuxiang_qiezi": [
  16,
  0.808
 ],
 "dcs_climate:food/plate_pumpkin_cooked": [
  14,
  0.598
 ],
 "sweetmagic:coconut_juice": [
  5,
  0.543
 ],
 "dcs_climate:food/cake_berry": [
  18,
  0.404
 ],
 "dcs_climate:food/deepfry_croquette_crab": [
  18,
  0.415
 ],
 "tofucraft:inari": [
  13,
  0.793
 ],
 "reagenica:ikura_gunkan": [
  13,
  1.007
 ],
 "reagenica:popcorn": [
  3,
  1.09
 ],
 "urushi:salmon_sushi": [
  9,
  0.648
 ],
 "urushi:roasted_rice_cake": [
  6,
  0.74
 ],
 "dcs_climate:food/icecream_berry": [
  14,
  0.402
 ],
 "sweetmagic:white_chocolate": [
  7,
  1.058
 ],
 "urushi:fried_shrimp": [
  10,
  0.746
 ],
 "dcs_climate:food/sundae_peach": [
  17,
  0.407
 ],
 "dcs_climate:food/large_bowl_acqua_pazza": [
  12,
  0.747
 ],
 "dcs_climate:food/stick_chicken_cooked": [
  11,
  0.392
 ],
 "dcs_climate:food/grilled_salmon": [
  10,
  0.435
 ],
 "dcs_climate:food/icecream_nuts": [
  15,
  0.383
 ],
 "dcs_climate:food/crepe_tuna": [
  18,
  0.404
 ],
 "sweetmagic:sukiyaki": [
  19,
  0.506
 ],
 "dcs_climate:food/kobachi_tikuzen": [
  18,
  0.627
 ],
 "sweetmagic:melon_bread": [
  15,
  0.448
 ],
 "sweetmagic:mont_blanc": [
  10,
  0.736
 ],
 "dcs_climate:food/taco_fish": [
  19,
  0.494
 ],
 "dcs_climate:food/saute_mabo_tofu": [
  13,
  0.805
 ],
 "sweetmagic:macaroon": [
  12,
  0.518
 ],
 "sweetmagic:croquette": [
  12,
  0.624
 ],
 "dcs_climate:food/plate_beef_cooked": [
  7,
  1.011
 ],
 "dcs_climate:food/bread_cream_baked": [
  15,
  0.383
 ],
 "tofucraft:hiyayakko": [
  17,
  0.397
 ],
 "sweetmagic:itigo_daihuku": [
  11,
  0.491
 ],
 "rats:confit_byaldi": [
  11,
  0.949
 ],
 "dcs_climate:food/soup_leaves": [
  12,
  0.472
 ],
 "dcs_climate:food/drink_soda_melon": [
  5,
  0.337
 ],
 "dcs_climate:food/drink_vegetable": [
  5,
  0.435
 ],
 "tofucraft:nanbantofu": [
  16,
  0.569
 ],
 "dcs_climate:food/bottle_wine_white": [
  5,
  0.481
 ],
 "dcs_climate:food/deepfry_croquette_potato": [
  16,
  0.39
 ],
 "dcs_climate:food/tempura_prawn": [
  13,
  0.403
 ],
 "dcs_climate:food/cake_butter": [
  16,
  0.424
 ],
 "tofucraft:tofunian_soy_chocolate": [
  11,
  0.377
 ],
 "sweetmagic:vienna_coffee": [
  4,
  0.834
 ],
 "dcs_climate:food/casserole_shepherds_pie_baked": [
  19,
  0.389
 ],
 "dcs_climate:food/chazuke_ume": [
  18,
  0.378
 ],
 "dcs_climate:food/bread_sausage_baked": [
  10,
  0.634
 ],
 "tofucraft:smoketofu": [
  5,
  0.454
 ],
 "sweetmagic:banana_smoothy": [
  11,
  0.777
 ],
 "rats:potato_pancake": [
  5,
  0.584
 ],
 "dcs_climate:food/salad_nuts": [
  8,
  0.43
 ],
 "urushi:matcha_yokan": [
  8,
  0.88
 ],
 "create:builders_tea": [
  4,
  0.528
 ],
 "rats:cheese": [
  7,
  0.5
 ],
 "dcs_climate:food/drink_grape_white": [
  3,
  0.535
 ],
 "urushi:minced_tuna_bowl": [
  8,
  0.76
 ],
 "dcs_climate:food/tart_berry_baked": [
  18,
  0.481
 ],
 "dcs_climate:food/casserole_gratin_onion_baked": [
  17,
  0.382
 ],
 "sweetmagic:donut_strawberrychoco": [
  15,
  0.72
 ],
 "dcs_climate:food/drink_soda_peach": [
  5,
  0.337
 ],
 "dcs_climate:food/hotpot_malatang": [
  12,
  0.561
 ],
 "dcs_climate:food/cup_mallow": [
  3,
  0.5
 ],
 "dcs_climate:food/pasta_squid": [
  13,
  0.598
 ],
 "sweetmagic:amazake": [
  9,
  0.43
 ],
 "sweetmagic:baked_green_onion": [
  7,
  0.675
 ],
 "sweetmagic:applecandy": [
  9,
  0.59
 ],
 "sweetmagic:salad_coleslaw": [
  20,
  0.424
 ],
 "dcs_climate:food/stick_offal_cooked": [
  11,
  0.392
 ],
 "sweetmagic:rum": [
  10,
  0.372
 ],
 "sweetmagic:soy_soup": [
  19,
  0.422
 ],
 "sweetmagic:sushi_salmon": [
  18,
  0.498
 ],
 "dcs_climate:food/wabowl_miso_eggplant": [
  15,
  0.626
 ],
 "dcs_climate:food/cake_jelly_grape": [
  18,
  0.401
 ],
 "urushi:kusa_dango": [
  8,
  0.852
 ],
 "sweetmagic:yule_log": [
  18,
  0.401
 ],
 "sweetmagic:red_bean_dango": [
  8,
  0.874
 ],
 "dcs_climate:food/food_umeboshi": [
  13,
  0.403
 ],
 "dcs_climate:food/cup_rosehip": [
  4,
  0.481
 ],
 "reagenica:sumeshi": [
  12,
  1.057
 ],
 "sweetmagic:milkshake": [
  7,
  0.39
 ],
 "dcs_climate:food/casserole_stuffing_baked": [
  16,
  0.399
 ],
 "dcs_climate:food/cup_tea_berry_milk": [
  9,
  0.36
 ],
 "dcs_climate:food/kobachi_namasu": [
  13,
  0.642
 ],
 "dcs_climate:food/tart_quiche_baked": [
  17,
  0.483
 ],
 "dcs_climate:food/donut_mint": [
  18,
  0.402
 ],
 "dcs_climate:food/saute_green_squid": [
  9,
  0.858
 ],
 "northstar:strawberry_ice_cream": [
  4,
  0.692
 ],
 "tofucraft:tastystew": [
  12,
  0.878
 ],
 "urushi:abura_age": [
  7,
  0.357
 ],
 "sweetmagic:pine_smoothy": [
  13,
  0.403
 ],
 "sweetmagic:omelet": [
  11,
  0.483
 ],
 "dcs_climate:food/icecream_vanilla": [
  16,
  0.424
 ],
 "dcs_climate:food/soup_leek": [
  12,
  0.472
 ],
 "dcs_climate:food/stick_beef_cooked": [
  11,
  0.392
 ],
 "tofucraft:mabodofu": [
  13,
  0.942
 ],
 "dcs_climate:food/tart_cocoa_baked": [
  9,
  0.459
 ],
 "dcs_climate:food/rice_boiled": [
  9,
  0.372
 ],
 "sweetmagic:salad_mixcorn": [
  20,
  0.411
 ],
 "dcs_climate:food/ramen_shoyu": [
  17,
  0.584
 ],
 "tofucraft:hell_mabou": [
  13,
  0.63
 ],
 "rats:herb_bundle": [
  7,
  0.357
 ],
 "dcs_climate:food/chazuke_tarako": [
  15,
  0.408
 ],
 "urushi:rice_ball": [
  5,
  0.584
 ],
 "sweetmagic:cocoa_liqueur": [
  6,
  0.524
 ],
 "sweetmagic:mille_feuille": [
  19,
  0.418
 ],
 "tofucraft:tofuhamburg": [
  4,
  0.692
 ],
 "dcs_climate:food/cup_tea_green_milk": [
  5,
  0.481
 ],
 "dcs_climate:food/stick_corn_cooked": [
  10,
  0.358
 ],
 "dcs_climate:food/stew_bakkutteh": [
  12,
  0.561
 ],
 "reagenica:tomato_soup": [
  10,
  1.011
 ],
 "dcs_climate:food/rice_pilav": [
  12,
  0.503
 ],
 "dcs_climate:food/bread_tortilla_baked": [
  14,
  0.395
 ],
 "dcs_climate:food/cup_cappuccino_cocoa": [
  4,
  0.481
 ],
 "tofucraft:ricetofu": [
  7,
  0.621
 ],
 "sweetmagic:fluit_mix": [
  12,
  0.389
 ],
 "dcs_climate:food/salad_salmon": [
  10,
  0.392
 ],
 "sweetmagic:cheese_gyudon": [
  17,
  0.635
 ],
 "dcs_climate:food/drink_soda_berry": [
  6,
  0.327
 ],
 "dcs_climate:food/deepfry_croquette_pumpkin": [
  16,
  0.408
 ],
 "sweetmagic:donut_choco": [
  15,
  0.704
 ],
 "reagenica:onigiri_salmon": [
  12,
  0.985
 ],
 "dcs_climate:food/soup_chilibeans": [
  11,
  0.786
 ],
 "urushi:cheese_gyudon_with_onsen_egg": [
  14,
  1.015
 ],
 "dcs_climate:food/drink_lemon": [
  5,
  0.337
 ],
 "sweetmagic:butter_role": [
  16,
  0.389
 ],
 "dcs_climate:food/cake_cream_mango": [
  14,
  0.425
 ],
 "reagenica:dango_sanshoku": [
  11,
  1.061
 ],
 "dcs_climate:food/wagashi_sakura": [
  14,
  0.409
 ],
 "dcs_climate:food/tart_quiche_salmon_baked": [
  17,
  0.483
 ],
 "dcs_climate:food/kobachi_flower": [
  20,
  0.575
 ],
 "dcs_climate:food/kobachi_poisson_cru": [
  10,
  0.604
 ],
 "dcs_climate:food/stew_palmnuts": [
  13,
  0.588
 ],
 "dcs_climate:food/phat_thai_chicken": [
  16,
  0.626
 ],
 "dcs_climate:food/ramen_tomyum": [
  19,
  0.574
 ],
 "sweetmagic:condensed_milk_shaved_ice": [
  7,
  0.352
 ],
 "dcs_climate:food/crepe_sugar": [
  14,
  0.418
 ],
 "dcs_climate:food/drink_soda_guava": [
  6,
  0.327
 ],
 "dcs_climate:food/stick_potato_cooked": [
  10,
  0.358
 ],
 "tofucraft:onigiri_salt": [
  7,
  0.643
 ],
 "urushi:tsuna_sashimi": [
  5,
  0.454
 ],
 "sweetmagic:coconuts_cookie": [
  15,
  0.473
 ],
 "dcs_climate:food/cup_tea_black": [
  8,
  0.399
 ],
 "reagenica:roasted_soybeans": [
  5,
  0.454
 ],
 "sweetmagic:scone": [
  13,
  0.603
 ],
 "urushi:yokan": [
  8,
  0.726
 ],
 "tofucraft:soymeatdon": [
  13,
  0.787
 ],
 "urushi:kusa_mochi": [
  8,
  0.822
 ],
 "dcs_climate:food/plate_fish_cooked": [
  10,
  0.558
 ],
 "dcs_climate:food/wagashi_daifuku": [
  14,
  0.409
 ],
 "dcs_climate:food/curry_butter_chicken": [
  17,
  0.628
 ],
 "tofucraft:kinako_bread": [
  11,
  0.705
 ],
 "sweetmagic:canele": [
  14,
  0.71
 ],
 "sweetmagic:apple_jelly": [
  9,
  0.736
 ],
 "dcs_climate:food/iwashi_mentai": [
  20,
  0.431
 ],
 "sweetmagic:eclair": [
  16,
  0.599
 ],
 "dcs_climate:food/galette_complete": [
  13,
  0.789
 ],
 "dcs_climate:food/stew_tomyumpla": [
  17,
  0.613
 ],
 "reagenica:chicken_saute": [
  15,
  1.009
 ],
 "dcs_climate:food/curry_vindaloo": [
  18,
  0.577
 ],
 "dcs_climate:food/kobachi_tuna_avocado": [
  15,
  0.61
 ],
 "dcs_climate:food/grilled_crab": [
  8,
  0.375
 ],
 "dcs_climate:food/dumpling_cereals": [
  4,
  0.386
 ],
 "tofucraft:zunda_ingot": [
  8,
  1.049
 ],
 "sweetmagic:kurikinton": [
  11,
  0.574
 ],
 "dcs_climate:food/plate_meat_cooked": [
  8,
  0.822
 ],
 "dcs_climate:food/stick_fish_cooked": [
  11,
  0.392
 ],
 "urushi:roasted_shiitake": [
  5,
  0.454
 ],
 "dcs_climate:food/pasta_cod": [
  15,
  0.571
 ],
 "urushi:rice_cake": [
  5,
  0.584
 ],
 "sweetmagic:gyuudon": [
  19,
  0.486
 ],
 "dcs_climate:food/hotpot_chicken": [
  13,
  0.625
 ],
 "dcs_climate:food/cake_lemon": [
  18,
  0.404
 ],
 "urushi:yakitori": [
  8,
  0.822
 ],
 "sweetmagic:castella": [
  17,
  0.423
 ],
 "dcs_climate:food/soup_cream_spinach": [
  14,
  0.531
 ],
 "tofucraft:okarastick": [
  10,
  0.392
 ],
 "dcs_climate:food/cup_coffee": [
  5,
  0.481
 ],
 "sweetmagic:sandwich_fruit": [
  12,
  0.867
 ],
 "sweetmagic:dumpling": [
  15,
  0.751
 ],
 "sweetmagic:devil_cake": [
  20,
  0.384
 ],
 "sweetmagic:raspberrypie": [
  13,
  0.744
 ],
 "dcs_climate:food/drink_lassi_mango": [
  7,
  0.37
 ],
 "dcs_climate:food/stew_kharcho": [
  14,
  0.626
 ],
 "dcs_climate:food/icecream_citrus": [
  14,
  0.402
 ],
 "rats:plague_stew": [
  11,
  0.377
 ],
 "sweetmagic:baked_shrimp": [
  11,
  0.366
 ],
 "sweetmagic:sweet_potato": [
  13,
  0.702
 ],
 "dcs_climate:food/udon_simple": [
  14,
  0.425
 ],
 "dcs_climate:food/rice_jambalaya": [
  13,
  0.526
 ],
 "rats:assorted_vegetables": [
  2,
  0.592
 ],
 "dcs_climate:food/sashimi_tuna": [
  8,
  0.375
 ],
 "sweetmagic:imokenpi": [
  12,
  0.427
 ],
 "reagenica:seasoned_gohan": [
  14,
  1.004
 ],
 "sweetmagic:sponge_cake": [
  16,
  0.423
 ],
 "tofucraft:rice_nether_natto": [
  7,
  0.621
 ],
 "urushi:salt_ramen": [
  8,
  1.023
 ],
 "dcs_climate:food/cup_cappuccino": [
  3,
  0.5
 ],
 "urushi:gyudon": [
  14,
  0.961
 ],
 "dcs_climate:food/curry_spinach": [
  16,
  0.59
 ],
 "dcs_climate:food/saute_gan_shao_yu": [
  16,
  0.817
 ],
 "reagenica:cooked_matsutake": [
  3,
  1.09
 ],
 "reagenica:fruit_salad": [
  6,
  1.007
 ],
 "dcs_climate:food/soba_tenpura": [
  18,
  0.418
 ],
 "reagenica:sushi_fugu": [
  13,
  0.989
 ],
 "sweetmagic:riceball_salt": [
  13,
  0.482
 ],
 "dcs_climate:food/stew_cream_mushroom": [
  13,
  0.607
 ],
 "dcs_climate:food/taco_meat": [
  18,
  0.511
 ],
 "reagenica:sushi_seabream": [
  13,
  0.974
 ],
 "sweetmagic:natto_rice": [
  8,
  0.705
 ],
 "dcs_climate:food/pasta_prawn": [
  13,
  0.598
 ],
 "reagenica:onigiri_tunamayo": [
  13,
  0.951
 ],
 "dcs_climate:food/cup_tea_berry": [
  8,
  0.428
 ],
 "urushi:salmon_roe_sushi": [
  10,
  0.646
 ],
 "sweetmagic:berryorange_juice": [
  5,
  0.453
 ],
 "dcs_climate:food/kobachi_taro_squid": [
  18,
  0.57
 ],
 "urushi:karaage": [
  13,
  0.769
 ],
 "sweetmagic:gateau_chocolat": [
  8,
  0.581
 ],
 "dcs_climate:food/cup_saffron": [
  3,
  0.5
 ],
 "dcs_climate:food/rice_hainan_chicken": [
  13,
  0.479
 ],
 "sweetmagic:caramel_popcorn": [
  16,
  0.393
 ],
 "sweetmagic:kurigohan": [
  11,
  0.645
 ],
 "dcs_climate:food/donut_cinnamon": [
  18,
  0.388
 ],
 "dcs_climate:food/rice_taimeshi": [
  13,
  0.426
 ],
 "sweetmagic:salmondon": [
  18,
  0.498
 ],
 "dcs_climate:food/ramen_laksa": [
  17,
  0.618
 ],
 "dcs_climate:food/chazuke_tai": [
  16,
  0.407
 ],
 "northstar:ice_cream_cone": [
  9,
  0.43
 ],
 "dcs_climate:food/rice_fish": [
  14,
  0.378
 ],
 "tofucraft:nattohiyayakko": [
  17,
  0.42
 ],
 "dcs_climate:food/cake_cream_vanilla": [
  16,
  0.384
 ],
 "sweetmagic:choco_pie": [
  16,
  0.488
 ],
 "dcs_climate:food/plate_bone_marrow_cooked": [
  11,
  0.567
 ],
 "sweetmagic:sweet_and_sour_pork": [
  16,
  0.773
 ],
 "dcs_climate:food/dumpling_tubers": [
  3,
  0.369
 ],
 "dcs_climate:food/sweetpotato_cassava_cooked": [
  10,
  0.358
 ],
 "dcs_climate:food/curry_biriyani": [
  18,
  0.625
 ],
 "tofucraft:okara_donut": [
  10,
  0.392
 ],
 "dcs_climate:food/soup_cream_corn": [
  13,
  0.572
 ],
 "sweetmagic:japanese_fried_chicken": [
  20,
  0.411
 ],
 "urushi:inari": [
  8,
  0.726
 ],
 "dcs_climate:food/kobachi_chicken": [
  17,
  0.621
 ],
 "dcs_climate:food/soup_cream_potato": [
  14,
  0.496
 ],
 "urushi:mitarashi_dango": [
  8,
  0.88
 ],
 "sweetmagic:waffle": [
  13,
  0.635
 ],
 "sweetmagic:pork_soup": [
  16,
  0.626
 ],
 "dcs_climate:food/donut_cocoa": [
  9,
  0.383
 ],
 "tofucraft:tofusteak": [
  2,
  0.692
 ],
 "dcs_climate:food/salad_melon": [
  8,
  0.43
 ],
 "tofucraft:pudding_soymilk": [
  7,
  0.363
 ],
 "tofucraft:crimson_soup": [
  9,
  0.539
 ],
 "dcs_climate:food/udon_kitsune": [
  16,
  0.395
 ],
 "dcs_climate:food/cake_tarte_tatin": [
  17,
  0.4
 ],
 "dcs_climate:food/rice_napa": [
  10,
  0.404
 ],
 "sweetmagic:seaplant_soup": [
  14,
  0.402
 ],
 "sweetmagic:saba_miso": [
  16,
  0.512
 ],
 "sweetmagic:german_tree_cake": [
  16,
  0.48
 ],
 "rats:rat_burger": [
  7,
  0.955
 ],
 "urushi:sweetfish_with_salt": [
  8,
  0.451
 ],
 "dcs_climate:food/omelet_basic": [
  8,
  0.863
 ],
 "sweetmagic:marshmallow": [
  13,
  0.477
 ],
 "dcs_climate:food/pasta_oil": [
  11,
  0.642
 ],
 "dcs_climate:food/porridge_milk": [
  5,
  0.508
 ],
 "reagenica:candied_fig": [
  11,
  0.995
 ],
 "dcs_climate:food/plate_stuffed_bellpepper_cooked": [
  14,
  0.598
 ],
 "reagenica:tarako": [
  4,
  0.854
 ],
 "dcs_climate:food/deepfry_karaage": [
  15,
  0.415
 ],
 "dcs_climate:food/casserole_janssons_frestelese_baked": [
  18,
  0.424
 ],
 "dcs_climate:food/pasta_carbonara": [
  15,
  0.594
 ],
 "sweetmagic:bagel": [
  8,
  0.874
 ],
 "dcs_climate:food/tart_peach_baked": [
  19,
  0.491
 ],
 "tofucraft:misodengaku": [
  14,
  0.594
 ],
 "dcs_climate:food/crepe_baked": [
  10,
  0.435
 ],
 "tofucraft:hell_red_soup": [
  10,
  0.967
 ],
 "tofucraft:zundamanju": [
  11,
  0.416
 ],
 "dcs_climate:food/donut_berry": [
  18,
  0.402
 ],
 "sweetmagic:cheese_cake": [
  11,
  0.975
 ],
 "sweetmagic:kiritanpo": [
  13,
  0.429
 ],
 "sweetmagic:chocolate_muffin": [
  17,
  0.394
 ],
 "dcs_climate:food/sausage_curry": [
  16,
  0.778
 ],
 "dcs_climate:food/drink_soda_plum": [
  6,
  0.327
 ],
 "dcs_climate:food/soup_gaspacho": [
  12,
  0.566
 ],
 "dcs_climate:food/rice_jollof": [
  13,
  0.526
 ],
 "urushi:so": [
  7,
  0.388
 ],
 "dcs_climate:food/wabowl_miso_carp": [
  16,
  0.6
 ],
 "reagenica:pizza_margherita": [
  9,
  0.946
 ],
 "reagenica:mentaiko": [
  14,
  1.026
 ],
 "reagenica:raisin_bread": [
  5,
  1.07
 ],
 "tofucraft:steamed_bread": [
  8,
  0.472
 ],
 "sweetmagic:salad_caesar": [
  19,
  0.594
 ],
 "dcs_climate:food/drink_soda_mango": [
  6,
  0.327
 ],
 "tofucraft:meatwrapped_yuba": [
  7,
  0.819
 ],
 "dcs_climate:food/pizza_mentai_baked": [
  18,
  0.475
 ],
 "sweetmagic:raw_egg_rice": [
  9,
  0.686
 ],
 "sweetmagic:hamburger": [
  20,
  0.678
 ],
 "dcs_climate:food/curry_rice": [
  16,
  0.618
 ],
 "dcs_climate:food/sandwich_salmon": [
  14,
  0.429
 ],
 "sweetmagic:steak_hamburg": [
  10,
  0.482
 ],
 "sweetmagic:cafe_latte": [
  6,
  0.409
 ],
 "reagenica:onigiri_miso": [
  13,
  0.983
 ],
 "tofucraft:tofusomenbowl_glass": [
  20,
  0.387
 ],
 "sweetmagic:baked_banana": [
  9,
  0.414
 ],
 "dcs_climate:food/drink_soda_grape": [
  5,
  0.337
 ],
 "dcs_climate:food/zarusoba_siso": [
  20,
  0.48
 ],
 "dcs_climate:food/tempura_umesiso": [
  18,
  0.385
 ],
 "reagenica:kakiage": [
  8,
  0.912
 ],
 "create:honeyed_apple": [
  10,
  0.84
 ],
 "sweetmagic:roll_cabbage": [
  13,
  0.752
 ],
 "tofucraft:yakionigiri_shoyu": [
  13,
  0.678
 ],
 "reagenica:maitake_salmon_gohan": [
  14,
  1.004
 ],
 "dcs_climate:food/stick_lettuce_cooked": [
  12,
  0.401
 ],
 "dcs_climate:food/large_bowl_fish": [
  11,
  0.713
 ],
 "sweetmagic:lemon_cookie": [
  15,
  0.513
 ],
 "dcs_climate:food/curry_massaman": [
  16,
  0.602
 ],
 "tofucraft:yakionigiri_miso": [
  13,
  0.678
 ],
 "dcs_climate:food/sandwich_egg": [
  12,
  0.427
 ],
 "dcs_climate:food/sandwich_fruit": [
  13,
  0.403
 ],
 "sweetmagic:blueberry_muffin": [
  15,
  0.513
 ],
 "dcs_climate:food/cup_coffee_cardamom": [
  6,
  0.401
 ],
 "dcs_climate:food/kobachi_pumpkin": [
  17,
  0.609
 ],
 "reagenica:fig_vinegar_drink": [
  6,
  0.755
 ],
 "sweetmagic:sandwich": [
  16,
  0.626
 ],
 "sweetmagic:spinach_egg": [
  14,
  0.78
 ],
 "dcs_climate:food/ramen_tantan_sesami": [
  14,
  0.601
 ],
 "dcs_climate:food/salad_tofu": [
  10,
  0.392
 ],
 "sweetmagic:baked_sweetpotato": [
  11,
  0.392
 ],
 "dcs_climate:food/tempura_vegi": [
  15,
  0.421
 ],
 "sweetmagic:lemon_shaved_ice": [
  12,
  0.401
 ],
 "dcs_climate:food/drink_guava": [
  5,
  0.337
 ],
 "tofucraft:monster_jerky": [
  9,
  0.43
 ],
 "tofucraft:nanban": [
  14,
  0.742
 ],
 "sweetmagic:fish_and_chips": [
  14,
  0.714
 ],
 "dcs_climate:food/food_tsukemono": [
  12,
  0.409
 ],
 "dcs_climate:food/rice_mushroom": [
  10,
  0.423
 ],
 "dcs_climate:food/rice_paellia": [
  14,
  0.492
 ],
 "sweetmagic:youkan": [
  7,
  1.101
 ],
 "dcs_climate:food/drink_apple": [
  3,
  0.535
 ],
 "sweetmagic:ice_choco": [
  13,
  0.792
 ],
 "dcs_climate:food/saute_baiqieji": [
  11,
  0.763
 ],
 "urushi:shrimp_sushi": [
  8,
  0.654
 ],
 "sweetmagic:sauteed_mushrooms": [
  12,
  0.621
 ],
 "sweetmagic:honey_lemon": [
  9,
  0.372
 ],
 "dcs_climate:food/cup_tea_lemon": [
  8,
  0.435
 ],
 "urushi:syari": [
  6,
  0.403
 ],
 "reagenica:berry_vinegar_drink": [
  6,
  0.755
 ],
 "dcs_climate:food/food_yogult": [
  12,
  0.427
 ],
 "dcs_climate:food/saute_koushuiji": [
  15,
  0.827
 ],
 "dcs_climate:food/donut_coconut": [
  18,
  0.402
 ],
 "dcs_climate:food/sausage_saute": [
  13,
  0.762
 ],
 "dcs_climate:food/bread_square_baked": [
  10,
  0.435
 ],
 "sweetmagic:strawberry_jelly": [
  9,
  0.736
 ],
 "dcs_climate:food/zarusoba": [
  20,
  0.471
 ],
 "dcs_climate:food/porridge_saffron": [
  14,
  0.568
 ],
 "dcs_climate:food/pizza_tomato_baked": [
  12,
  0.462
 ],
 "sweetmagic:maritozzo": [
  18,
  0.4
 ],
 "create:sweet_roll": [
  7,
  0.726
 ],
 "tofucraft:cooked_tofufish": [
  6,
  0.667
 ],
 "dcs_climate:food/soup_cream_parsnip": [
  14,
  0.496
 ],
 "sweetmagic:butter_toast": [
  13,
  0.378
 ],
 "dcs_climate:food/ramen_okinawa": [
  18,
  0.609
 ],
 "dcs_climate:food/bread_flat_baked": [
  8,
  0.451
 ],
 "dcs_climate:food/sweetpotato_cooked": [
  11,
  0.416
 ],
 "tofucraft:soy_chocolate": [
  9,
  0.43
 ],
 "dcs_climate:food/food_sauerkraut": [
  15,
  0.403
 ],
 "sweetmagic:coconut_milk_liqueur": [
  5,
  0.873
 ],
 "dcs_climate:food/stick_eggplant_cooked": [
  10,
  0.358
 ],
 "dcs_climate:food/plate_big_garlic_cooked": [
  10,
  0.786
 ],
 "tofucraft:chikuwa": [
  10,
  0.634
 ],
 "rats:string_cheese": [
  10,
  0.358
 ],
 "dcs_climate:food/kobachi_skipjack_avocado": [
  15,
  0.631
 ],
 "tofucraft:goheimochi": [
  14,
  0.628
 ],
 "dcs_climate:food/phat_thai_prawn": [
  16,
  0.626
 ],
 "dcs_climate:food/crepe_berry": [
  20,
  0.395
 ],
 "dcs_climate:food/kobachi_age": [
  18,
  0.575
 ],
 "dcs_climate:food/hotpot_crab": [
  13,
  0.588
 ],
 "sweetmagic:cream_filled_roll": [
  14,
  0.74
 ],
 "dcs_climate:food/saute_sanbeiji": [
  14,
  0.78
 ],
 "dcs_climate:food/cup_caffe_latte": [
  3,
  0.5
 ],
 "reagenica:carrot_stick_with_misomayo": [
  11,
  0.999
 ],
 "tofucraft:ricesoborotofu": [
  15,
  0.631
 ],
 "sweetmagic:cream_puff": [
  14,
  0.683
 ],
 "dcs_climate:food/cup_hibiscus": [
  4,
  0.481
 ],
 "sweetmagic:cream_brulee": [
  15,
  0.399
 ],
 "dcs_climate:food/saute_green": [
  8,
  0.822
 ],
 "rats:cooked_rat": [
  4,
  0.692
 ],
 "reagenica:beans_soup": [
  10,
  1.051
 ],
 "dcs_climate:food/wabowl_miso_tofu": [
  16,
  0.591
 ],
 "dcs_climate:food/casserole_gratin_shrimp_baked": [
  19,
  0.417
 ],
 "dcs_climate:food/sashimi_salmon": [
  8,
  0.375
 ],
 "sweetmagic:salmon_meuniere": [
  13,
  0.59
 ],
 "reagenica:fried_salmon": [
  9,
  0.925
 ],
 "dcs_climate:food/plate_stuffed_paprika_cooked": [
  14,
  0.598
 ],
 "dcs_climate:food/soup_tarator": [
  13,
  0.62
 ],
 "dcs_climate:food/food_kimchi": [
  17,
  0.389
 ],
 "tofucraft:agedashi_tofu": [
  16,
  0.568
 ],
 "dcs_climate:food/rice_ketchup": [
  19,
  0.475
 ],
 "reagenica:ginkgo_gohan": [
  12,
  0.957
 ],
 "dcs_climate:food/cup_tea_apple": [
  8,
  0.428
 ],
 "dcs_climate:food/zarusoba_tea": [
  11,
  0.4
 ],
 "sweetmagic:ogura_toast": [
  15,
  0.623
 ],
 "dcs_climate:food/rice_chaofan": [
  15,
  0.497
 ],
 "reagenica:chicken_saute_with_potato": [
  15,
  1.009
 ],
 "dcs_climate:food/soba_simple": [
  15,
  0.403
 ],
 "dcs_climate:food/salad_citrus": [
  8,
  0.43
 ],
 "dcs_climate:food/deepfry_croquette_fish": [
  17,
  0.397
 ],
 "reagenica:meat_wine": [
  6,
  0.903
 ],
 "urushi:squid_sushi": [
  9,
  0.648
 ],
 "dcs_climate:food/curry_fish": [
  16,
  0.602
 ],
 "sweetmagic:baked_eggplant": [
  11,
  0.366
 ],
 "urushi:sakura_mochi": [
  8,
  0.822
 ],
 "reagenica:corn_bread": [
  5,
  1.07
 ],
 "tofucraft:rice_nether_natto_leek": [
  8,
  0.654
 ],
 "dcs_climate:food/sandwich_reuben": [
  20,
  0.381
 ],
 "dcs_climate:food/kobachi_pork": [
  16,
  0.604
 ],
 "dcs_climate:food/udon_tenpura": [
  18,
  0.399
 ],
 "sweetmagic:tiramisu": [
  15,
  0.406
 ],
 "dcs_climate:food/casserole_moussaka_baked": [
  18,
  0.38
 ],
 "dcs_climate:food/ramen_tonkotsu": [
  14,
  0.628
 ],
 "dcs_climate:food/pizza_margherita_baked": [
  14,
  0.496
 ],
 "reagenica:roasted_ginkgo": [
  3,
  1.09
 ],
 "tofucraft:ricenattoleek": [
  8,
  0.654
 ],
 "dcs_climate:food/soup_chinese_egg": [
  12,
  0.635
 ],
 "reagenica:raw_kakiage": [
  2,
  0.2
 ],
 "dcs_climate:food/drink_melon": [
  3,
  0.535
 ],
 "sweetmagic:salmon_carpaccio": [
  11,
  0.624
 ],
 "dcs_climate:food/stick_mutton_cooked": [
  11,
  0.392
 ],
 "reagenica:pizza_corn": [
  9,
  0.946
 ],
 "sweetmagic:fruit_wine": [
  4,
  0.547
 ],
 "urushi:pickled_japanese_apricot": [
  6,
  0.443
 ],
 "dcs_climate:food/pasta_beef": [
  15,
  0.586
 ],
 "dcs_climate:food/stew_consomme_vegetable": [
  13,
  0.588
 ],
 "dcs_climate:food/cup_cocoa_milk": [
  6,
  0.34
 ],
 "reagenica:cooked_onion": [
  3,
  1.09
 ],
 "dcs_climate:food/tart_quiche_cod_baked": [
  17,
  0.483
 ],
 "dcs_climate:food/soup_cream_pumpkin": [
  14,
  0.496
 ],
 "tofucraft:tttburger": [
  9,
  0.804
 ],
 "tofucraft:miso_cheese_dengaku": [
  12,
  0.846
 ],
 "tofucraft:tofuegg": [
  13,
  0.403
 ],
 "dcs_climate:food/donut_jelly": [
  19,
  0.385
 ],
 "dcs_climate:food/icecream_watermelon": [
  14,
  0.414
 ],
 "tofucraft:ricenatto": [
  7,
  0.621
 ],
 "dcs_climate:food/cup_tea_black_milk": [
  8,
  0.442
 ],
 "sweetmagic:riceball_grilled": [
  20,
  0.403
 ],
 "tofucraft:soy_karaage": [
  15,
  0.577
 ],
 "dcs_climate:food/creamsoda_mallow": [
  9,
  0.367
 ],
 "sweetmagic:softcream_strawberry": [
  14,
  0.461
 ],
 "sweetmagic:short_cake": [
  8,
  1.045
 ],
 "tofucraft:onigiri": [
  5,
  0.584
 ],
 "sweetmagic:orange_jelly": [
  9,
  0.736
 ],
 "reagenica:nori": [
  3,
  1.09
 ],
 "dcs_climate:food/cup_tea_chai": [
  8,
  0.455
 ],
 "sweetmagic:peach_compote": [
  9,
  0.571
 ],
 "sweetmagic:pork_cutlet": [
  15,
  0.403
 ],
 "reagenica:pot_au_feu": [
  11,
  0.973
 ],
 "sweetmagic:peppers_stuffed_with_meat": [
  18,
  0.592
 ],
 "sweetmagic:jam_toast": [
  17,
  0.41
 ],
 "dcs_climate:food/ramen_houtou": [
  16,
  0.622
 ],
 "dcs_climate:food/fish_meuniere": [
  15,
  0.383
 ],
 "sweetmagic:strawberry_milk": [
  4,
  0.863
 ],
 "dcs_climate:food/rice_seki": [
  10,
  0.423
 ],
 "dcs_climate:food/sashimi_blue": [
  8,
  0.375
 ],
 "sweetmagic:omelet_rice": [
  15,
  0.814
 ],
 "reagenica:onion_soup": [
  10,
  1.051
 ],
 "dcs_climate:food/saute_yuxiang_rousi": [
  16,
  0.825
 ],
 "urushi:cheese_gyudon": [
  14,
  0.992
 ],
 "reagenica:onigiri_soysauce": [
  13,
  0.983
 ],
 "sweetmagic:chocolate": [
  7,
  1.058
 ],
 "dcs_climate:food/kobachi_radish_squid": [
  18,
  0.57
 ],
 "dcs_climate:food/stick_pork_cooked": [
  11,
  0.392
 ],
 "tofucraft:riceburger": [
  9,
  0.838
 ],
 "dcs_climate:food/drink_soda_blue": [
  5,
  0.464
 ],
 "urushi:cooked_sweetfish_with_salt": [
  8,
  0.63
 ],
 "tofucraft:kinakomanju": [
  11,
  0.366
 ],
 "dcs_climate:food/cup_cocoa": [
  5,
  0.323
 ],
 "sweetmagic:steamed_bun": [
  8,
  0.676
 ],
 "sweetmagic:fried_rice": [
  17,
  0.64
 ],
 "dcs_climate:food/drink_milkshake": [
  8,
  0.407
 ],
 "sweetmagic:softcream_chocolate": [
  13,
  0.782
 ],
 "sweetmagic:riceball_salmon": [
  13,
  0.627
 ],
 "dcs_climate:food/salad_potato": [
  11,
  0.416
 ],
 "urushi:gravel_sushi": [
  7,
  0.675
 ],
 "dcs_climate:food/cup_coffee_milk": [
  6,
  0.438
 ],
 "dcs_climate:food/bread_round_baked": [
  8,
  0.398
 ],
 "dcs_climate:food/sashimi_squid": [
  8,
  0.375
 ],
 "dcs_climate:food/stew_borsch": [
  14,
  0.564
 ],
 "dcs_climate:food/wabowl_miso_pork": [
  16,
  0.624
 ],
 "dcs_climate:food/drink_soda_citrus": [
  6,
  0.327
 ],
 "dcs_climate:food/ramen_lanzhou_beef": [
  14,
  0.594
 ],
 "tofucraft:tofucookie": [
  6,
  0.403
 ],
 "dcs_climate:food/simmered_fish": [
  20,
  0.472
 ],
 "dcs_climate:food/bread_corn_baked": [
  14,
  0.432
 ],
 "dcs_climate:food/soba_tsukimi": [
  17,
  0.407
 ],
 "sweetmagic:witch_cake": [
  18,
  0.478
 ],
 "dcs_climate:food/cup_hot_milk": [
  4,
  0.315
 ],
 "dcs_climate:food/large_bowl_lamb": [
  13,
  0.693
 ],
 "dcs_climate:food/sundae_affogato": [
  16,
  0.379
 ],
 "mna:mana_coffee": [
  4,
  0.901
 ],
 "dcs_climate:food/bottle_beer": [
  7,
  0.432
 ],
 "sweetmagic:peach_jelly": [
  9,
  0.736
 ],
 "reagenica:pumpkin_tempura": [
  6,
  1.048
 ],
 "dcs_climate:food/pizza_romana_baked": [
  17,
  0.525
 ],
 "sweetmagic:japanese_mixed_rice": [
  17,
  0.682
 ],
 "dcs_climate:food/tart_pistachio_baked": [
  17,
  0.516
 ],
 "dcs_climate:food/large_bowl_beef": [
  13,
  0.693
 ],
 "rats:potato_knishes": [
  11,
  1.012
 ],
 "sweetmagic:croissant": [
  13,
  0.672
 ],
 "dcs_climate:food/crepe_cocoa": [
  9,
  0.437
 ],
 "dcs_climate:food/kobachi_bamboo": [
  17,
  0.609
 ],
 "sweetmagic:salad_caprese": [
  14,
  0.407
 ],
 "reagenica:matsutake_gohan": [
  11,
  1.065
 ],
 "dcs_climate:food/drink_grape": [
  3,
  0.535
 ],
 "urushi:baked_mochocho": [
  9,
  0.866
 ],
 "tofucraft:nethermanju": [
  6,
  0.403
 ],
 "dcs_climate:food/cup_mallow_lemon": [
  5,
  0.323
 ],
 "dcs_climate:food/cup_tea_green": [
  4,
  0.481
 ],
 "reagenica:sushi": [
  13,
  0.989
 ],
 "create:chocolate_glazed_berries": [
  4,
  0.692
 ],
 "sweetmagic:stew": [
  11,
  0.954
 ],
 "dcs_climate:food/fried_egg_bacon": [
  13,
  0.611
 ],
 "dcs_climate:food/cup_tea_green_sakura": [
  5,
  0.423
 ],
 "sweetmagic:cup_cake": [
  7,
  0.592
 ],
 "reagenica:gohan": [
  10,
  1.07
 ],
 "dcs_climate:food/cup_cappuccino_syrup": [
  7,
  0.421
 ],
 "dcs_climate:food/bread_cinnamon_baked": [
  12,
  0.389
 ],
 "urushi:ohagi": [
  7,
  0.861
 ],
 "dcs_climate:food/saute_gan_shao_xia": [
  12,
  0.816
 ],
 "tofucraft:red_soup": [
  11,
  0.973
 ],
 "dcs_climate:food/stew_lampredotto": [
  10,
  0.625
 ],
 "sweetmagic:madeleine": [
  14,
  0.659
 ],
 "tofucraft:koyadofustew": [
  19,
  0.392
 ],
 "dcs_climate:food/drink_berry": [
  5,
  0.337
 ],
 "reagenica:onigiri_mentai": [
  16,
  0.954
 ],
 "dcs_climate:food/soup_jute": [
  14,
  0.615
 ],
 "dcs_climate:food/tart_lemon_baked": [
  16,
  0.53
 ],
 "dcs_climate:food/curry_red": [
  16,
  0.591
 ],
 "tofucraft:edamame_rice": [
  7,
  0.643
 ],
 "tofucraft:steamed_bread_cocoa": [
  7,
  0.39
 ],
 "sweetmagic:boiled_edamame": [
  9,
  0.406
 ],
 "dcs_climate:food/sandwich_blt": [
  17,
  0.397
 ],
 "dcs_climate:food/rice_barley": [
  7,
  0.432
 ],
 "tofucraft:tastybeefstew": [
  12,
  0.851
 ],
 "reagenica:oyakodon": [
  15,
  0.97
 ],
 "dcs_climate:food/chazuke_sake": [
  8,
  0.424
 ],
 "dcs_climate:food/wabowl_shiruko": [
  10,
  0.581
 ],
 "dcs_climate:food/plate_legs_cooked": [
  9,
  0.559
 ],
 "tofucraft:tofuminced": [
  9,
  0.414
 ],
 "dcs_climate:food/tart_quiche_potato_baked": [
  16,
  0.509
 ],
 "reagenica:sausage": [
  13,
  0.964
 ],
 "sweetmagic:cake_chiffon": [
  11,
  0.578
 ],
 "tofucraft:tofuzunda": [
  15,
  0.421
 ],
 "dcs_climate:food/icecream_grape": [
  14,
  0.402
 ],
 "dcs_climate:food/kobachi_sweetpotato": [
  10,
  0.581
 ],
 "reagenica:raw_tonkatsu": [
  2,
  0.2
 ],
 "sweetmagic:softcream_vannila": [
  16,
  0.393
 ],
 "dcs_climate:food/tempura_ikaten": [
  13,
  0.403
 ],
 "dcs_climate:food/stew_cream_shrimp": [
  13,
  0.642
 ],
 "reagenica:chawanmushi": [
  12,
  1.021
 ],
 "dcs_climate:food/pizza_tonno_baked": [
  15,
  0.521
 ],
 "sweetmagic:talttatan": [
  13,
  0.731
 ],
 "sweetmagic:apple_muffin": [
  12,
  0.766
 ],
 "reagenica:tonkatsu": [
  9,
  0.925
 ],
 "dcs_climate:food/large_bowl_cabbage": [
  11,
  0.686
 ],
 "sweetmagic:sandwitch_egg": [
  14,
  0.752
 ],
 "sweetmagic:buridaikon": [
  18,
  0.418
 ],
 "reagenica:raw_pumpkin_tempura": [
  2,
  0.2
 ],
 "urushi:hiyayakko": [
  6,
  0.403
 ],
 "dcs_climate:food/crepe_apple": [
  19,
  0.407
 ],
 "tofucraft:apricotjerry_bread": [
  9,
  0.659
 ],
 "sweetmagic:choko_cornet": [
  20,
  0.458
 ],
 "sweetmagic:toast": [
  15,
  0.417
 ],
 "tofucraft:zunda_mochi": [
  9,
  0.62
 ],
 "dcs_climate:food/cake_chocolate": [
  18,
  0.404
 ],
 "urushi:cooked_sweetfish": [
  6,
  0.667
 ],
 "tofucraft:edamame_boild": [
  7,
  0.357
 ],
 "dcs_climate:food/porridge_squid": [
  13,
  0.642
 ],
 "sweetmagic:nikujaga": [
  20,
  0.433
 ],
 "sweetmagic:donut_plane": [
  13,
  0.676
 ],
 "dcs_climate:food/stew_cullenskink": [
  14,
  0.601
 ],
 "reagenica:cream_stew": [
  12,
  0.988
 ],
 "dcs_climate:food/cake_baklava": [
  17,
  0.423
 ],
 "dcs_climate:food/sundae_cocoa": [
  9,
  0.369
 ],
 "reagenica:apple_vinegar_drink": [
  6,
  0.755
 ],
 "dcs_climate:food/bread_anko_baked": [
  13,
  0.403
 ],
 "dcs_climate:food/kobachi_namerou": [
  15,
  0.588
 ],
 "dcs_climate:food/wabowl_miso_mushroom": [
  16,
  0.574
 ],
 "dcs_climate:food/wagashi_bota": [
  12,
  0.42
 ],
 "urushi:rice": [
  4,
  0.692
 ],
 "sweetmagic:pudding": [
  11,
  0.633
 ],
 "dcs_climate:food/drink_peach": [
  3,
  0.535
 ],
 "dcs_climate:food/icecream_mango": [
  14,
  0.402
 ],
 "dcs_climate:food/cup_tea_blue_jasmine": [
  7,
  0.409
 ],
 "sweetmagic:sweetpotato_seed": [
  6,
  0.403
 ],
 "dcs_climate:food/casserole_doria_baked": [
  16,
  0.612
 ],
 "sweetmagic:milk_pack": [
  3,
  0.403
 ],
 "dcs_climate:food/stew_goulash": [
  13,
  0.625
 ],
 "dcs_climate:food/udon_tsukimi": [
  17,
  0.382
 ],
 "dcs_climate:food/donut_sugar": [
  17,
  0.412
 ],
 "dcs_climate:food/cake_cream_sesami": [
  13,
  0.426
 ],
 "northstar:chocolate_ice_cream": [
  7,
  0.877
 ],
 "dcs_climate:food/salad_green": [
  8,
  0.43
 ],
 "dcs_climate:food/ramen_miso": [
  17,
  0.584
 ],
 "urushi:kitsune_udon": [
  8,
  0.967
 ],
 "sweetmagic:orange_tart": [
  13,
  0.736
 ],
 "sweetmagic:cocoa": [
  5,
  0.59
 ],
 "dcs_climate:food/large_bowl_carpaccio": [
  13,
  0.397
 ],
 "tofucraft:tofufried_pouch": [
  7,
  0.675
 ],
 "tofucraft:soystick": [
  7,
  0.587
 ],
 "dcs_climate:food/cup_tea_blue": [
  7,
  0.36
 ],
 "dcs_climate:food/pasta_roe": [
  16,
  0.622
 ],
 "dcs_climate:food/pasta_basil": [
  12,
  0.599
 ],
 "dcs_climate:food/kobachi_taro": [
  17,
  0.609
 ],
 "reagenica:pork_miso_grill": [
  15,
  0.981
 ],
 "sweetmagic:salad_potate": [
  15,
  0.412
 ],
 "tofucraft:tofuannin": [
  13,
  0.378
 ],
 "dcs_climate:food/grilled_white_fish": [
  10,
  0.435
 ],
 "dcs_climate:food/sandwich_marmalade": [
  13,
  0.403
 ],
 "tofucraft:edamame_templa": [
  12,
  0.409
 ],
 "sweetmagic:salt_popcorn": [
  11,
  0.377
 ],
 "reagenica:ikura": [
  4,
  0.854
 ],
 "dcs_climate:food/pasta_tomato": [
  13,
  0.578
 ],
 "reagenica:fried_cod": [
  9,
  0.925
 ],
 "sweetmagic:strawberry_shaved_ice": [
  12,
  0.401
 ],
 "reagenica:sushi_salmon": [
  7,
  0.957
 ],
 "fossil:cooked_egg": [
  7,
  0.929
 ],
 "urushi:tonkotsu_ramen": [
  13,
  0.962
 ],
 "reagenica:minestrone": [
  10,
  1.0
 ],
 "urushi:soy_source_ramen": [
  13,
  0.962
 ],
 "reagenica:chikuzenni": [
  12,
  1.0
 ],
 "urushi:miso_ramen": [
  13,
  0.962
 ],
 "fossil:chicken_soup_raw": [
  7,
  0.929
 ],
 "sweetmagic:chocolate_cake": [
  5,
  1.0
 ],
 "reagenica:nikujaga": [
  13,
  1.0
 ],
 "minecraft:enchanted_golden_apple": [
  5,
  0.86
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
