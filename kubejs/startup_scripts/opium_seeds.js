// Lumina Flora: its seeds (cannabis, coca, tobacco, hops) no longer drop from grass/ferns; buy them from the
// Sugarbell PC (kubejs/data/quanpack/recipes/reagenimart). Lumina Flora adds the pool "opium_custom_seeds" in code,
// so this listener runs after it at LOWEST priority and removes that pool.
// Wild cannabis/coca bushes are off in new chunks (kubejs/data/opium/forge/biome_modifier overrides).
// Note: never console.error in startup scripts - it aborts mod loading. Use console.warn.
const $OpiumMinecraftForge = Java.loadClass('net.minecraftforge.common.MinecraftForge')
const $OpiumEventPriority = Java.loadClass('net.minecraftforge.eventbus.api.EventPriority')
const $OpiumLootTableLoadEvent = Java.loadClass('net.minecraftforge.event.LootTableLoadEvent')
const OPIUM_GRASS_TABLES = ['minecraft:blocks/grass', 'minecraft:blocks/tall_grass', 'minecraft:blocks/fern', 'minecraft:blocks/large_fern']

try {
  $OpiumMinecraftForge.EVENT_BUS.addListener($OpiumEventPriority.LOWEST, false, $OpiumLootTableLoadEvent, event => {
    try {
      if (OPIUM_GRASS_TABLES.indexOf(String(event.getName())) < 0) return
      var opiumTable = event.getTable()
      if (opiumTable.removePool('opium_custom_seeds') == null) return
      console.info('opium_seeds.js: Lumina Flora seeds removed from ' + event.getName())
    } catch (e) {
      console.warn('opium_seeds.js loot: ' + e)
    }
  })
} catch (e) {
  console.warn('opium_seeds.js listener: ' + e)
}
