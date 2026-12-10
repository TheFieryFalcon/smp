// Food difficulty: one shared tag per food ingredient, slow-made versions only.
// Generated from the food audit (quick Sweet Magic/Rats versions and furnace-cooked vanilla meat are left out).
// Each tag below is set to exactly these members. Rice tags live in rice_tags.js.
const FOOD_TAGS = {
 "forge:miso": [
  "dcs_climate:food/food_miso",
  "reagenica:miso",
  "tofucraft:miso",
  "urushi:miso"
 ],
 "forge:ingredients/miso": [
  "#forge:miso"
 ],
 "forge:soysauce": [
  "dcs_climate:food/food_soysauce",
  "tofucraft:bottle_soysause",
  "urushi:soy_source_bamboo_cup",
  "reagenica:soysauce_bowl"
 ],
 "forge:soysauce/soysauce": [
  "#forge:soysauce"
 ],
 "forge:soy_sauce": [
  "#forge:soysauce"
 ],
 "forge:ingredients/soysauce": [
  "#forge:soysauce"
 ],
 "forge:vinegar": [
  "dcs_climate:food/food_vinegar"
 ],
 "forge:ingredients/vinegar": [
  "#forge:vinegar"
 ],
 "forge:natto": [
  "tofucraft:natto"
 ],
 "forge:mayonnaise": [
  "dcs_climate:food/food_mayonnaise",
  "reagenica:mayonnaise"
 ],
 "forge:ingredients/mayonnaise": [
  "#forge:mayonnaise"
 ],
 "forge:ketchup": [
  "dcs_climate:food/food_ketchup"
 ],
 "forge:ingredients/ketchup": [
  "#forge:ketchup"
 ],
 "forge:butter": [
  "dcs_climate:food/food_butter"
 ],
 "forge:ingredients/butter": [
  "#forge:butter"
 ],
 "forge:ingredients/cheese": [
  "dcs_climate:food/food_cheese",
  "dcs_climate:food/food_fresh_cheese"
 ],
 "forge:tofu": [
  "tofucraft:tofukinu",
  "tofucraft:tofumomen",
  "dcs_climate:food/food_tofu"
 ],
 "forge:ingredients/tofu": [
  "#forge:tofu"
 ],
 "forge:milk/soy_milk": [
  "tofucraft:bucket_soymilk",
  "tofucraft:soymilk",
  "dcs_climate:food/pack_soy_milk"
 ],
 "forge:salt": [
  "dcs_climate:main/dust_salt",
  "tofucraft:salt",
  "urushi:salt",
  "reagenica:salt"
 ],
 "forge:sake": [
  "dcs_climate:food/bottle_sake",
  "urushi:sake",
  "opium:sake"
 ],
 "forge:beer": [
  "dcs_climate:food/bottle_beer",
  "opium:beer"
 ],
 "forge:wine": [
  "dcs_climate:food/bottle_wine",
  "dcs_climate:food/bottle_wine_white",
  "opium:wine"
 ],
 "forge:milk": [
  "dcs_climate:food/pack_milk"
 ],
 "forge:ingredients/cow_milk": [
  "dcs_climate:food/pack_milk"
 ],
 "forge:ingredients/milks": [
  "dcs_climate:food/pack_milk",
  "dcs_climate:food/pack_soy_milk",
  "dcs_climate:food/pack_almond_milk",
  "dcs_climate:food/pack_coconut_milk"
 ],
 "forge:ingredients/fat": [
  "dcs_climate:food/food_butter",
  "dcs_climate:food/food_margarine"
 ],
 "forge:foods/bread": [
  "dcs_climate:food/bread_corn_baked",
  "dcs_climate:food/bread_flat_baked",
  "dcs_climate:food/bread_round_baked",
  "dcs_climate:food/bread_square_baked",
  "dcs_climate:food/bread_tortilla_baked"
 ],
 "forge:flour": [
  "dcs_climate:food/food_wheat",
  "create:wheat_flour"
 ],
 "forge:ingredients/wheat": [
  "#forge:flour"
 ],
 "forge:dough": [
  "create:dough",
  "dcs_climate:food/bread_round_raw",
  "dcs_climate:food/bread_square_raw"
 ],
 "forge:cream": [
  "dcs_climate:food/pack_cream",
  "dcs_climate:food/pack_whip"
 ],
 "forge:ingredients/creams": [
  "#forge:cream"
 ],
 "forge:foods/cooked_meats": [
  "dcs_climate:food/stick_beef_cooked",
  "dcs_climate:food/stick_chicken_cooked",
  "dcs_climate:food/stick_mutton_cooked",
  "dcs_climate:food/stick_offal_cooked",
  "dcs_climate:food/stick_pork_cooked"
 ],
 "forge:foods/cooked_beef": [
  "dcs_climate:food/stick_beef_cooked"
 ],
 "forge:foods/cooked_pork": [
  "dcs_climate:food/stick_pork_cooked"
 ],
 "forge:foods/cooked_chicken": [
  "dcs_climate:food/stick_chicken_cooked"
 ],
 "forge:foods/cooked_fishes": [
  "dcs_climate:food/grilled_white_fish",
  "dcs_climate:food/stick_fish_cooked",
  "dcs_climate:food/tempura_fish"
 ]
}
const FOOD_TAG_ADDITIONS = {
 "forge:crops/leek": [
  "tofucraft:leek"
 ],
 "forge:crops/tea": [
  "urushi:tea_leaf"
 ],
 "forge:crops/soybean": [
  "dcs_climate:food/crop_peas_rare",
  "reagenica:soybeans",
  "sweetmagic:soybean_seed",
  "tofucraft:seeds_soybeans",
  "urushi:soy_crop"
 ],
 "forge:crops/soy": [
  "dcs_climate:food/crop_peas_rare",
  "reagenica:soybeans",
  "sweetmagic:soybean_seed",
  "tofucraft:seeds_soybeans",
  "urushi:soy_crop"
 ],
 "forge:crops/soy_bean": [
  "dcs_climate:food/crop_peas_rare",
  "reagenica:soybeans",
  "sweetmagic:soybean_seed",
  "tofucraft:seeds_soybeans",
  "urushi:soy_crop"
 ],
 "forge:seeds/soybean": [
  "dcs_climate:food/cropblock_peas_rare",
  "sweetmagic:soybean_seed",
  "tofucraft:seeds_soybeans",
  "urushi:soy_crop"
 ],
 "forge:seeds/soy": [
  "dcs_climate:food/cropblock_peas_rare",
  "sweetmagic:soybean_seed",
  "tofucraft:seeds_soybeans",
  "urushi:soy_crop"
 ]
}
ServerEvents.tags('item', event => {
  try {
    Object.keys(FOOD_TAGS).forEach(t => {
      event.removeAll(t)
      FOOD_TAGS[t].forEach(m => event.add(t, m))
    })
    Object.keys(FOOD_TAG_ADDITIONS).forEach(t => FOOD_TAG_ADDITIONS[t].forEach(m => event.add(t, m)))
  } catch (e) {
    console.error('food_tags.js failed: ' + e)
  }
})
