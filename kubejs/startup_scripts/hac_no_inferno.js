// HaC metal heat treatment (steel, SUS, titanium, cobalt, hastelloy...) is code-registered and
// accepts INFERNO, and "Infernal Inferno" makes the whole Nether INFERNO, so blocks dropped in the
// Nether harden for free. Strip INFERNO from the heating/cooling/annealing tiers: UHT (or SMELTING for steel) only.
// Runs after HaC's commonSetup registration; also runs on the client so EMI shows the right tiers.
global.hacStripInferno = function () {
  var n = 0
  try {
    var DCRecipes = Java.loadClass('defeatedcrow.hac.core.recipe.DCRecipes')
    var DCHeatTier = Java.loadClass('defeatedcrow.hac.api.climate.DCHeatTier')
    var inferno = DCHeatTier.INFERNO
    var it = DCRecipes.HEAT_TREATMENT.values().iterator()
    while (it.hasNext()) {
      var r = it.next()
      var lists = [r.heatingTemp, r.coolingTemp, r.annealingTemp]
      for (var i = 0; i < lists.length; i++) {
        var l = lists[i]
        if (l == null) continue
        var idx = l.indexOf(inferno)
        while (idx >= 0) {
          l.remove(idx | 0)
          n++
          idx = l.indexOf(inferno)
        }
      }
      // No tolerance when heating the dust block: keep only the lowest tier (steel = SMELTING, not UHT).
      var heating = r.heatingTemp
      while (heating != null && heating.size() > 1) {
        heating.remove((heating.size() - 1) | 0)
        n++
      }
    }
  } catch (e) {
    console.warn('hac_no_inferno: ' + e)
  }
  console.info('hac_no_inferno: removed ' + n + ' extra heat treatment tiers')
  return n
}

StartupEvents.postInit(function (event) {
  global.hacStripInferno()
})
