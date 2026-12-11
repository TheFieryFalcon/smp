// One-time reroll of every butcher's trades (2026-12-11, after rabbit stew left the trade table; see startup_scripts/trades.js).
// Each butcher is rerolled the first time it loads, keeping its level: 2 trades per level it has reached, picked the
// way vanilla does. A persistent-data flag stops it from ever rerolling again. Remove this file once old butchers are done.
var BUTCHER_REROLL_KEY = 'quanpack_butcher_reroll_20261211'

EntityEvents.spawned('minecraft:villager', event => {
  try {
    var bV = event.entity
    if (bV.level.isClientSide()) return
    var bData = bV.getVillagerData()
    if (String(bData.getProfession()) != 'butcher') return
    var bPd = bV.persistentData
    if (bPd.getBoolean(BUTCHER_REROLL_KEY)) return
    bPd.putBoolean(BUTCHER_REROLL_KEY, true)
    var bByLevel = Java.loadClass('net.minecraft.world.entity.npc.VillagerTrades').TRADES.get(bData.getProfession())
    if (bByLevel == null) return
    var bOffers = new (Java.loadClass('net.minecraft.world.item.trading.MerchantOffers'))()
    var bRand = bV.getRandom()
    for (var bLvl = 1; bLvl <= bData.getLevel(); bLvl++) {
      var bList = bByLevel.get(bLvl)
      if (bList == null) continue
      var bIdx = []
      for (var bI = 0; bI < bList.length; bI++) bIdx.push(bI)
      for (var bJ = bIdx.length - 1; bJ > 0; bJ--) {
        var bK = bRand.nextInt(bJ + 1); var bT = bIdx[bJ]; bIdx[bJ] = bIdx[bK]; bIdx[bK] = bT
      }
      var bAdded = 0
      for (var bN = 0; bN < bIdx.length && bAdded < 2; bN++) {
        var bOffer = null
        try { bOffer = bList[bIdx[bN]].getOffer(bV, bRand) } catch (e) { bOffer = null }
        if (bOffer != null) { bOffers.add(bOffer); bAdded++ }
      }
    }
    bV.overrideOffers(bOffers)
    console.info('[butcher_reroll] rerolled butcher ' + bV.getUuid() + ' level ' + bData.getLevel() + ' -> ' + bOffers.size() + ' offers')
  } catch (e) {
    console.warn('[butcher_reroll] failed: ' + e)
  }
})
