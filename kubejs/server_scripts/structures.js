// Rarer Structures: in the overworld, every structure except villages spawns RARITY times
// less often, and structures from mods listed in RARITY_BY_MOD use that mod's rarity instead.
// The Nether, the End and modded dimensions are left alone.
// KubeJS 6 (Minecraft 1.20.1, Forge or Fabric). Put this file in kubejs/server_scripts/.
//
// KubeJS can't read a mod's structure data while data packs load, so this works in two steps:
//   1. Each time a world loads, any structure set not seen before is saved, untouched,
//      to kubejs/config/structure_set_originals.json (vanilla, mods and data packs), along
//      with which structures can spawn in overworld biomes.
//   2. Each time a world loads, rarer copies of the saved sets are put in as a data pack.
// So changes apply from the second time a world is opened. Existing worlds are affected too,
// but only in chunks generated after that.
//
// Structure rarity is shared by all dimensions, so "overworld only" works per structure:
//   - sets whose structures only spawn in overworld biomes are made rarer
//   - sets that never spawn in the overworld are left alone
//   - mixed sets (vanilla ruined portals) are split: the overworld structures move to a new,
//     rarer set with the same placement; the rest keep the original set at normal rarity
// A structure whose biomes appear in the overworld AND another dimension is made rarer in both.
//
// After adding or updating mods that add structures: close the game, delete
// structure_set_originals.json, open a world once, then open it again (or create a new one).
// Changing the numbers below only needs the world reopened; the saved originals stay valid.
 
const RARITY = 10
 
// Per-mod rarity, by namespace (the part before ':' in ids). Overrides RARITY.
const RARITY_BY_MOD = {
  dungeons_arise: 50,            // When Dungeons Arise
  dungeons_arise_seven_seas: 50  // When Dungeons Arise: Seven Seas (only used if installed)
}
const CACHE_FILE = 'kubejs/config/structure_set_originals.json'
const LOG = '[rarer_structures] '
// Id suffix for the overworld half of a split set. Sets ending in this are ours, never saved.
const SPLIT_SUFFIX = '_overworld_rarer'
 
// Structure sets to leave alone, besides anything with "village" in its id or its structures' ids.
// Example: 'towns_and_towers:towns'
const KEEP_SETS = [
]
 
function isVillage(id, set) {
  if (KEEP_SETS.indexOf(id) >= 0) return true
  if (id.toLowerCase().indexOf('village') >= 0) return true
  var structures = set.structures || []
  for (var i = 0; i < structures.length; i++) {
    var s = structures[i].structure
    if (typeof s == 'string' && s.toLowerCase().indexOf('village') >= 0) return true
  }
  return false
}
 
function namespaceOf(id) {
  return id.indexOf(':') >= 0 ? id.split(':')[0] : 'minecraft'
}
 
function structureIds(set) {
  var ids = []
  var structures = set.structures || []
  for (var i = 0; i < structures.length; i++) {
    if (typeof structures[i].structure == 'string') ids.push(structures[i].structure)
  }
  return ids
}
 
// Rarity for a set: its own mod's entry in RARITY_BY_MOD, or a listed mod of any structure in it
// (highest wins), otherwise RARITY.
function rarityFor(id, set) {
  var rarity = 0
  ;[id].concat(structureIds(set)).forEach(function (x) {
    var r = RARITY_BY_MOD[namespaceOf(x)]
    if (r && r > rarity) rarity = r
  })
  return rarity || RARITY
}
 
// Returns a short note on what changed.
function makeRarer(set, rarity) {
  var p = set.placement
  if (String(p.type) == 'minecraft:concentric_rings') {
    // Strongholds: fewer of them. Positions stay precomputed, so eyes of ender keep working.
    p.count = Math.max(1, Math.round(p.count / rarity))
    return rarity + 'x rarer, count ' + p.count
  }
  // random_spread and modded placements: each spawn attempt succeeds 1/rarity as often.
  var before = p.frequency === undefined ? 1 : p.frequency
  p.frequency = before / rarity
  return rarity + 'x rarer, frequency ' + before + ' -> ' + p.frequency
}
 
// Mod ids a saved set depends on, so it can be skipped if that mod is removed later.
function modsUsedBy(id, set) {
  var mods = []
  ;[id].concat(structureIds(set)).forEach(function (x) {
    var ns = namespaceOf(x)
    if (ns != 'minecraft' && mods.indexOf(ns) < 0 && Platform.isLoaded(ns)) mods.push(ns)
  })
  return mods
}
 
function readCache() {
  try {
    var json = JsonIO.readJson(CACHE_FILE)
    var cache = json ? JSON.parse(String(JsonIO.toString(json))) : {}
    if (!cache.sets) cache.sets = {}
    if (!cache.overworld) cache.overworld = {} // structure id -> can spawn in overworld biomes
    return cache
  } catch (e) {
    console.error(LOG + 'Could not read ' + CACHE_FILE + ': ' + e)
    return null
  }
}
 
function addSet(event, id, set) {
  var ns = namespaceOf(id)
  var path = id.substring(id.indexOf(':') + 1)
  event.add(ns + ':worldgen/structure_set/' + path + '.json', JSON.stringify(set))
}
 
