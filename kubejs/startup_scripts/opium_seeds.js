// Lumina Flora: drug seeds (cannabis, coca, tobacco) no longer drop from grass/ferns; buy them from the Sugarbell PC
// (kubejs/data/quanpack/recipes/reagenimart). Lumina Flora adds a pool "opium_custom_seeds" in code
// (cannabis, coca, tobacco, hops at weight 2 each vs 92 empty), so this listener runs after it at LOWEST priority,
// removes that pool and adds hops back alone at the same 2% chance.
// Note: never console.error in startup scripts - it aborts mod loading. Use console.warn.
const $OpiumMinecraftForge = Java.loadClass('net.minecraftforge.common.MinecraftForge')
const $OpiumEventPriority = Java.loadClass('net.minecraftforge.eventbus.api.EventPriority')
const $OpiumLootTableLoadEvent = Java.loadClass('net.minecraftforge.event.LootTableLoadEvent')
const $OpiumLootPool = Java.loadClass('net.minecraft.world.level.storage.loot.LootPool')
const $OpiumLootItem = Java.loadClass('net.minecraft.world.level.storage.loot.entries.LootItem')
const $OpiumEmptyLootItem = Java.loadClass('net.minecraft.world.level.storage.loot.entries.EmptyLootItem')
const $OpiumConstantValue = Java.loadClass('net.minecraft.world.level.storage.loot.providers.number.ConstantValue')
const OPIUM_GRASS_TABLES = ['minecraft:blocks/grass', 'minecraft:blocks/tall_grass', 'minecraft:blocks/fern', 'minecraft:blocks/large_fern']

try {
  $OpiumMinecraftForge.EVENT_BUS.addListener($OpiumEventPriority.LOWEST, false, $OpiumLootTableLoadEvent, event => {
    try {
      if (OPIUM_GRASS_TABLES.indexOf(String(event.getName())) < 0) return
      let opiumTable = event.getTable()
      if (opiumTable.removePool('opium_custom_seeds') == null) return
      opiumTable.addPool($OpiumLootPool.lootPool()
        .name('quanpack_hops_seeds')
        .setRolls($OpiumConstantValue.exactly(1))
        .add($OpiumLootItem.lootTableItem(Item.of('opium:hops_seeds').item).setWeight(2))
        .add($OpiumEmptyLootItem.emptyItem().setWeight(98))
        .build())
      console.info('opium_seeds.js: drug seeds removed from ' + event.getName())
    } catch (e) {
      console.warn('opium_seeds.js loot: ' + e)
    }
  })
} catch (e) {
  console.warn('opium_seeds.js listener: ' + e)
}
