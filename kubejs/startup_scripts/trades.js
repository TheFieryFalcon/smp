// Villager trade edits.
// - No villager sells rabbit stew (vanilla Butcher novice trade, plus any modded profession that offers it).
//   Applies to newly generated trades; villagers that already offer it keep that offer.
var TRADES_NO_SELL = ['minecraft:rabbit_stew']

ForgeEvents.onEvent('net.minecraftforge.event.village.VillagerTradesEvent', event => {
  try {
    var tRand = Java.loadClass('net.minecraft.util.RandomSource').create()
    var tTrades = event.getTrades()
    var tRemoved = 0
    tTrades.keySet().forEach(lvl => {
      var tList = tTrades.get(lvl)
      tList.removeIf(listing => {
        try {
          var tOffer = listing.getOffer(null, tRand)
          if (tOffer == null) return false
          var tId = String(tOffer.getResult().getId())
          if (TRADES_NO_SELL.indexOf(tId) >= 0) { tRemoved++; return true }
        } catch (e) { }
        return false
      })
    })
    if (tRemoved > 0) console.info('[trades.js] removed ' + tRemoved + ' trade(s) from ' + event.getType())
  } catch (e) {
    console.warn('[trades.js] failed: ' + e)
  }
})
