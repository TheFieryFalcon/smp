// Re-apply on /reload so the change is live without a restart (idempotent). Same logic as startup_scripts/hac_no_inferno.js.
function hacStripInfernoServer() {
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
    }
  } catch (e) {
    console.warn('hac_no_inferno: ' + e)
  }
  console.info('hac_no_inferno: removed INFERNO from ' + n + ' heat treatment tier lists')
  return n
}
hacStripInfernoServer()
