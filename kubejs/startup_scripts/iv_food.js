// Immersive Vehicles MRE as a real ration pack: made at the IV bench from a breakfast, a lunch, a dinner,
// two snacks and a drink (tags quanpack:mre/*), it holds 3 meals: 3 uses of 15 hunger / 0.625 saturation
// (strength 30 each, 90 total: slightly above the weakest valid set of components, 84, user 2026-12-11). Tag members are real dishes only (2026-12-11):
// breakfast/lunch/dinner chain cost >= 12 (strength >= 16), snacks >= 8 (14), drinks >= 10 (7.5) (flattened value curve). It takes 1 damage per use instead of being consumed.
// IV applies hunger and recipes from its pack JSON definition (not vanilla food values or datapacks),
// so the loaded definition is edited in memory once tags are loaded (server start and client join).
// Note: never console.error in startup scripts - it aborts mod loading. Use console.warn.
const MRE = 'mts:mtsofficialpack.mre'
const MRE_FOOD = [15, 0.625] // saturation 0.5 x 1.25 (pack-wide +25%, 2026-12-13)
const MRE_USES = 3
const MRE_MATERIALS = ['tags:mre/breakfast:1', 'tags:mre/lunch:1', 'tags:mre/dinner:1', 'tags:mre/snack:2', 'tags:mre/drink:1', 'tags:dyes/gray:1']

ItemEvents.modification(event => {
  try {
    event.modify(MRE, item => {
      item.maxStackSize = 1
      item.maxDamage = MRE_USES
      item.setFoodProperties(food => {
        food.hunger(MRE_FOOD[0])
        food.saturation(MRE_FOOD[1])
      })
    })
  } catch (e) {
    console.warn('iv_food.js item modification: ' + e)
  }
})

ForgeEvents.onEvent('net.minecraftforge.event.TagsUpdatedEvent', event => {
  try {
    var mreDef = Item.of(MRE).item.getWrappedItem().definition
    mreDef.food.hungerAmount = MRE_FOOD[0]
    mreDef.food.saturationAmount = MRE_FOOD[1]
    var mreMaterials = mreDef.general.materialLists.get(0)
    mreMaterials.clear()
    MRE_MATERIALS.forEach(m => mreMaterials.add(m))
    console.info('iv_food.js: MRE set to ' + mreDef.food.hungerAmount + '/' + mreDef.food.saturationAmount + ', materials ' + mreMaterials)
  } catch (e) {
    console.warn('iv_food.js definition: ' + e)
  }
})

// eating: hand back the same bag with one more damage, or nothing after the last meal
ForgeEvents.onEvent('net.minecraftforge.event.entity.living.LivingEntityUseItemEvent$Finish', event => {
  try {
    if (String(event.getItem().id) !== MRE) return
    var eaten = event.getItem()
    var bag = eaten.copy()
    bag.setCount(1)
    var used = bag.getDamageValue() + 1
    var opened = used >= MRE_USES ? Item.empty : bag
    if (used < MRE_USES) bag.setDamageValue(used)
    if (eaten.getCount() > 1) {
      // an old stacked pile (from before MREs had uses): the rest stays sealed, the opened bag goes to the inventory
      var rest = eaten.copy()
      rest.setCount(eaten.getCount() - 1)
      event.setResultStack(rest)
      var entity = event.getEntity()
      if (!opened.isEmpty() && !entity.level().isClientSide() && entity.isPlayer()) entity.give(opened)
    } else {
      event.setResultStack(opened)
    }
  } catch (e) {
    console.warn('iv_food.js eat: ' + e)
  }
})
