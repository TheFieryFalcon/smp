// TACZ guns and attachments: a third of the iron in every Gun Smith Table recipe becomes steel.
// Ammo is left alone. Other steel changes are plain recipe files in kubejs/data/<mod>/recipes.
ServerEvents.recipes(event => {
  var changed = []
  event.forEachRecipe({ type: 'tacz:gun_smith_table_crafting' }, recipe => {
    try {
      var json = JSON.parse(recipe.json.toString())
      var kind = json.result ? String(json.result.type) : ''
      if (kind != 'gun' && kind != 'attachment') return
      var materials = []
      var hit = false
      for (var i = 0; i < json.materials.length; i++) {
        var m = json.materials[i]
        if (!m.item || m.item.tag != 'forge:ingots/iron') { materials.push(m); continue }
        var total = m.count ? Number(m.count) : 1
        var steel = Math.max(1, Math.round(total / 3))
        materials.push({ item: { tag: 'forge:ingots/steel' }, count: steel })
        if (total > steel) materials.push({ item: { tag: 'forge:ingots/iron' }, count: total - steel })
        hit = true
      }
      if (!hit) return
      json.materials = materials
      changed.push([String(recipe.getId()), json])
    } catch (e) { console.warn('steel_guns.js: ' + e) }
  })
  changed.forEach(pair => {
    event.remove({ id: pair[0] })
    event.custom(pair[1]).id(pair[0])
  })
  console.info('steel_guns.js: steel added to ' + changed.length + ' gun and attachment recipes')
})
