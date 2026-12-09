// Mobs that spawn in the Nether take no heat damage from Heat and Climate (cold damage still applies).
// The list lives in server_scripts/nether_mobs_list.js (global.netherHeatImmune) so it can change without a restart;
// the copy below is only used until that server script has loaded.
var NETHER_MOB_SET = {}
;[
  'minecraft:blaze', 'minecraft:ghast', 'minecraft:magma_cube', 'minecraft:piglin', 'minecraft:piglin_brute',
  'minecraft:zombified_piglin', 'minecraft:hoglin', 'minecraft:strider', 'minecraft:wither_skeleton',
  'minecraft:skeleton', 'minecraft:enderman', 'quark:wraith', 'quark:foxhound',
  'mna:demon_imp', 'mna:lantern_wraith', 'mna:hulking_zombie', 'mna:skeleton_assassin', 'mna:chatterer', 'mna:magmoo',
  'tofucraft:fukumame_thower'
].forEach(id => { NETHER_MOB_SET[id] = true })
var $EntityType = Java.loadClass('net.minecraft.world.entity.EntityType')

ForgeEvents.onEvent('defeatedcrow.hac.api.damage.ClimateDamageEvent', event => {
  // Never let an error here escape: an exception in this handler crashes the server tick.
  try {
    if (event.getClimate().getHeat().getTier() <= 0) return // cold or neutral: leave it alone
    var id = String($EntityType.getKey(event.getEntity().getType()))
    var set = global.netherHeatImmune || NETHER_MOB_SET
    if (set[id]) event.setCanceled(true)
  } catch (e) {
    console.error('nether_mobs_heat_immune: ' + e)
  }
})
