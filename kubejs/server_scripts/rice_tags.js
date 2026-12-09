// Heat and Climate rice dishes take Urushi's cooked rice only; HaC's own rice no longer works in them.
// forge:foods/boiled_rice: cooked-rice dishes (chazuke, curry rice, mochi...) and koji (see kubejs/data).
// forge:ingredients/rices: pot dishes and other rice recipes (pilaf, paella, porridge, rice noodles, sake, vinegar...).
// forge:ingredients/aroma_rice: biryani.
// No other mod in the pack uses these tags.
ServerEvents.tags('item', event => {
  ;['forge:foods/boiled_rice', 'forge:ingredients/rices', 'forge:ingredients/aroma_rice'].forEach(t => {
    event.removeAll(t)
    event.add(t, 'urushi:rice')
  })
})
