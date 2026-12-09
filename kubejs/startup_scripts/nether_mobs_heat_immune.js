// Mobs that spawn in the Nether take no heat damage from Heat and Climate (cold damage still applies).
// List: vanilla Nether biome and structure spawns, plus modded mobs whose spawns target Nether biomes or Nether structures.
var NETHER_MOBS = [
  'minecraft:blaze', 'minecraft:ghast', 'minecraft:magma_cube', 'minecraft:piglin', 'minecraft:piglin_brute',
  'minecraft:zombified_piglin', 'minecraft:hoglin', 'minecraft:strider', 'minecraft:wither_skeleton',
  'minecraft:skeleton', 'minecraft:enderman',
  'mna:demon_imp', 'mna:lantern_wraith', 'mna:hulking_zombie', 'mna:skeleton_assassin', 'mna:chatterer', 'mna:magmoo',
  'tofucraft:fukumame_thower'
]
var NETHER_MOB_SET = {}
NETHER_MOBS.forEach(id => { NETHER_MOB_SET[id] = true })
var $EntityType = Java.loadClass('net.minecraft.world.entity.EntityType')

ForgeEvents.onEvent('defeatedcrow.hac.api.damage.ClimateDamageEvent', event => {
  // Never let an error here escape: an exception in this handler crashes the server tick.
  try {
    if (event.getClimate().getHeat().getTier() <= 0) return // cold or neutral: leave it alone
    var id = String($EntityType.getKey(event.getEntity().getType()))
    if (NETHER_MOB_SET[id]) event.setCanceled(true)
  } catch (e) {
    console.error('nether_mobs_heat_immune: ' + e)
  }
})