// Step 2: put rarer copies of the saved sets in front of every other data pack.
ServerEvents.highPriorityData(function (event) {
  var cache = readCache()
  if (!cache) return
  var ids = Object.keys(cache.sets)
  if (ids.length == 0) {
    console.warn(LOG + 'No structure sets saved yet. Normal rarity this time; reopen the world to apply.')
    return
  }
 
  var changed = {}
  var split = []
  var kept = []
  var otherDims = 0
  var missing = []
  var unknown = []
  ids.forEach(function (id) {
    var entry = cache.sets[id]
    var gone = (entry.mods || []).filter(function (m) { return !Platform.isLoaded(m) })
    if (gone.length > 0) {
      missing.push(id)
      return
    }
    if (isVillage(id, entry.set)) {
      kept.push(id)
      return
    }
 
    // Sort the set's structures into overworld and other dimensions.
    var inOverworld = []
    var elsewhere = []
    var isUnknown = false
    ;(entry.set.structures || []).forEach(function (s) {
      var known = typeof s.structure == 'string' ? cache.overworld[s.structure] : undefined
      if (known === undefined) isUnknown = true
      else if (known) inOverworld.push(s)
      else elsewhere.push(s)
    })
    if (isUnknown) {
      unknown.push(id)
      return
    }
    if (inOverworld.length == 0) {
      otherDims++
      return
    }
 
    var rarer = JSON.parse(JSON.stringify(entry.set))
    rarer.structures = inOverworld
    var rarity = rarityFor(id, rarer)
    var note = makeRarer(rarer, rarity)
 
    if (elsewhere.length == 0) {
      addSet(event, id, rarer)
      console.info(LOG + id + ': ' + note)
    } else {
      // Same placement and salt, so overworld spawns land where they always could, just rarer.
      var rest = JSON.parse(JSON.stringify(entry.set))
      rest.structures = elsewhere
      addSet(event, id, rest)
      addSet(event, id + SPLIT_SUFFIX, rarer)
      split.push(id)
      console.info(LOG + id + ': split; ' + inOverworld.length + ' overworld structures ' + note +
        ', ' + elsewhere.length + ' others unchanged')
    }
    changed[rarity] = (changed[rarity] || 0) + 1
  })
 
  var summary = Object.keys(changed).map(function (r) { return changed[r] + ' at ' + r + 'x' }).join(', ')
  console.info(LOG + 'Overworld structure sets made rarer: ' + (summary || 'none') +
    '. Split: ' + (split.join(', ') || 'none') + '. Villages kept: ' + (kept.join(', ') || 'none') +
    '. Other dimensions only, unchanged: ' + otherDims)
  if (unknown.length > 0) {
    console.warn(LOG + 'Not changed yet (biomes not checked yet, reopen the world): ' + unknown.join(', '))
  }
  if (missing.length > 0) {
    console.warn(LOG + 'Skipped sets from mods no longer installed: ' + missing.join(', '))
  }
})
 
// Step 1: save new structure sets as the game loaded them, and which structures spawn in the overworld.
ServerEvents.loaded(function (event) {
  var cache = readCache()
  if (!cache) return
 
  var Registries = Java.loadClass('net.minecraft.core.registries.Registries')
  var RegistryOps = Java.loadClass('net.minecraft.resources.RegistryOps')
  var JsonOps = Java.loadClass('com.mojang.serialization.JsonOps')
  var StructureSet = Java.loadClass('net.minecraft.world.level.levelgen.structure.StructureSet')
 
  var server = event.server
  var access = server.registryAccess()
  var ops = RegistryOps.create(JsonOps.INSTANCE, access)
 
  var added = []
  access.registryOrThrow(Registries.STRUCTURE_SET).entrySet().forEach(function (entry) {
    var id = String(entry.getKey().location())
    if (cache.sets[id]) return // already saved; the live one may be our rarer copy
    if (id.length > SPLIT_SUFFIX.length && id.lastIndexOf(SPLIT_SUFFIX) == id.length - SPLIT_SUFFIX.length) return
 
    var result = StructureSet.DIRECT_CODEC.encodeStart(ops, entry.getValue()).result()
    if (!result.isPresent()) {
      console.warn(LOG + 'Could not save ' + id + '; it keeps normal rarity')
      return
    }
    var set = JSON.parse(String(JsonIO.toString(result.get())))
    cache.sets[id] = { mods: modsUsedBy(id, set), set: set }
    added.push(id)
  })
 
  // Which structures can spawn in overworld biomes (rechecked every load; biome tags can change).
  var overworldBiomes = {}
  server.overworld().getChunkSource().getGenerator().getBiomeSource().possibleBiomes().forEach(function (biome) {
    var key = biome.unwrapKey()
    if (key.isPresent()) overworldBiomes[String(key.get().location())] = true
  })
  var overworldChanged = 0
  access.registryOrThrow(Registries.STRUCTURE).entrySet().forEach(function (entry) {
    var id = String(entry.getKey().location())
    var spawns = false
    entry.getValue().biomes().forEach(function (biome) {
      if (spawns) return
      var key = biome.unwrapKey()
      if (key.isPresent() && overworldBiomes[String(key.get().location())]) spawns = true
    })
    if (cache.overworld[id] !== spawns) {
      cache.overworld[id] = spawns
      overworldChanged++
    }
  })
 
  if (added.length == 0 && overworldChanged == 0) return
  try {
    JsonIO.write(CACHE_FILE, JsonIO.parseRaw(JSON.stringify(cache)))
    if (added.length > 0) console.info(LOG + 'Saved ' + added.length + ' new structure sets: ' + added.join(', '))
    if (overworldChanged > 0) console.info(LOG + 'Updated overworld check for ' + overworldChanged + ' structures')
    console.warn(LOG + 'These apply the next time a world is opened, not to this session.')
  } catch (e) {
    console.error(LOG + 'Could not write ' + CACHE_FILE + ': ' + e)
  }
})
 