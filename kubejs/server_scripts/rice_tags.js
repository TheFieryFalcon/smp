// Heat and Climate rice dishes accept Urushi's cooked rice.
// forge:foods/boiled_rice: cooked-rice dishes (chazuke, curry rice, mochi...).
// forge:ingredients/rices: pot dishes and other rice recipes (pilaf, paella, porridge, rice noodles...).
ServerEvents.tags('item', event => {
  event.add('forge:foods/boiled_rice', 'urushi:rice')
  event.add('forge:ingredients/rices', 'urushi:rice')
})
