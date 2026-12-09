// Mobs that spawn in the Nether, made immune to Heat and Climate heat damage by
// startup_scripts/nether_mobs_heat_immune.js. Edit here and run /kubejs reload server_scripts: no restart needed.
// Sources: vanilla Nether biome and structure spawns, modded Nether spawn rules, and mobs found living in the Nether.
global.netherHeatImmune = {}
;[
  'minecraft:blaze', 'minecraft:ghast', 'minecraft:magma_cube', 'minecraft:piglin', 'minecraft:piglin_brute',
  'minecraft:zombified_piglin', 'minecraft:hoglin', 'minecraft:strider', 'minecraft:wither_skeleton',
  'minecraft:skeleton', 'minecraft:enderman',
  'quark:wraith', 'quark:foxhound',
  'mna:demon_imp', 'mna:lantern_wraith', 'mna:hulking_zombie', 'mna:skeleton_assassin', 'mna:chatterer', 'mna:magmoo',
  'tofucraft:fukumame_thower'
].forEach(id => { global.netherHeatImmune[id] = true })
