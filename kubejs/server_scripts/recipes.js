ServerEvents.recipes(event => {
  event.remove({ output: 'create:filter' })
  event.remove({ output: 'create:attribute_filter' })
  event.remove({ output: 'create:smart_chute' })
  event.remove({ output: 'create:brass_funnel' })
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
})