// priority: -10
// HaC climate smelting of dropped items uses vanilla furnace recipes only at KILN heat or hotter.
// Furnace recipes whose input can also be cooked in a smoker or on a campfire (food) get a
// climate_smelting copy that works from BOIL up, with the same humidity/airflow limits HaC uses
// for furnace recipes (DRY/NORMAL, TIGHT/NORMAL). Climate recipes are checked before furnace ones.
// Inputs that already have a climate_smelting recipe (e.g. Fossils meats, heat-tiered) are skipped.
// Low priority so recipes removed by other scripts are already gone.

ServerEvents.recipes(function (event) {
  try {
    var HEAT = ['BOIL', 'OVEN', 'KILN', 'SMELTING', 'UHT', 'INFERNO']
    var HUM = ['DRY', 'NORMAL']
    var AIR = ['TIGHT', 'NORMAL']

    // item/tag ids named by an ingredient JSON
    var idsOf = function (ing) {
      var out = []
      var walk = function (x) {
        if (x == null) return
        if (Array.isArray(x)) { for (var i = 0; i < x.length; i++) walk(x[i]); return }
        if (typeof x == 'object') {
          if (x.item) out.push('item:' + x.item)
          if (x.tag) out.push('tag:' + x.tag)
        }
      }
      walk(ing)
      return out
    }
    var jsonOf = function (r) { return JSON.parse(String(r.json)) }

    var foodIds = {}
    ;['minecraft:smoking', 'minecraft:campfire_cooking'].forEach(function (type) {
      event.forEachRecipe({ type: type }, function (r) {
        try {
          idsOf(jsonOf(r).ingredient).forEach(function (id) { foodIds[id] = true })
        } catch (e) { console.warn('[climate_food] skip ' + r.getId() + ': ' + e) }
      })
    })

    var climateIds = {}
    event.forEachRecipe({ type: 'dcs_climate:climate_smelting' }, function (r) {
      try {
        idsOf(jsonOf(r).ingredient).forEach(function (id) { climateIds[id] = true })
      } catch (e) { }
    })

    var added = 0
    var skipped = 0
    event.forEachRecipe({ type: 'minecraft:smelting' }, function (r) {
      try {
        var j = jsonOf(r)
        var ids = idsOf(j.ingredient)
        var isFood = false
        var hasClimate = false
        for (var i = 0; i < ids.length; i++) {
          if (foodIds[ids[i]]) isFood = true
          if (climateIds[ids[i]]) hasClimate = true
        }
        if (!isFood) return
        if (hasClimate) { skipped++; return }
        var res = j.result
        if (typeof res == 'string') res = { item: res }
        if (!res || !res.item) return
        var id = String(r.getId()).replace(':', '/')
        event.custom({
          type: 'dcs_climate:climate_smelting',
          group: 'climate_smelting',
          result: res,
          ingredient: j.ingredient,
          frequency: 120,
          heat: HEAT,
          hum: HUM,
          air: AIR
        }).id('quanpack:climate_food/' + id)
        added++
      } catch (e) { console.warn('[climate_food] skip ' + r.getId() + ': ' + e) }
    })
    console.info('[climate_food] added ' + added + ' BOIL+ climate smelting recipes for smoker/campfire foods (' +
      skipped + ' skipped, already climate-cooked)')
  } catch (e) {
    console.warn('[climate_food] failed: ' + e)
  }
})
