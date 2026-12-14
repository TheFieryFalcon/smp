// priority: -100
// (runs after food_tags.js so hidden copies stay out of every tag)
// Food unification (generated 2026-12-11 from the live recipe/tag dump).
// - Same raw crop from several mods (onion, tomato, corn, lemon...) works everywhere: every recipe tag holding one of them holds all
//   (seed tags excepted), and recipes that named one mod's crop take quanpack:crops/<crop> (kubejs/data overrides).
// - In-world fermented/grown copies count as slow-made: Opium/Urushi sake, Opium wine, TofuCraft sprouts and barrel soy sauce.
// - Hidden copies and losing duplicate dishes are taken out of every tag.
// - One item per ingredient: other mods' soy sauce, miso, salt, sake, wine, oil, vinegar, flour, milk, dough... fold into the
//   Heat and Climate item. The keeper joins every tag the copies were in; copies convert 1:1 by hand.
const FOOD_UNIFY_ADD = {
 "forge:berries": [
  "dcs_climate:food/crop_erica_rare",
  "sweetmagic:blueberry_seed"
 ],
 "forge:crops": [
  "dcs_climate:food/crop_amaryllis_epic",
  "dcs_climate:food/crop_amaryllis_wild",
  "dcs_climate:food/crop_capsicum_wild",
  "sweetmagic:green_onion",
  "sweetmagic:snowdrop",
  "tofucraft:chili",
  "urushi:green_onion_crop",
  "urushi:lycoris"
 ],
 "forge:crops/chili": [
  "dcs_climate:food/crop_capsicum_wild",
  "tofucraft:chili"
 ],
 "forge:crops/edible_raw_vegetables": [
  "dcs_climate:food/food_sprout",
  "tofucraft:sprouts"
 ],
 "forge:crops/flowers": [
  "dcs_climate:food/crop_amaryllis_epic",
  "dcs_climate:food/crop_amaryllis_wild",
  "sweetmagic:snowdrop",
  "urushi:lycoris"
 ],
 "forge:crops/green_onion": [
  "sweetmagic:green_onion",
  "urushi:green_onion_crop"
 ],
 "forge:crops/greenonion": [
  "sweetmagic:green_onion",
  "urushi:green_onion_crop"
 ],
 "forge:crops/lycoris": [
  "dcs_climate:food/crop_amaryllis_epic",
  "urushi:lycoris"
 ],
 "forge:crops/snowdrop": [
  "dcs_climate:food/crop_amaryllis_wild",
  "sweetmagic:snowdrop"
 ],
 "forge:crops/spices": [
  "dcs_climate:food/crop_capsicum_wild",
  "tofucraft:chili"
 ],
 "forge:crops/sweet_potato": [
  "dcs_climate:food/crop_morningglory_rare",
  "sweetmagic:sweetpotato_seed"
 ],
 "forge:crops/sweetpotato": [
  "dcs_climate:food/crop_morningglory_rare",
  "sweetmagic:sweetpotato_seed"
 ],
 "forge:crops/tubers": [
  "dcs_climate:food/crop_morningglory_rare",
  "sweetmagic:sweetpotato_seed"
 ],
 "forge:crops/vegetables": [
  "dcs_climate:food/crop_morningglory_rare",
  "dcs_climate:food/food_sprout",
  "sweetmagic:sweetpotato_seed",
  "tofucraft:sprouts"
 ],
 "forge:custard": [
  "dcs_climate:food/food_custard",
  "sweetmagic:custard"
 ],
 "forge:dough": [
  "dcs_climate:food/bread_round_raw",
  "create:dough"
 ],
 "forge:dyes": [
  "dcs_climate:food/crop_amaryllis_wild",
  "dcs_climate:food/crop_cherry_rare",
  "dcs_climate:food/crop_citrus_rare",
  "dcs_climate:food/crop_erica_rare",
  "sweetmagic:blueberry_seed",
  "sweetmagic:lemon",
  "sweetmagic:peach",
  "sweetmagic:snowdrop"
 ],
 "forge:dyes/gray": [
  "dcs_climate:food/crop_amaryllis_wild",
  "sweetmagic:snowdrop"
 ],
 "forge:dyes/pink": [
  "dcs_climate:food/crop_cherry_rare",
  "sweetmagic:peach"
 ],
 "forge:dyes/purple": [
  "dcs_climate:food/crop_erica_rare",
  "sweetmagic:blueberry_seed"
 ],
 "forge:dyes/yellow": [
  "dcs_climate:food/crop_citrus_rare",
  "sweetmagic:lemon"
 ],
 "forge:foods/dough": [
  "create:dough",
  "dcs_climate:food/bread_round_raw"
 ],
 "forge:foods/liquor": [
  "dcs_climate:food/bottle_sake",
  "dcs_climate:food/bottle_wine",
  "opium:sake",
  "opium:wine",
  "urushi:sake"
 ],
 "forge:fruit": [
  "dcs_climate:food/crop_erica_rare",
  "sweetmagic:blueberry_seed"
 ],
 "forge:gelatin": [
  "sweetmagic:gelatin"
 ],
 "forge:ingredients/custard": [
  "dcs_climate:food/food_custard",
  "sweetmagic:custard"
 ],
 "forge:ingredients/fried_tofu": [
  "dcs_climate:food/food_oage"
 ],
 "forge:ingredients/soysauce": [
  "dcs_climate:food/food_soysauce",
  "reagenica:soy_sauce",
  "tofucraft:bottle_soysause"
 ],
 "forge:ingredients/sprout": [
  "dcs_climate:food/food_sprout",
  "tofucraft:sprouts"
 ],
 "forge:ingredients/starch": [
  "dcs_climate:food/food_starch"
 ],
 "forge:sake": [
  "dcs_climate:food/bottle_sake",
  "opium:sake",
  "urushi:sake"
 ],
 "forge:soy_sauce": [
  "dcs_climate:food/food_soysauce",
  "reagenica:soy_sauce",
  "tofucraft:bottle_soysause"
 ],
 "forge:soysauce": [
  "dcs_climate:food/food_soysauce",
  "reagenica:soy_sauce",
  "tofucraft:bottle_soysause"
 ],
 "forge:tofu": [
  "dcs_climate:food/food_tofu"
 ],
 "forge:vegetables": [
  "dcs_climate:food/crop_morningglory_rare",
  "sweetmagic:green_onion",
  "sweetmagic:sweetpotato_seed",
  "urushi:green_onion_crop"
 ],
 "forge:veggie": [
  "dcs_climate:food/crop_morningglory_rare",
  "sweetmagic:green_onion",
  "sweetmagic:sweetpotato_seed",
  "urushi:green_onion_crop"
 ],
 "forge:wine": [
  "dcs_climate:food/bottle_wine",
  "opium:wine"
 ],
 "minecraft:fishes": [
  "sweetmagic:shrimp",
  "urushi:shrimp"
 ],
 "minecraft:small_flowers": [
  "dcs_climate:food/crop_amaryllis_epic",
  "dcs_climate:food/crop_amaryllis_wild",
  "sweetmagic:snowdrop",
  "urushi:lycoris"
 ],
 "quanpack:crops/blueberry": [
  "dcs_climate:food/crop_erica_rare",
  "sweetmagic:blueberry_seed"
 ],
 "quanpack:crops/cabbage": [
  "dcs_climate:food/crop_brassica_rare",
  "sweetmagic:cabbage"
 ],
 "quanpack:crops/chili": [
  "dcs_climate:food/crop_capsicum_wild",
  "tofucraft:chili"
 ],
 "quanpack:crops/coconut": [
  "dcs_climate:food/crop_palm_wild",
  "sweetmagic:coconut"
 ],
 "quanpack:crops/corn": [
  "dcs_climate:food/crop_reed_rare",
  "reagenica:corn",
  "sweetmagic:corn"
 ],
 "quanpack:crops/green_onion": [
  "sweetmagic:green_onion",
  "urushi:green_onion_crop"
 ],
 "quanpack:crops/leek": [
  "dcs_climate:food/crop_allium_epic",
  "tofucraft:leek"
 ],
 "quanpack:crops/lemon": [
  "dcs_climate:food/crop_citrus_rare",
  "sweetmagic:lemon"
 ],
 "quanpack:crops/lettuce": [
  "dcs_climate:food/crop_aster_common",
  "sweetmagic:lettuce"
 ],
 "quanpack:crops/lycori": [
  "dcs_climate:food/crop_amaryllis_epic",
  "urushi:lycoris"
 ],
 "quanpack:crops/olive": [
  "dcs_climate:food/crop_olive_common",
  "sweetmagic:olive_seed"
 ],
 "quanpack:crops/onion": [
  "dcs_climate:food/crop_allium_common",
  "reagenica:onion",
  "sweetmagic:onion_seed"
 ],
 "quanpack:crops/peach": [
  "dcs_climate:food/crop_cherry_rare",
  "sweetmagic:peach"
 ],
 "quanpack:crops/shrimp": [
  "sweetmagic:shrimp",
  "urushi:shrimp"
 ],
 "quanpack:crops/snowdrop": [
  "dcs_climate:food/crop_amaryllis_wild",
  "sweetmagic:snowdrop"
 ],
 "quanpack:crops/soybean": [
  "reagenica:soybeans",
  "sweetmagic:soybean_seed"
 ],
 "quanpack:crops/spinach": [
  "dcs_climate:food/crop_amaranth_rare",
  "sweetmagic:spinach"
 ],
 "quanpack:crops/sweet_potato": [
  "dcs_climate:food/crop_morningglory_rare",
  "sweetmagic:sweetpotato_seed"
 ],
 "quanpack:crops/tea_leaf": [
  "dcs_climate:food/crop_camellia_rare",
  "urushi:tea_leaf"
 ],
 "quanpack:crops/tomato": [
  "dcs_climate:food/crop_solanum_rare",
  "reagenica:tomato",
  "sweetmagic:tomato_seed"
 ],
 "sweetmagic:trade/seasoning": [
  "dcs_climate:food/food_custard",
  "dcs_climate:food/food_soysauce",
  "dcs_climate:food/pack_plant_oil",
  "reagenica:cooking_oil",
  "reagenica:soy_sauce",
  "sweetmagic:custard",
  "tofucraft:bottle_soysause"
 ],
 "urushi:oil_extractor_insertable": [
  "dcs_climate:food/crop_amaryllis_epic",
  "dcs_climate:food/crop_amaryllis_wild",
  "dcs_climate:food/crop_capsicum_wild",
  "sweetmagic:green_onion",
  "sweetmagic:snowdrop",
  "tofucraft:chili",
  "urushi:green_onion_crop",
  "urushi:lycoris"
 ],
 "forge:oil": [
  "reagenica:cooking_oil"
 ],
 "forge:olive_oil": [
  "dcs_climate:food/pack_plant_oil",
  "reagenica:cooking_oil"
 ],
 "reagenica:vinegars": [
  "dcs_climate:food/food_vinegar"
 ],
 "forge:flour/wheat": [
  "dcs_climate:food/food_wheat"
 ]
}
const FOOD_UNIFY_HIDDEN = [
 "create:dough",
 "create:wheat_flour",
 "dcs_climate:food/large_bowl_caprese",
 "horsepowered:dough",
 "horsepowered:flour",
 "northstar:vanilla_ice_cream",
 "northstar:vanilla_ice_cream_bucket",
 "opium:sake",
 "opium:wine",
 "reagenica:chikuzenni",
 "reagenica:cooking_sake",
 "reagenica:dough",
 "reagenica:fruit_vinegar",
 "reagenica:koji",
 "reagenica:mayonnaise",
 "reagenica:milk",
 "reagenica:minestrone",
 "reagenica:miso",
 "reagenica:nikujaga",
 "reagenica:noodle",
 "reagenica:rice_vinegar",
 "reagenica:salt",
 "reagenica:soy_sauce",
 "reagenica:soysauce_bowl",
 "reagenica:wine",
 "sweetmagic:canola_oil",
 "sweetmagic:custard",
 "sweetmagic:flour",
 "sweetmagic:gratin",
 "sweetmagic:mayonnaise",
 "sweetmagic:miso",
 "sweetmagic:olive_oil",
 "sweetmagic:oyakodon",
 "sweetmagic:sake",
 "sweetmagic:salt",
 "sweetmagic:soy_milk",
 "sweetmagic:soy_sauce",
 "sweetmagic:vinegar",
 "tofucraft:bottle_soyoil",
 "tofucraft:bottle_soysause",
 "tofucraft:gelatin",
 "tofucraft:miso",
 "tofucraft:nikujaga",
 "tofucraft:pudding",
 "tofucraft:salt",
 "tofucraft:soymilk",
 "tofucraft:sprouts",
 "tofucraft:starch",
 "tofucraft:sukiyaki",
 "tofucraft:tofufried",
 "tofucraft:yudofu",
 "urushi:milk_bamboo_cup",
 "urushi:miso",
 "urushi:sake",
 "urushi:salt",
 "urushi:soy_source_bamboo_cup",
 "urushi:tofu",
 "urushi:vegetable_oil"
]
ServerEvents.tags('item', event => {
  try {
    Object.keys(FOOD_UNIFY_ADD).forEach(t => FOOD_UNIFY_ADD[t].forEach(m => event.add(t, m)))
    FOOD_UNIFY_HIDDEN.forEach(id => event.removeAllTagsFrom(id))
    // Fossils dinosaur eggs are not cooking eggs (and Sweet Magic's Egg Bag draws from forge:eggs); Fossils' own
    // egg cooking uses fossil:cookable_eggs, which keeps them.
    event.remove('forge:eggs', '#fossil:dino_eggs')   // Fossils adds them as a nested tag, so remove the tag reference
    event.remove('forge:eggs', /^fossil:egg_item_/)
    // HaC's Plant Oil Pack is industrial oil (cotton, sunflower, kukui, cinnamon; soap); food uses Reagenica Cooking Oil
    event.remove('forge:oil', 'dcs_climate:food/pack_plant_oil')
  } catch (e) {
    console.warn('food_unify.js failed: ' + e)
  }
})

// Edible frying oil for HaC fryer recipes (input fluid forge:cooking_oil)
ServerEvents.tags('fluid', event => {
  try {
    event.add('forge:cooking_oil', 'reagenica:cooking_oil')
  } catch (e) {
    console.warn('food_unify.js fluid tags failed: ' + e)
  }
})
