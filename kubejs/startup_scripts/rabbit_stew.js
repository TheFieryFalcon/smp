// Rabbit stew: stacks to 64 and leaves no bowl.
// Vanilla bowl foods replace the whole held stack with a bowl when one is eaten,
// so the finish event hands back the remaining stack instead (otherwise a stack would be lost).
// Note: never console.error in startup scripts - it aborts mod loading. Use console.warn.
ItemEvents.modification(event => {
  try {
    event.modify('minecraft:rabbit_stew', item => {
      item.maxStackSize = 64
    })
  } catch (e) {
    console.warn('rabbit_stew.js stack size: ' + e)
  }
})

ForgeEvents.onEvent('net.minecraftforge.event.entity.living.LivingEntityUseItemEvent$Finish', event => {
  try {
    if (String(event.getItem().id) !== 'minecraft:rabbit_stew') return
    // the held stack was already shrunk by one when the stew was eaten
    event.setResultStack(event.getEntity().getUseItem())
  } catch (e) {
    console.warn('rabbit_stew.js eat: ' + e)
  }
})
