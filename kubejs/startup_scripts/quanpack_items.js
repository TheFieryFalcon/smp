// Intermediate food items (don toppings simmered in the HaC cooking pot, then crafted onto Urushi rice).
// Textures: Sweet Magic's don art (topping in a bowl, no rice visible).
// Note: never console.error in startup scripts - it aborts mod loading. Use console.warn.
StartupEvents.registry('item', event => {
  try {
    event.create('quanpack:gyudon_topping')
      .displayName('Simmered Gyudon Beef')
      .texture('sweetmagic:item/gyuudon')
    event.create('quanpack:butadon_topping')
      .displayName('Glazed Butadon Pork')
      .texture('sweetmagic:item/butadon')
    event.create('quanpack:oyako_topping')
      .displayName('Simmered Oyako Chicken and Egg')
      .texture('sweetmagic:item/oyakodon')
  } catch (e) {
    console.warn('quanpack_items.js: ' + e)
  }
})
