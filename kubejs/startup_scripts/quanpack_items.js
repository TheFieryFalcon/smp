// Intermediate food items (don toppings simmered in the HaC cooking pot, then crafted onto Urushi rice).
// Note: never console.error in startup scripts - it aborts mod loading. Use console.warn.
StartupEvents.registry('item', event => {
  try {
    event.create('quanpack:gyudon_topping')
      .displayName('Simmered Gyudon Beef')
      .texture('minecraft:item/cooked_beef')
      .color(0, 0xC8A070)
    event.create('quanpack:butadon_topping')
      .displayName('Glazed Butadon Pork')
      .texture('minecraft:item/cooked_porkchop')
      .color(0, 0xC89060)
    event.create('quanpack:oyako_topping')
      .displayName('Simmered Oyako Chicken and Egg')
      .texture('minecraft:item/cooked_chicken')
      .color(0, 0xF0D080)
  } catch (e) {
    console.warn('quanpack_items.js: ' + e)
  }
})
