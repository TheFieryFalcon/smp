// Food difficulty: food values [hunger, saturation modifier].
// Vanilla: strength (hunger x (1 + 2 x saturation)) scaled linearly from 4..20.8 down to 4..14 (steak = 14, cap 15);
//   foods at strength 4 or less and the enchanted golden apple are untouched.
// Fossils cooked meats: strength grows with the creature's adult health (13 smallest .. 39 giants), saturation 0.8.
// Saturation modifier is never above 1.0 for any food (2026-12-11): foods that had more get extra hunger instead, same strength.
// Uncooked intermediates (Reagenica batter-coated items waiting for the fryer) are weak: [2, 0.2], below raw meat.
// Effects (e.g. golden apple) are kept: the builder starts from the item's existing food properties.
// Mod dishes (generated 2026-12-11): strength = 14 + 11 x ln(chain cost / 8), drinks half, min 2. Chain cost = station step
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
  2,
  0.523
 ],
 "dcs_climate:food/pancake": [
  12,
  0.421
 ],
 "dcs_climate:food/cup_tea_blue_milk": [
  4,
  0.456
 ],
 "sweetmagic:potatobutter": [
  8,
  0.452
 ],
 "dcs_climate:food/crepe_caramel": [
  14,
  0.394
 ],
 "dcs_climate:food/drink_plum": [
  2,
  0.244
 ],
 "dcs_climate:food/cup_cappuccino_nuts": [
  1,
  0.727
 ],
 "reagenica:beef_stew": [
  7,
  1.0
 ],
 "tofucraft:moyashiohitashi": [
  11,
  0.596
 ],
 "sweetmagic:katsudon": [
  13,
  0.721
 ],
 "dcs_climate:food/stew_tomyumgoong": [
  12,
  0.627
 ],
 "dcs_climate:food/soba_kitsune": [
  10,
  0.439
 ],
 "dcs_climate:food/bread_nuts_baked": [
  5,
  0.457
 ],
 "sweetmagic:salad_ohitasi": [
  12,
  0.489
 ],
 "dcs_climate:food/icecream_melon": [
  9,
  0.389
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
  12,
  0.607
 ],
 "dcs_climate:food/drink_lassi_plane": [
  4,
  0.358
 ],
 "sweetmagic:baked_corn": [
  8,
  0.362
 ],
 "dcs_climate:food/stick_vegi_cooked": [
  6,
  0.403
 ],
 "sweetmagic:icing_cookies": [
  10,
  0.482
 ],
 "dcs_climate:food/deepfry_tonkatsu": [
  9,
  0.426
 ],
 "dcs_climate:food/icecream_cocoa": [
  4,
  0.5
 ],
 "tofucraft:negima": [
  10,
  0.61
 ],
 "urushi:egg_sushi": [
  3,
  0.778
 ],
 "sweetmagic:hotcake": [
  9,
  0.656
 ],
 "quark:cooked_crab_leg": [
  1,
  1.0
 ],
 "urushi:gomoku_gohan": [
  7,
  0.768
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
  8,
  1.0
 ],
 "tofucraft:soborotofusaute": [
  10,
  0.849
 ],
 "reagenica:corn_soup": [
  7,
  0.959
 ],
 "dcs_climate:food/ramen_tantan": [
  9,
  0.613
 ],
 "dcs_climate:food/taco_quesadilla": [
  9,
  0.536
 ],
 "dcs_climate:food/stew_cream_salmon": [
  9,
  0.551
 ],
 "reagenica:fugusashi": [
  1,
  1.0
 ],
 "sweetmagic:tri_color_dango": [
  4,
  0.877
 ],
 "urushi:sakura_yokan": [
  4,
  0.854
 ],
 "biomancy:nutrient_bar": [
  1,
  0.5
 ],
 "dcs_climate:food/soup_chinese_crab": [
  9,
  0.574
 ],
 "dcs_climate:food/sandwich_salad": [
  9,
  0.373
 ],
 "sweetmagic:salad_mixoil": [
  13,
  0.501
 ],
 "dcs_climate:food/bottle_sake": [
  5,
  0.375
 ],
 "tofucraft:fukumeni": [
  6,
  0.395
 ],
 "dcs_climate:food/cup_mint": [
  1,
  0.5
 ],
 "dcs_climate:food/icecream_pudding": [
  16,
  0.403
 ],
 "dcs_climate:food/drink_soda_tea": [
  5,
  0.456
 ],
 "sweetmagic:mixed_juice": [
  3,
  0.678
 ],
 "sweetmagic:fried_potato": [
  6,
  0.418
 ],
 "dcs_climate:food/wagashi_kusa": [
  7,
  0.423
 ],
 "dcs_climate:food/donut_rose": [
  13,
  0.423
 ],
 "dcs_climate:food/plate_potato_cooked": [
  5,
  0.672
 ],
 "dcs_climate:food/drink_soda_apple": [
  2,
  0.244
 ],
 "dcs_climate:food/cake_cassata": [
  8,
  0.375
 ],
 "sweetmagic:sunny_side_up": [
  6,
  0.395
 ],
 "dcs_climate:food/hotpot_tofu": [
  7,
  0.675
 ],
 "dcs_climate:food/porridge_simple": [
  3,
  0.492
 ],
 "dcs_climate:food/pasta_puttanesca": [
  10,
  0.634
 ],
 "dcs_climate:food/cup_tea_apple_milk": [
  6,
  0.34
 ],
 "sweetmagic:pizza": [
  12,
  0.654
 ],
 "dcs_climate:food/curry_vegi": [
  10,
  0.621
 ],
 "sweetmagic:yogurt": [
  4,
  0.59
 ],
 "urushi:color_dango": [
  5,
  0.753
 ],
 "dcs_climate:food/kobachi_yakko": [
  9,
  0.591
 ],
 "reagenica:simmered_mizuna_and_mushroom": [
  11,
  0.985
 ],
 "dcs_climate:food/crepe_cream": [
  10,
  0.428
 ],
 "dcs_climate:food/soup_sorrel": [
  9,
  0.613
 ],
 "sweetmagic:butadon": [
  10,
  0.833
 ],
 "urushi:mustard_leaf_and_cod_caviar_gyudon": [
  10,
  1.0
 ],
 "dcs_climate:food/drink_lassi_citrus": [
  4,
  0.349
 ],
 "urushi:tsuna_sushi": [
  3,
  0.778
 ],
 "dcs_climate:food/large_bowl_fish_carpaccio": [
  7,
  0.337
 ],
 "reagenica:meatsauce_spaghetti": [
  7,
  1.0
 ],
 "sweetmagic:ice_strawberrie": [
  11,
  0.414
 ],
 "dcs_climate:food/wabowl_miso_age": [
  11,
  0.633
 ],
 "dcs_climate:food/curry_beans": [
  10,
  0.621
 ],
 "dcs_climate:food/casserole_parmigiana_baked": [
  9,
  0.367
 ],
 "sweetmagic:cake_roll": [
  6,
  1.0
 ],
 "dcs_climate:food/kobachi_white": [
  11,
  0.603
 ],
 "sweetmagic:cookie_jam": [
  11,
  0.473
 ],
 "dcs_climate:food/pizza_sausage_baked": [
  10,
  0.54
 ],
 "dcs_climate:food/drink_soda_grape_white": [
  2,
  0.244
 ],
 "sweetmagic:pumpkin_nituke": [
  3,
  0.492
 ],
 "dcs_climate:food/soup_minestrone": [
  8,
  0.594
 ],
 "tofucraft:moyashiitame": [
  12,
  0.529
 ],
 "dcs_climate:food/plate_big_chicken_cooked": [
  7,
  0.926
 ],
 "sweetmagic:fruit_crepe": [
  13,
  0.4
 ],
 "dcs_climate:food/cake_greentea": [
  6,
  0.441
 ],
 "tofucraft:kinako_mochi": [
  4,
  0.533
 ],
 "dcs_climate:food/drink_pomelo": [
  2,
  0.244
 ],
 "dcs_climate:food/creamsoda_melon": [
  6,
  0.4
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
  0.544
 ],
 "sweetmagic:cooked_rice": [
  3,
  0.369
 ],
 "dcs_climate:food/omelet_vegi": [
  5,
  0.914
 ],
 "dcs_climate:food/cake_jelly_rose": [
  14,
  0.424
 ],
 "dcs_climate:food/drink_mandarin": [
  2,
  0.244
 ],
 "sweetmagic:peppers_with_soy_sauce_and_bonito": [
  11,
  0.581
 ],
 "dcs_climate:food/fried_egg": [
  2,
  0.303
 ],
 "sweetmagic:pretzel": [
  8,
  0.703
 ],
 "dcs_climate:food/curry_green": [
  11,
  0.597
 ],
 "tofucraft:tofu_buns_burger": [
  3,
  0.674
 ],
 "reagenica:fig_and_meat_saute": [
  8,
  1.0
 ],
 "dcs_climate:food/deepfry_croquette_corn": [
  12,
  0.395
 ],
 "dcs_climate:food/soup_cream_shrimp": [
  10,
  0.634
 ],
 "tofucraft:tofugrilled": [
  1,
  0.5
 ],
 "urushi:butadon": [
  10,
  0.929
 ],
 "tofucraft:oage": [
  1,
  1.0
 ],
 "urushi:tkg": [
  3,
  0.674
 ],
 "tofucraft:saltymelon": [
  1,
  0.5
 ],
 "dcs_climate:food/ramen_naeng_myeon": [
  13,
  0.568
 ],
 "sweetmagic:pumpkin_soup": [
  6,
  0.843
 ],
 "dcs_climate:food/dumpling_buckwheat": [
  1,
  0.5
 ],
 "dcs_climate:food/taco_avocado": [
  12,
  0.479
 ],
 "sweetmagic:sushi_egg": [
  13,
  0.538
 ],
 "dcs_climate:food/stew_tomyumgai": [
  12,
  0.627
 ],
 "dcs_climate:food/drink_tea_barley": [
  1,
  0.5
 ],
 "dcs_climate:food/drink_mango": [
  2,
  0.244
 ],
 "reagenica:dango_kinako": [
  8,
  0.962
 ],
 "dcs_climate:food/stew_erwten": [
  7,
  0.655
 ],
 "sweetmagic:icebox_cookie": [
  9,
  0.543
 ],
 "reagenica:salmon_marinade": [
  7,
  0.902
 ],
 "sweetmagic:panna_cotta": [
  9,
  0.643
 ],
 "dcs_climate:food/stew_offal": [
  7,
  0.593
 ],
 "dcs_climate:food/tart_apple_baked": [
  13,
  0.467
 ],
 "sweetmagic:french_toast": [
  15,
  0.371
 ],
 "dcs_climate:food/saute_fuyung_dan": [
  7,
  0.881
 ],
 "sweetmagic:strawberry_tart": [
  8,
  0.946
 ],
 "dcs_climate:food/muesli": [
  5,
  0.327
 ],
 "dcs_climate:food/icecream_guava": [
  9,
  0.389
 ],
 "reagenica:garden_salad": [
  1,
  1.0
 ],
 "reagenica:mayocorn_gunkan": [
  10,
  0.977
 ],
 "dcs_climate:food/pasta_krill": [
  8,
  0.545
 ],
 "dcs_climate:food/oat_milk": [
  1,
  0.5
 ],
 "dcs_climate:food/rice_omerice": [
  17,
  0.473
 ],
 "dcs_climate:food/saute_cashew_chicken": [
  10,
  0.789
 ],
 "urushi:green_onion_and_raw_egg_gyudon": [
  10,
  1.0
 ],
 "sweetmagic:applepie": [
  10,
  0.66
 ],
 "reagenica:pork_onion": [
  11,
  0.965
 ],
 "dcs_climate:food/bottle_wine": [
  2,
  0.604
 ],
 "dcs_climate:food/saute_yuxiang_qiezi": [
  12,
  0.794
 ],
 "dcs_climate:food/plate_pumpkin_cooked": [
  9,
  0.609
 ],
 "sweetmagic:coconut_juice": [
  2,
  0.76
 ],
 "dcs_climate:food/cake_berry": [
  13,
  0.368
 ],
 "dcs_climate:food/deepfry_croquette_crab": [
  12,
  0.423
 ],
 "tofucraft:inari": [
  9,
  0.768
 ],
 "reagenica:ikura_gunkan": [
  9,
  1.0
 ],
 "reagenica:popcorn": [
  1,
  0.5
 ],
 "urushi:salmon_sushi": [
  4,
  0.735
 ],
 "urushi:roasted_rice_cake": [
  2,
  0.523
 ],
 "dcs_climate:food/icecream_berry": [
  9,
  0.389
 ],
 "sweetmagic:white_chocolate": [
  4,
  0.877
 ],
 "urushi:fried_shrimp": [
  6,
  0.678
 ],
 "dcs_climate:food/sundae_peach": [
  12,
  0.374
 ],
 "dcs_climate:food/large_bowl_acqua_pazza": [
  8,
  0.695
 ],
 "dcs_climate:food/stick_chicken_cooked": [
  5,
  0.383
 ],
 "dcs_climate:food/grilled_salmon": [
  4,
  0.489
 ],
 "dcs_climate:food/icecream_nuts": [
  9,
  0.45
 ],
 "dcs_climate:food/crepe_tuna": [
  12,
  0.407
 ],
 "sweetmagic:sukiyaki": [
  14,
  0.479
 ],
 "dcs_climate:food/kobachi_tikuzen": [
  14,
  0.564
 ],
 "sweetmagic:melon_bread": [
  10,
  0.448
 ],
 "sweetmagic:mont_blanc": [
  6,
  0.795
 ],
 "dcs_climate:food/taco_fish": [
  13,
  0.538
 ],
 "dcs_climate:food/saute_mabo_tofu": [
  9,
  0.785
 ],
 "sweetmagic:macaroon": [
  7,
  0.475
 ],
 "sweetmagic:croquette": [
  7,
  0.655
 ],
 "dcs_climate:food/plate_beef_cooked": [
  3,
  1.0
 ],
 "dcs_climate:food/bread_cream_baked": [
  9,
  0.373
 ],
 "tofucraft:hiyayakko": [
  11,
  0.396
 ],
 "sweetmagic:itigo_daihuku": [
  6,
  0.418
 ],
 "rats:confit_byaldi": [
  7,
  1.0
 ],
 "dcs_climate:food/soup_leaves": [
  6,
  0.544
 ],
 "dcs_climate:food/drink_soda_melon": [
  2,
  0.244
 ],
 "dcs_climate:food/drink_vegetable": [
  2,
  0.489
 ],
 "tofucraft:nanbantofu": [
  11,
  0.565
 ],
 "dcs_climate:food/bottle_wine_white": [
  2,
  0.604
 ],
 "dcs_climate:food/deepfry_croquette_potato": [
  10,
  0.385
 ],
 "dcs_climate:food/tempura_prawn": [
  7,
  0.406
 ],
 "dcs_climate:food/cake_butter": [
  10,
  0.439
 ],
 "tofucraft:tofunian_soy_chocolate": [
  5,
  0.349
 ],
 "sweetmagic:vienna_coffee": [
  2,
  0.82
 ],
 "dcs_climate:food/casserole_shepherds_pie_baked": [
  13,
  0.384
 ],
 "dcs_climate:food/chazuke_ume": [
  12,
  0.367
 ],
 "dcs_climate:food/bread_sausage_baked": [
  5,
  0.688
 ],
 "tofucraft:smoketofu": [
  1,
  0.5
 ],
 "sweetmagic:banana_smoothy": [
  7,
  0.736
 ],
 "rats:potato_pancake": [
  1,
  0.5
 ],
 "dcs_climate:food/salad_nuts": [
  2,
  0.523
 ],
 "urushi:matcha_yokan": [
  4,
  0.911
 ],
 "create:builders_tea": [
  1,
  0.916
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
  4,
  0.671
 ],
 "dcs_climate:food/tart_berry_baked": [
  12,
  0.521
 ],
 "dcs_climate:food/casserole_gratin_onion_baked": [
  11,
  0.373
 ],
 "sweetmagic:donut_strawberrychoco": [
  11,
  0.702
 ],
 "dcs_climate:food/drink_soda_peach": [
  2,
  0.244
 ],
 "dcs_climate:food/hotpot_malatang": [
  7,
  0.548
 ],
 "dcs_climate:food/cup_mallow": [
  1,
  0.5
 ],
 "dcs_climate:food/pasta_squid": [
  8,
  0.609
 ],
 "sweetmagic:amazake": [
  3,
  0.492
 ],
 "sweetmagic:baked_green_onion": [
  2,
  0.916
 ],
 "sweetmagic:applecandy": [
  4,
  0.604
 ],
 "sweetmagic:salad_coleslaw": [
  15,
  0.373
 ],
 "dcs_climate:food/stick_offal_cooked": [
  5,
  0.383
 ],
 "sweetmagic:rum": [
  4,
  0.331
 ],
 "sweetmagic:soy_soup": [
  13,
  0.432
 ],
 "sweetmagic:sushi_salmon": [
  13,
  0.467
 ],
 "dcs_climate:food/wabowl_miso_eggplant": [
  10,
  0.649
 ],
 "dcs_climate:food/cake_jelly_grape": [
  12,
  0.437
 ],
 "urushi:kusa_dango": [
  4,
  0.854
 ],
 "sweetmagic:yule_log": [
  13,
  0.398
 ],
 "sweetmagic:red_bean_dango": [
  4,
  0.9
 ],
 "dcs_climate:food/food_umeboshi": [
  7,
  0.406
 ],
 "dcs_climate:food/cup_rosehip": [
  1,
  0.727
 ],
 "reagenica:sumeshi": [
  9,
  0.977
 ],
 "sweetmagic:milkshake": [
  4,
  0.384
 ],
 "dcs_climate:food/casserole_stuffing_baked": [
  10,
  0.4
 ],
 "dcs_climate:food/cup_tea_berry_milk": [
  6,
  0.34
 ],
 "dcs_climate:food/kobachi_namasu": [
  9,
  0.551
 ],
 "dcs_climate:food/tart_quiche_baked": [
  12,
  0.475
 ],
 "dcs_climate:food/donut_mint": [
  12,
  0.404
 ],
 "dcs_climate:food/saute_green_squid": [
  5,
  0.865
 ],
 "northstar:strawberry_ice_cream": [
  1,
  0.5
 ],
 "tofucraft:tastystew": [
  8,
  0.893
 ],
 "urushi:abura_age": [
  1,
  0.5
 ],
 "sweetmagic:pine_smoothy": [
  7,
  0.406
 ],
 "sweetmagic:omelet": [
  5,
  0.584
 ],
 "dcs_climate:food/icecream_vanilla": [
  11,
  0.402
 ],
 "dcs_climate:food/soup_leek": [
  6,
  0.544
 ],
 "dcs_climate:food/stick_beef_cooked": [
  5,
  0.383
 ],
 "tofucraft:mabodofu": [
  10,
  0.865
 ],
 "dcs_climate:food/tart_cocoa_baked": [
  6,
  0.518
 ],
 "dcs_climate:food/rice_boiled": [
  3,
  0.318
 ],
 "sweetmagic:salad_mixcorn": [
  14,
  0.417
 ],
 "dcs_climate:food/ramen_shoyu": [
  12,
  0.586
 ],
 "tofucraft:hell_mabou": [
  9,
  0.6
 ],
 "rats:herb_bundle": [
  1,
  0.5
 ],
 "dcs_climate:food/chazuke_tarako": [
  9,
  0.414
 ],
 "urushi:rice_ball": [
  1,
  0.5
 ],
 "sweetmagic:cocoa_liqueur": [
  3,
  0.649
 ],
 "sweetmagic:mille_feuille": [
  14,
  0.409
 ],
 "tofucraft:tofuhamburg": [
  1,
  0.5
 ],
 "dcs_climate:food/cup_tea_green_milk": [
  2,
  0.604
 ],
 "dcs_climate:food/stick_corn_cooked": [
  4,
  0.297
 ],
 "dcs_climate:food/stew_bakkutteh": [
  7,
  0.548
 ],
 "reagenica:tomato_soup": [
  6,
  1.0
 ],
 "dcs_climate:food/rice_pilav": [
  7,
  0.449
 ],
 "dcs_climate:food/bread_tortilla_baked": [
  8,
  0.392
 ],
 "dcs_climate:food/cup_cappuccino_cocoa": [
  1,
  0.727
 ],
 "tofucraft:ricetofu": [
  2,
  0.727
 ],
 "sweetmagic:fluit_mix": [
  6,
  0.38
 ],
 "dcs_climate:food/salad_salmon": [
  4,
  0.38
 ],
 "sweetmagic:cheese_gyudon": [
  12,
  0.658
 ],
 "dcs_climate:food/drink_soda_berry": [
  3,
  0.254
 ],
 "dcs_climate:food/deepfry_croquette_pumpkin": [
  10,
  0.414
 ],
 "sweetmagic:donut_choco": [
  11,
  0.681
 ],
 "reagenica:onigiri_salmon": [
  8,
  1.0
 ],
 "dcs_climate:food/soup_chilibeans": [
  7,
  0.75
 ],
 "urushi:cheese_gyudon_with_onsen_egg": [
  11,
  0.937
 ],
 "dcs_climate:food/drink_lemon": [
  2,
  0.244
 ],
 "sweetmagic:butter_role": [
  11,
  0.362
 ],
 "dcs_climate:food/cake_cream_mango": [
  9,
  0.42
 ],
 "reagenica:dango_sanshoku": [
  8,
  0.971
 ],
 "dcs_climate:food/wagashi_sakura": [
  8,
  0.417
 ],
 "dcs_climate:food/tart_quiche_salmon_baked": [
  12,
  0.475
 ],
 "dcs_climate:food/kobachi_flower": [
  15,
  0.573
 ],
 "dcs_climate:food/kobachi_poisson_cru": [
  5,
  0.628
 ],
 "dcs_climate:food/stew_palmnuts": [
  8,
  0.594
 ],
 "dcs_climate:food/phat_thai_chicken": [
  11,
  0.647
 ],
 "dcs_climate:food/ramen_tomyum": [
  14,
  0.572
 ],
 "sweetmagic:condensed_milk_shaved_ice": [
  4,
  0.317
 ],
 "dcs_climate:food/crepe_sugar": [
  8,
  0.433
 ],
 "dcs_climate:food/drink_soda_guava": [
  3,
  0.254
 ],
 "dcs_climate:food/stick_potato_cooked": [
  4,
  0.297
 ],
 "tofucraft:onigiri_salt": [
  2,
  0.804
 ],
 "urushi:tsuna_sashimi": [
  1,
  0.5
 ],
 "sweetmagic:coconuts_cookie": [
  10,
  0.482
 ],
 "dcs_climate:food/cup_tea_black": [
  5,
  0.4
 ],
 "reagenica:roasted_soybeans": [
  1,
  0.5
 ],
 "sweetmagic:scone": [
  9,
  0.565
 ],
 "urushi:yokan": [
  3,
  0.972
 ],
 "tofucraft:soymeatdon": [
  9,
  0.76
 ],
 "urushi:kusa_mochi": [
  4,
  0.796
 ],
 "dcs_climate:food/plate_fish_cooked": [
  5,
  0.537
 ],
 "dcs_climate:food/wagashi_daifuku": [
  8,
  0.417
 ],
 "dcs_climate:food/curry_butter_chicken": [
  12,
  0.608
 ],
 "tofucraft:kinako_bread": [
  7,
  0.623
 ],
 "sweetmagic:canele": [
  10,
  0.696
 ],
 "sweetmagic:apple_jelly": [
  5,
  0.646
 ],
 "dcs_climate:food/iwashi_mentai": [
  15,
  0.382
 ],
 "sweetmagic:eclair": [
  11,
  0.608
 ],
 "dcs_climate:food/galette_complete": [
  9,
  0.763
 ],
 "dcs_climate:food/stew_tomyumpla": [
  12,
  0.627
 ],
 "reagenica:chicken_saute": [
  12,
  0.95
 ],
 "dcs_climate:food/curry_vindaloo": [
  12,
  0.627
 ],
 "dcs_climate:food/kobachi_tuna_avocado": [
  10,
  0.626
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
  5,
  0.9
 ],
 "sweetmagic:kurikinton": [
  6,
  0.57
 ],
 "dcs_climate:food/plate_meat_cooked": [
  4,
  0.796
 ],
 "dcs_climate:food/stick_fish_cooked": [
  5,
  0.383
 ],
 "urushi:roasted_shiitake": [
  1,
  0.5
 ],
 "dcs_climate:food/pasta_cod": [
  10,
  0.567
 ],
 "urushi:rice_cake": [
  1,
  0.5
 ],
 "sweetmagic:gyuudon": [
  13,
  0.526
 ],
 "dcs_climate:food/hotpot_chicken": [
  8,
  0.654
 ],
 "dcs_climate:food/cake_lemon": [
  13,
  0.368
 ],
 "urushi:yakitori": [
  4,
  0.796
 ],
 "sweetmagic:castella": [
  11,
  0.481
 ],
 "dcs_climate:food/soup_cream_spinach": [
  10,
  0.461
 ],
 "tofucraft:okarastick": [
  4,
  0.38
 ],
 "dcs_climate:food/cup_coffee": [
  2,
  0.604
 ],
 "sweetmagic:sandwich_fruit": [
  9,
  0.814
 ],
 "sweetmagic:dumpling": [
  11,
  0.715
 ],
 "sweetmagic:devil_cake": [
  14,
  0.424
 ],
 "sweetmagic:raspberrypie": [
  9,
  0.749
 ],
 "dcs_climate:food/drink_lassi_mango": [
  4,
  0.349
 ],
 "dcs_climate:food/stew_kharcho": [
  9,
  0.602
 ],
 "dcs_climate:food/icecream_citrus": [
  9,
  0.389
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
  0.694
 ],
 "dcs_climate:food/udon_simple": [
  8,
  0.444
 ],
 "dcs_climate:food/rice_jambalaya": [
  8,
  0.493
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
  6,
  0.455
 ],
 "reagenica:seasoned_gohan": [
  10,
  1.0
 ],
 "sweetmagic:sponge_cake": [
  10,
  0.496
 ],
 "tofucraft:rice_nether_natto": [
  2,
  0.727
 ],
 "urushi:salt_ramen": [
  5,
  0.858
 ],
 "dcs_climate:food/cup_cappuccino": [
  1,
  0.5
 ],
 "urushi:gyudon": [
  10,
  1.0
 ],
 "dcs_climate:food/curry_spinach": [
  10,
  0.637
 ],
 "dcs_climate:food/saute_gan_shao_yu": [
  12,
  0.806
 ],
 "reagenica:cooked_matsutake": [
  1,
  0.5
 ],
 "reagenica:fruit_salad": [
  2,
  1.0
 ],
 "dcs_climate:food/soba_tenpura": [
  12,
  0.427
 ],
 "reagenica:sushi_fugu": [
  9,
  1.0
 ],
 "sweetmagic:riceball_salt": [
  7,
  0.552
 ],
 "dcs_climate:food/stew_cream_mushroom": [
  8,
  0.624
 ],
 "dcs_climate:food/taco_meat": [
  13,
  0.484
 ],
 "reagenica:sushi_seabream": [
  9,
  1.0
 ],
 "sweetmagic:natto_rice": [
  4,
  0.562
 ],
 "dcs_climate:food/pasta_prawn": [
  8,
  0.609
 ],
 "reagenica:onigiri_tunamayo": [
  9,
  0.997
 ],
 "dcs_climate:food/cup_tea_berry": [
  5,
  0.445
 ],
 "urushi:salmon_roe_sushi": [
  5,
  0.713
 ],
 "sweetmagic:berryorange_juice": [
  2,
  0.533
 ],
 "dcs_climate:food/kobachi_taro_squid": [
  13,
  0.566
 ],
 "urushi:karaage": [
  9,
  0.733
 ],
 "sweetmagic:gateau_chocolat": [
  5,
  0.76
 ],
 "dcs_climate:food/cup_saffron": [
  1,
  0.5
 ],
 "dcs_climate:food/rice_hainan_chicken": [
  7,
  0.548
 ],
 "sweetmagic:caramel_popcorn": [
  11,
  0.367
 ],
 "sweetmagic:kurigohan": [
  6,
  0.7
 ],
 "dcs_climate:food/donut_cinnamon": [
  12,
  0.382
 ],
 "dcs_climate:food/rice_taimeshi": [
  7,
  0.449
 ],
 "sweetmagic:salmondon": [
  13,
  0.467
 ],
 "dcs_climate:food/ramen_laksa": [
  12,
  0.593
 ],
 "dcs_climate:food/chazuke_tai": [
  10,
  0.411
 ],
 "northstar:ice_cream_cone": [
  3,
  0.492
 ],
 "dcs_climate:food/rice_fish": [
  8,
  0.362
 ],
 "tofucraft:nattohiyayakko": [
  11,
  0.432
 ],
 "dcs_climate:food/cake_cream_vanilla": [
  10,
  0.375
 ],
 "sweetmagic:choco_pie": [
  11,
  0.492
 ],
 "dcs_climate:food/plate_bone_marrow_cooked": [
  6,
  0.557
 ],
 "sweetmagic:sweet_and_sour_pork": [
  12,
  0.748
 ],
 "dcs_climate:food/dumpling_tubers": [
  1,
  0.5
 ],
 "dcs_climate:food/sweetpotato_cassava_cooked": [
  1,
  0.823
 ],
 "dcs_climate:food/curry_biriyani": [
  13,
  0.612
 ],
 "tofucraft:okara_donut": [
  4,
  0.38
 ],
 "dcs_climate:food/soup_cream_corn": [
  8,
  0.645
 ],
 "sweetmagic:japanese_fried_chicken": [
  14,
  0.417
 ],
 "urushi:inari": [
  4,
  0.604
 ],
 "dcs_climate:food/kobachi_chicken": [
  12,
  0.638
 ],
 "dcs_climate:food/soup_cream_potato": [
  9,
  0.518
 ],
 "urushi:mitarashi_dango": [
  4,
  0.911
 ],
 "sweetmagic:waffle": [
  9,
  0.607
 ],
 "sweetmagic:pork_soup": [
  11,
  0.647
 ],
 "dcs_climate:food/donut_cocoa": [
  6,
  0.374
 ],
 "tofucraft:tofusteak": [
  1,
  0.5
 ],
 "dcs_climate:food/salad_melon": [
  2,
  0.523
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
  10,
  0.392
 ],
 "dcs_climate:food/cake_tarte_tatin": [
  11,
  0.4
 ],
 "dcs_climate:food/rice_napa": [
  4,
  0.412
 ],
 "sweetmagic:seaplant_soup": [
  8,
  0.404
 ],
 "sweetmagic:saba_miso": [
  11,
  0.481
 ],
 "sweetmagic:german_tree_cake": [
  11,
  0.481
 ],
 "rats:rat_burger": [
  3,
  1.0
 ],
 "urushi:sweetfish_with_salt": [
  2,
  0.606
 ],
 "dcs_climate:food/omelet_basic": [
  4,
  0.877
 ],
 "sweetmagic:marshmallow": [
  7,
  0.543
 ],
 "dcs_climate:food/pasta_oil": [
  7,
  0.524
 ],
 "dcs_climate:food/porridge_milk": [
  2,
  0.671
 ],
 "reagenica:candied_fig": [
  8,
  0.936
 ],
 "dcs_climate:food/plate_stuffed_bellpepper_cooked": [
  9,
  0.609
 ],
 "reagenica:tarako": [
  1,
  0.5
 ],
 "dcs_climate:food/deepfry_karaage": [
  9,
  0.426
 ],
 "dcs_climate:food/casserole_janssons_frestelese_baked": [
  13,
  0.394
 ],
 "dcs_climate:food/pasta_carbonara": [
  10,
  0.601
 ],
 "sweetmagic:bagel": [
  4,
  0.9
 ],
 "dcs_climate:food/tart_peach_baked": [
  13,
  0.534
 ],
 "tofucraft:misodengaku": [
  9,
  0.602
 ],
 "dcs_climate:food/crepe_baked": [
  4,
  0.489
 ],
 "tofucraft:hell_red_soup": [
  6,
  1.0
 ],
 "tofucraft:zundamanju": [
  5,
  0.437
 ],
 "dcs_climate:food/donut_berry": [
  12,
  0.404
 ],
 "sweetmagic:cheese_cake": [
  8,
  0.959
 ],
 "sweetmagic:kiritanpo": [
  7,
  0.455
 ],
 "sweetmagic:chocolate_muffin": [
  11,
  0.441
 ],
 "dcs_climate:food/sausage_curry": [
  11,
  0.834
 ],
 "dcs_climate:food/drink_soda_plum": [
  3,
  0.254
 ],
 "dcs_climate:food/soup_gaspacho": [
  7,
  0.557
 ],
 "dcs_climate:food/rice_jollof": [
  8,
  0.493
 ],
 "urushi:so": [
  1,
  0.5
 ],
 "dcs_climate:food/wabowl_miso_carp": [
  11,
  0.609
 ],
 "reagenica:pizza_margherita": [
  5,
  1.0
 ],
 "reagenica:mentaiko": [
  11,
  0.952
 ],
 "reagenica:raisin_bread": [
  2,
  0.727
 ],
 "tofucraft:steamed_bread": [
  5,
  0.516
 ],
 "sweetmagic:salad_caesar": [
  14,
  0.615
 ],
 "dcs_climate:food/drink_soda_mango": [
  3,
  0.254
 ],
 "tofucraft:meatwrapped_yuba": [
  3,
  0.778
 ],
 "dcs_climate:food/pizza_mentai_baked": [
  12,
  0.513
 ],
 "sweetmagic:raw_egg_rice": [
  5,
  0.556
 ],
 "sweetmagic:hamburger": [
  16,
  0.643
 ],
 "dcs_climate:food/curry_rice": [
  11,
  0.581
 ],
 "dcs_climate:food/sandwich_salmon": [
  8,
  0.452
 ],
 "sweetmagic:steak_hamburg": [
  7,
  0.517
 ],
 "sweetmagic:cafe_latte": [
  3,
  0.418
 ],
 "reagenica:onigiri_miso": [
  9,
  1.0
 ],
 "tofucraft:tofusomenbowl_glass": [
  14,
  0.382
 ],
 "sweetmagic:baked_banana": [
  3,
  0.444
 ],
 "dcs_climate:food/drink_soda_grape": [
  2,
  0.244
 ],
 "dcs_climate:food/zarusoba_siso": [
  16,
  0.388
 ],
 "dcs_climate:food/tempura_umesiso": [
  12,
  0.378
 ],
 "reagenica:kakiage": [
  4,
  0.975
 ],
 "create:honeyed_apple": [
  6,
  0.834
 ],
 "sweetmagic:roll_cabbage": [
  9,
  0.709
 ],
 "tofucraft:yakionigiri_shoyu": [
  9,
  0.602
 ],
 "reagenica:maitake_salmon_gohan": [
  10,
  1.0
 ],
 "dcs_climate:food/stick_lettuce_cooked": [
  6,
  0.403
 ],
 "dcs_climate:food/large_bowl_fish": [
  7,
  0.635
 ],
 "sweetmagic:lemon_cookie": [
  10,
  0.535
 ],
 "dcs_climate:food/curry_massaman": [
  11,
  0.554
 ],
 "tofucraft:yakionigiri_miso": [
  9,
  0.602
 ],
 "dcs_climate:food/sandwich_egg": [
  6,
  0.455
 ],
 "dcs_climate:food/sandwich_fruit": [
  7,
  0.406
 ],
 "sweetmagic:blueberry_muffin": [
  10,
  0.535
 ],
 "dcs_climate:food/cup_coffee_cardamom": [
  3,
  0.403
 ],
 "dcs_climate:food/kobachi_pumpkin": [
  12,
  0.621
 ],
 "reagenica:fig_vinegar_drink": [
  4,
  0.709
 ],
 "sweetmagic:sandwich": [
  12,
  0.606
 ],
 "sweetmagic:spinach_egg": [
  10,
  0.753
 ],
 "dcs_climate:food/ramen_tantan_sesami": [
  9,
  0.613
 ],
 "dcs_climate:food/salad_tofu": [
  4,
  0.38
 ],
 "sweetmagic:baked_sweetpotato": [
  5,
  0.383
 ],
 "dcs_climate:food/tempura_vegi": [
  9,
  0.435
 ],
 "sweetmagic:lemon_shaved_ice": [
  6,
  0.403
 ],
 "dcs_climate:food/drink_guava": [
  2,
  0.244
 ],
 "tofucraft:monster_jerky": [
  3,
  0.492
 ],
 "tofucraft:nanban": [
  10,
  0.7
 ],
 "sweetmagic:fish_and_chips": [
  9,
  0.788
 ],
 "dcs_climate:food/food_tsukemono": [
  6,
  0.418
 ],
 "dcs_climate:food/rice_mushroom": [
  4,
  0.459
 ],
 "dcs_climate:food/rice_paellia": [
  8,
  0.562
 ],
 "sweetmagic:youkan": [
  4,
  0.954
 ],
 "dcs_climate:food/drink_apple": [
  1,
  0.5
 ],
 "sweetmagic:ice_choco": [
  9,
  0.808
 ],
 "dcs_climate:food/saute_baiqieji": [
  7,
  0.714
 ],
 "urushi:shrimp_sushi": [
  3,
  0.778
 ],
 "sweetmagic:sauteed_mushrooms": [
  8,
  0.6
 ],
 "sweetmagic:honey_lemon": [
  3,
  0.318
 ],
 "dcs_climate:food/cup_tea_lemon": [
  5,
  0.456
 ],
 "urushi:syari": [
  1,
  0.5
 ],
 "reagenica:berry_vinegar_drink": [
  4,
  0.709
 ],
 "dcs_climate:food/food_yogult": [
  6,
  0.455
 ],
 "dcs_climate:food/saute_koushuiji": [
  11,
  0.819
 ],
 "dcs_climate:food/donut_coconut": [
  12,
  0.404
 ],
 "dcs_climate:food/sausage_saute": [
  8,
  0.827
 ],
 "dcs_climate:food/bread_square_baked": [
  3,
  0.291
 ],
 "sweetmagic:strawberry_jelly": [
  5,
  0.646
 ],
 "dcs_climate:food/zarusoba": [
  16,
  0.377
 ],
 "dcs_climate:food/porridge_saffron": [
  9,
  0.563
 ],
 "dcs_climate:food/pizza_tomato_baked": [
  6,
  0.524
 ],
 "sweetmagic:maritozzo": [
  13,
  0.397
 ],
 "create:sweet_roll": [
  2,
  1.0
 ],
 "tofucraft:cooked_tofufish": [
  1,
  1.0
 ],
 "dcs_climate:food/soup_cream_parsnip": [
  9,
  0.518
 ],
 "sweetmagic:butter_toast": [
  8,
  0.384
 ],
 "dcs_climate:food/ramen_okinawa": [
  13,
  0.621
 ],
 "dcs_climate:food/bread_flat_baked": [
  2,
  0.606
 ],
 "dcs_climate:food/sweetpotato_cooked": [
  4,
  0.331
 ],
 "tofucraft:soy_chocolate": [
  3,
  0.492
 ],
 "dcs_climate:food/food_sauerkraut": [
  8,
  0.433
 ],
 "sweetmagic:coconut_milk_liqueur": [
  3,
  0.889
 ],
 "dcs_climate:food/stick_eggplant_cooked": [
  4,
  0.297
 ],
 "dcs_climate:food/plate_big_garlic_cooked": [
  6,
  0.88
 ],
 "tofucraft:chikuwa": [
  5,
  0.688
 ],
 "rats:string_cheese": [
  4,
  0.297
 ],
 "dcs_climate:food/kobachi_skipjack_avocado": [
  11,
  0.551
 ],
 "tofucraft:goheimochi": [
  9,
  0.656
 ],
 "dcs_climate:food/phat_thai_prawn": [
  11,
  0.647
 ],
 "dcs_climate:food/crepe_berry": [
  15,
  0.374
 ],
 "dcs_climate:food/kobachi_age": [
  13,
  0.574
 ],
 "dcs_climate:food/hotpot_crab": [
  8,
  0.594
 ],
 "sweetmagic:cream_filled_roll": [
  10,
  0.735
 ],
 "dcs_climate:food/saute_sanbeiji": [
  10,
  0.753
 ],
 "dcs_climate:food/cup_caffe_latte": [
  1,
  0.5
 ],
 "reagenica:carrot_stick_with_misomayo": [
  7,
  1.0
 ],
 "tofucraft:ricesoborotofu": [
  10,
  0.657
 ],
 "sweetmagic:cream_puff": [
  10,
  0.66
 ],
 "dcs_climate:food/cup_hibiscus": [
  1,
  0.727
 ],
 "sweetmagic:cream_brulee": [
  9,
  0.399
 ],
 "dcs_climate:food/saute_green": [
  4,
  0.796
 ],
 "rats:cooked_rat": [
  1,
  0.5
 ],
 "reagenica:beans_soup": [
  7,
  0.945
 ],
 "dcs_climate:food/wabowl_miso_tofu": [
  11,
  0.597
 ],
 "dcs_climate:food/casserole_gratin_shrimp_baked": [
  13,
  0.425
 ],
 "dcs_climate:food/sashimi_salmon": [
  2,
  0.303
 ],
 "sweetmagic:salmon_meuniere": [
  9,
  0.548
 ],
 "reagenica:fried_salmon": [
  5,
  0.986
 ],
 "dcs_climate:food/plate_stuffed_paprika_cooked": [
  9,
  0.609
 ],
 "dcs_climate:food/soup_tarator": [
  8,
  0.645
 ],
 "dcs_climate:food/food_kimchi": [
  11,
  0.383
 ],
 "tofucraft:agedashi_tofu": [
  11,
  0.564
 ],
 "dcs_climate:food/rice_ketchup": [
  13,
  0.509
 ],
 "reagenica:ginkgo_gohan": [
  8,
  1.0
 ],
 "dcs_climate:food/cup_tea_apple": [
  5,
  0.445
 ],
 "dcs_climate:food/zarusoba_tea": [
  8,
  0.4
 ],
 "sweetmagic:ogura_toast": [
  11,
  0.613
 ],
 "dcs_climate:food/rice_chaofan": [
  10,
  0.456
 ],
 "reagenica:chicken_saute_with_potato": [
  12,
  0.95
 ],
 "dcs_climate:food/soba_simple": [
  9,
  0.405
 ],
 "dcs_climate:food/salad_citrus": [
  2,
  0.523
 ],
 "dcs_climate:food/deepfry_croquette_fish": [
  11,
  0.396
 ],
 "reagenica:meat_wine": [
  4,
  0.982
 ],
 "urushi:squid_sushi": [
  4,
  0.735
 ],
 "dcs_climate:food/curry_fish": [
  11,
  0.554
 ],
 "sweetmagic:baked_eggplant": [
  5,
  0.327
 ],
 "urushi:sakura_mochi": [
  4,
  0.796
 ],
 "reagenica:corn_bread": [
  2,
  0.727
 ],
 "tofucraft:rice_nether_natto_leek": [
  3,
  0.778
 ],
 "dcs_climate:food/sandwich_reuben": [
  13,
  0.416
 ],
 "dcs_climate:food/kobachi_pork": [
  11,
  0.615
 ],
 "dcs_climate:food/udon_tenpura": [
  12,
  0.4
 ],
 "sweetmagic:tiramisu": [
  10,
  0.385
 ],
 "dcs_climate:food/casserole_moussaka_baked": [
  12,
  0.37
 ],
 "dcs_climate:food/ramen_tonkotsu": [
  9,
  0.656
 ],
 "dcs_climate:food/pizza_margherita_baked": [
  9,
  0.45
 ],
 "reagenica:roasted_ginkgo": [
  1,
  0.5
 ],
 "tofucraft:ricenattoleek": [
  3,
  0.778
 ],
 "dcs_climate:food/soup_chinese_egg": [
  7,
  0.675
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
  6,
  0.661
 ],
 "dcs_climate:food/stick_mutton_cooked": [
  5,
  0.383
 ],
 "reagenica:pizza_corn": [
  5,
  1.0
 ],
 "sweetmagic:fruit_wine": [
  1,
  0.989
 ],
 "urushi:pickled_japanese_apricot": [
  1,
  0.5
 ],
 "dcs_climate:food/pasta_beef": [
  10,
  0.59
 ],
 "dcs_climate:food/stew_consomme_vegetable": [
  8,
  0.594
 ],
 "dcs_climate:food/cup_cocoa_milk": [
  3,
  0.281
 ],
 "reagenica:cooked_onion": [
  1,
  0.5
 ],
 "dcs_climate:food/tart_quiche_cod_baked": [
  12,
  0.475
 ],
 "dcs_climate:food/soup_cream_pumpkin": [
  9,
  0.518
 ],
 "tofucraft:tttburger": [
  5,
  0.769
 ],
 "tofucraft:miso_cheese_dengaku": [
  8,
  0.845
 ],
 "tofucraft:tofuegg": [
  7,
  0.406
 ],
 "dcs_climate:food/donut_jelly": [
  13,
  0.378
 ],
 "dcs_climate:food/icecream_watermelon": [
  9,
  0.405
 ],
 "tofucraft:ricenatto": [
  2,
  0.727
 ],
 "dcs_climate:food/cup_tea_black_milk": [
  5,
  0.467
 ],
 "sweetmagic:riceball_grilled": [
  14,
  0.405
 ],
 "tofucraft:soy_karaage": [
  10,
  0.576
 ],
 "dcs_climate:food/creamsoda_mallow": [
  6,
  0.389
 ],
 "sweetmagic:softcream_strawberry": [
  9,
  0.47
 ],
 "sweetmagic:short_cake": [
  5,
  1.0
 ],
 "tofucraft:onigiri": [
  1,
  0.5
 ],
 "sweetmagic:orange_jelly": [
  5,
  0.646
 ],
 "reagenica:nori": [
  1,
  0.5
 ],
 "dcs_climate:food/cup_tea_chai": [
  5,
  0.488
 ],
 "sweetmagic:peach_compote": [
  4,
  0.562
 ],
 "sweetmagic:pork_cutlet": [
  9,
  0.405
 ],
 "reagenica:pot_au_feu": [
  7,
  1.0
 ],
 "sweetmagic:peppers_stuffed_with_meat": [
  13,
  0.597
 ],
 "sweetmagic:jam_toast": [
  12,
  0.384
 ],
 "dcs_climate:food/ramen_houtou": [
  11,
  0.641
 ],
 "dcs_climate:food/fish_meuniere": [
  9,
  0.373
 ],
 "sweetmagic:strawberry_milk": [
  2,
  0.877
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
  0.824
 ],
 "reagenica:onion_soup": [
  7,
  0.945
 ],
 "dcs_climate:food/saute_yuxiang_rousi": [
  12,
  0.818
 ],
 "urushi:cheese_gyudon": [
  10,
  1.0
 ],
 "reagenica:onigiri_soysauce": [
  9,
  1.0
 ],
 "sweetmagic:chocolate": [
  4,
  0.877
 ],
 "dcs_climate:food/kobachi_radish_squid": [
  13,
  0.566
 ],
 "dcs_climate:food/stick_pork_cooked": [
  5,
  0.383
 ],
 "tofucraft:riceburger": [
  5,
  0.829
 ],
 "dcs_climate:food/drink_soda_blue": [
  2,
  0.562
 ],
 "urushi:cooked_sweetfish_with_salt": [
  3,
  0.716
 ],
 "tofucraft:kinakomanju": [
  5,
  0.327
 ],
 "dcs_climate:food/cup_cocoa": [
  2,
  0.208
 ],
 "sweetmagic:steamed_bun": [
  6,
  0.618
 ],
 "sweetmagic:fried_rice": [
  13,
  0.596
 ],
 "dcs_climate:food/drink_milkshake": [
  5,
  0.411
 ],
 "sweetmagic:softcream_chocolate": [
  9,
  0.795
 ],
 "sweetmagic:riceball_salmon": [
  8,
  0.657
 ],
 "dcs_climate:food/salad_potato": [
  5,
  0.437
 ],
 "urushi:gravel_sushi": [
  2,
  0.916
 ],
 "dcs_climate:food/cup_coffee_milk": [
  3,
  0.476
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
  0.613
 ],
 "dcs_climate:food/wabowl_miso_pork": [
  11,
  0.644
 ],
 "dcs_climate:food/drink_soda_citrus": [
  3,
  0.254
 ],
 "dcs_climate:food/ramen_lanzhou_beef": [
  9,
  0.602
 ],
 "tofucraft:tofucookie": [
  1,
  0.5
 ],
 "dcs_climate:food/simmered_fish": [
  16,
  0.378
 ],
 "dcs_climate:food/bread_corn_baked": [
  8,
  0.456
 ],
 "dcs_climate:food/soba_tsukimi": [
  11,
  0.411
 ],
 "sweetmagic:witch_cake": [
  13,
  0.467
 ],
 "dcs_climate:food/cup_hot_milk": [
  1,
  0.5
 ],
 "dcs_climate:food/large_bowl_lamb": [
  8,
  0.765
 ],
 "dcs_climate:food/sundae_affogato": [
  10,
  0.428
 ],
 "mna:mana_coffee": [
  2,
  0.954
 ],
 "dcs_climate:food/bottle_beer": [
  4,
  0.456
 ],
 "sweetmagic:peach_jelly": [
  5,
  0.646
 ],
 "reagenica:pumpkin_tempura": [
  3,
  0.799
 ],
 "dcs_climate:food/pizza_romana_baked": [
  12,
  0.502
 ],
 "sweetmagic:japanese_mixed_rice": [
  13,
  0.63
 ],
 "dcs_climate:food/tart_pistachio_baked": [
  12,
  0.518
 ],
 "dcs_climate:food/large_bowl_beef": [
  8,
  0.765
 ],
 "rats:potato_knishes": [
  8,
  0.953
 ],
 "sweetmagic:croissant": [
  9,
  0.654
 ],
 "dcs_climate:food/crepe_cocoa": [
  7,
  0.371
 ],
 "dcs_climate:food/kobachi_bamboo": [
  12,
  0.621
 ],
 "sweetmagic:salad_caprese": [
  8,
  0.413
 ],
 "reagenica:matsutake_gohan": [
  8,
  0.977
 ],
 "dcs_climate:food/drink_grape": [
  1,
  0.5
 ],
 "urushi:baked_mochocho": [
  5,
  0.879
 ],
 "tofucraft:nethermanju": [
  1,
  0.5
 ],
 "dcs_climate:food/cup_mallow_lemon": [
  2,
  0.208
 ],
 "dcs_climate:food/cup_tea_green": [
  1,
  0.727
 ],
 "reagenica:sushi": [
  9,
  1.0
 ],
 "create:chocolate_glazed_berries": [
  4,
  0.692
 ],
 "sweetmagic:stew": [
  8,
  0.885
 ],
 "dcs_climate:food/fried_egg_bacon": [
  8,
  0.63
 ],
 "dcs_climate:food/cup_tea_green_sakura": [
  2,
  0.459
 ],
 "sweetmagic:cup_cake": [
  5,
  0.544
 ],
 "reagenica:gohan": [
  7,
  0.973
 ],
 "dcs_climate:food/cup_cappuccino_syrup": [
  4,
  0.437
 ],
 "dcs_climate:food/bread_cinnamon_baked": [
  6,
  0.38
 ],
 "urushi:ohagi": [
  3,
  0.878
 ],
 "dcs_climate:food/saute_gan_shao_xia": [
  8,
  0.8
 ],
 "tofucraft:red_soup": [
  7,
  1.0
 ],
 "dcs_climate:food/stew_lampredotto": [
  5,
  0.672
 ],
 "sweetmagic:madeleine": [
  10,
  0.629
 ],
 "tofucraft:koyadofustew": [
  13,
  0.389
 ],
 "dcs_climate:food/drink_berry": [
  2,
  0.244
 ],
 "reagenica:onigiri_mentai": [
  12,
  0.989
 ],
 "dcs_climate:food/soup_jute": [
  9,
  0.584
 ],
 "dcs_climate:food/tart_lemon_baked": [
  11,
  0.507
 ],
 "dcs_climate:food/curry_red": [
  11,
  0.597
 ],
 "tofucraft:edamame_rice": [
  2,
  0.804
 ],
 "tofucraft:steamed_bread_cocoa": [
  4,
  0.384
 ],
 "sweetmagic:boiled_edamame": [
  3,
  0.42
 ],
 "dcs_climate:food/sandwich_blt": [
  11,
  0.396
 ],
 "dcs_climate:food/rice_barley": [
  1,
  0.627
 ],
 "tofucraft:tastybeefstew": [
  8,
  0.852
 ],
 "reagenica:oyakodon": [
  11,
  1.0
 ],
 "dcs_climate:food/chazuke_sake": [
  5,
  0.439
 ],
 "dcs_climate:food/wabowl_shiruko": [
  5,
  0.584
 ],
 "dcs_climate:food/plate_legs_cooked": [
  4,
  0.533
 ],
 "tofucraft:tofuminced": [
  3,
  0.444
 ],
 "dcs_climate:food/tart_quiche_potato_baked": [
  11,
  0.515
 ],
 "reagenica:sausage": [
  9,
  1.0
 ],
 "sweetmagic:cake_chiffon": [
  6,
  0.576
 ],
 "tofucraft:tofuzunda": [
  9,
  0.435
 ],
 "dcs_climate:food/icecream_grape": [
  9,
  0.389
 ],
 "dcs_climate:food/kobachi_sweetpotato": [
  5,
  0.584
 ],
 "reagenica:raw_tonkatsu": [
  2,
  0.2
 ],
 "sweetmagic:softcream_vannila": [
  11,
  0.362
 ],
 "dcs_climate:food/tempura_ikaten": [
  7,
  0.406
 ],
 "dcs_climate:food/stew_cream_shrimp": [
  9,
  0.551
 ],
 "reagenica:chawanmushi": [
  9,
  0.928
 ],
 "dcs_climate:food/pizza_tonno_baked": [
  10,
  0.492
 ],
 "sweetmagic:talttatan": [
  9,
  0.731
 ],
 "sweetmagic:apple_muffin": [
  8,
  0.793
 ],
 "reagenica:tonkatsu": [
  5,
  0.986
 ],
 "dcs_climate:food/large_bowl_cabbage": [
  6,
  0.775
 ],
 "sweetmagic:sandwitch_egg": [
  10,
  0.75
 ],
 "sweetmagic:buridaikon": [
  12,
  0.427
 ],
 "reagenica:raw_pumpkin_tempura": [
  2,
  0.2
 ],
 "urushi:hiyayakko": [
  1,
  0.5
 ],
 "dcs_climate:food/crepe_apple": [
  14,
  0.394
 ],
 "tofucraft:apricotjerry_bread": [
  4,
  0.76
 ],
 "sweetmagic:choko_cornet": [
  16,
  0.394
 ],
 "sweetmagic:toast": [
  10,
  0.407
 ],
 "tofucraft:zunda_mochi": [
  4,
  0.671
 ],
 "dcs_climate:food/cake_chocolate": [
  13,
  0.368
 ],
 "urushi:cooked_sweetfish": [
  1,
  1.0
 ],
 "tofucraft:edamame_boild": [
  1,
  0.5
 ],
 "dcs_climate:food/porridge_squid": [
  9,
  0.551
 ],
 "sweetmagic:nikujaga": [
  14,
  0.447
 ],
 "sweetmagic:donut_plane": [
  9,
  0.66
 ],
 "dcs_climate:food/stew_cullenskink": [
  9,
  0.613
 ],
 "reagenica:cream_stew": [
  8,
  1.0
 ],
 "dcs_climate:food/cake_baklava": [
  11,
  0.435
 ],
 "dcs_climate:food/sundae_cocoa": [
  6,
  0.427
 ],
 "reagenica:apple_vinegar_drink": [
  4,
  0.709
 ],
 "dcs_climate:food/bread_anko_baked": [
  7,
  0.406
 ],
 "dcs_climate:food/kobachi_namerou": [
  10,
  0.593
 ],
 "dcs_climate:food/wabowl_miso_mushroom": [
  11,
  0.571
 ],
 "dcs_climate:food/wagashi_bota": [
  6,
  0.44
 ],
 "urushi:rice": [
  1,
  0.5
 ],
 "sweetmagic:pudding": [
  6,
  0.678
 ],
 "dcs_climate:food/drink_peach": [
  1,
  0.5
 ],
 "dcs_climate:food/icecream_mango": [
  9,
  0.389
 ],
 "dcs_climate:food/cup_tea_blue_jasmine": [
  4,
  0.417
 ],
 "sweetmagic:sweetpotato_seed": [
  1,
  0.5
 ],
 "dcs_climate:food/casserole_doria_baked": [
  11,
  0.627
 ],
 "sweetmagic:milk_pack": [
  1,
  0.5
 ],
 "dcs_climate:food/stew_goulash": [
  8,
  0.654
 ],
 "dcs_climate:food/udon_tsukimi": [
  11,
  0.373
 ],
 "dcs_climate:food/donut_sugar": [
  11,
  0.42
 ],
 "dcs_climate:food/cake_cream_sesami": [
  7,
  0.449
 ],
 "northstar:chocolate_ice_cream": [
  3,
  0.916
 ],
 "dcs_climate:food/salad_green": [
  2,
  0.523
 ],
 "dcs_climate:food/ramen_miso": [
  12,
  0.586
 ],
 "urushi:kitsune_udon": [
  4,
  1.0
 ],
 "sweetmagic:orange_tart": [
  9,
  0.733
 ],
 "sweetmagic:cocoa": [
  3,
  0.418
 ],
 "dcs_climate:food/large_bowl_carpaccio": [
  7,
  0.395
 ],
 "tofucraft:tofufried_pouch": [
  3,
  0.444
 ],
 "tofucraft:soystick": [
  2,
  0.606
 ],
 "dcs_climate:food/cup_tea_blue": [
  4,
  0.331
 ],
 "dcs_climate:food/pasta_roe": [
  11,
  0.641
 ],
 "dcs_climate:food/pasta_basil": [
  7,
  0.614
 ],
 "dcs_climate:food/kobachi_taro": [
  12,
  0.621
 ],
 "reagenica:pork_miso_grill": [
  11,
  1.0
 ],
 "sweetmagic:salad_potate": [
  9,
  0.42
 ],
 "tofucraft:tofuannin": [
  7,
  0.361
 ],
 "dcs_climate:food/grilled_white_fish": [
  4,
  0.489
 ],
 "dcs_climate:food/sandwich_marmalade": [
  7,
  0.406
 ],
 "tofucraft:edamame_templa": [
  6,
  0.418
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
  0.578
 ],
 "reagenica:fried_cod": [
  5,
  0.986
 ],
 "sweetmagic:strawberry_shaved_ice": [
  6,
  0.403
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
