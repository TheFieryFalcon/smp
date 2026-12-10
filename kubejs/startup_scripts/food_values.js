// Food difficulty: food values [hunger, saturation modifier].
// Vanilla: strength (hunger x (1 + 2 x saturation)) scaled linearly from 4..20.8 down to 4..14 (steak = 14, cap 15);
//   foods at strength 4 or less and the enchanted golden apple are untouched.
// Fossils cooked meats: strength grows with the creature's adult health (13 smallest .. 39 giants), saturation 0.8.
// Effects (e.g. golden apple) are kept: the builder starts from the item's existing food properties.
const FOOD_VALUES = {
 "minecraft:rabbit_stew": [
  7,
  0.55
 ],
 "minecraft:cooked_beef": [
  5,
  0.9
 ],
 "minecraft:cooked_porkchop": [
  5,
  0.9
 ],
 "minecraft:golden_carrot": [
  4,
  1.22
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
  1.12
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
