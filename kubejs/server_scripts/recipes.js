ServerEvents.recipes(event => {
  event.remove({ output: 'create:filter' })
  event.remove({ output: 'create:attribute_filter' })
  event.remove({ output: 'create:smart_chute' })
  event.remove({ output: 'create:brass_funnel' })
  // Smart chutes are uncraftable, so the hypertube entrance takes a Create Connected brass chute instead
  event.replaceInput({ id: 'create_hypertube:hypertube_entrance' }, 'create:smart_chute', 'create_connected:brass_chute')
  event.remove({ output: 'explorerscompass:explorerscompass' })
  // Urushi Vegetable Oil is hidden: its extractor, the oil-fuelled Urushi fryer and the oil candle recipe go.
  // The three fryer dishes deep-fry in the HaC fryer instead (kubejs/data/urushi/recipes/*_from_frying.json).
  event.remove({ id: 'urushi:oil_extracting' })
  event.remove({ id: 'urushi:oil_extractor' })
  event.remove({ id: 'urushi:fryer' })
  event.remove({ id: 'urushi:candle' })
  event.shaped(
  Item.of('explorerscompass:explorerscompass', 1), // arg 1: output
  [
    'ABA',
    'BCB', // arg 2: the shape (array of strings)
    'ABA'
  ],
  {
    A: 'mna:greater_mote_earth',
    B: Item.of('biomancy:essence', '{colors:[I;15250701,16422063],essence_data:{entity_type:"sweetmagic:arlaune",name:"entity.sweetmagic.arlaune"}}').weakNBT(),
    C: 'minecraft:recovery_compass'
  }
)
  // Cooking Oil from the Roll Crusher comes out as fluid: a bucket splits back into 4 items (reverse of quanpack:cooking_oil_bucket)
  event.shapeless('4x reagenica:cooking_oil', ['reagenica:cooking_oil_bucket'])
    .replaceIngredient('reagenica:cooking_oil_bucket', 'minecraft:bucket')
    .id('quanpack:cooking_oil_from_bucket')

  // Reagenica yeast loop: ethylene needs ethanol -> bioethanol -> yeast, but yeast needs an incubator (PVC)
  // and medium plates (polyethylene dishes), both made from ethylene; crude oil is Venus-only.
  // Glass petri dishes and a metal-and-glass incubator break the loop; the plastic versions are removed.
  event.remove({ id: 'reagenica:crafting/plastic_dish' })
  event.remove({ id: 'reagenica:crafting/incubator' })
  event.shaped(Item.of('reagenica:plastic_dish', 16), [
    'G G',
    'GGG'
  ], {
    G: '#forge:glass'
  }).id('quanpack:glass_petri_dish')
  // Bioethanol -> ethanol moved off the PVC fractional distiller (the distiller stays PVC-gated) onto a
  // heated Create mixer (pot still), same yield, so ethanol -> ethylene -> PVC is reachable without plastic.
  event.remove({ id: 'reagenica:distilling/bioethanol' })
  event.custom({
    type: 'create:mixing',
    ingredients: [{ fluid: 'reagenica:bioethanol', amount: 100 }],
    results: [
      { fluid: 'reagenica:ethanol', amount: 25 },
      { fluid: 'reagenica:distilled_water', amount: 75 }
    ],
    heatRequirement: 'heated'
  }).id('quanpack:ethanol_pot_still')
  event.shaped('reagenica:incubator', [
    'ICI',
    'GGG',
    'ICI'
  ], {
    I: '#forge:plates/iron',
    G: '#forge:glass',
    C: 'minecraft:chest'
  }).id('quanpack:incubator_iron_glass')

  // Jerrycans need Reagenica Nylon: crude oil -> naphtha -> benzene -> cyclohexane -> adipic acid -> nylon.
  // (Not polyethylene: ethylene can also be made from bio-ethanol. Benzene has no non-oil source.)
  event.remove({ id: 'mts:jerrycan' })
  event.shaped('mts:mts.jerrycan', [
    ' PP',
    'IBI',
    'PPP'
  ], {
    P: 'reagenica:nylon_pellet',
    I: '#forge:ingots/iron',
    B: 'minecraft:bucket'
  }).id('quanpack:jerrycan')
})
