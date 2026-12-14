// Open buckets of fuel give off fumes: a player carrying one anywhere in their inventory
// catches fire at random, on average about once a minute (1/60 chance, checked every second).
// Jerrycans and IV fuel pumps are sealed, so they're safe.
var FUEL_BUCKETS = [
  'northstar:biofuel_bucket', 'northstar:hydrocarbon_bucket', 'northstar:methane_bucket', 'northstar:liquid_hydrogen_bucket',
  'reagenica:diesel_fuel_bucket', 'reagenica:naphtha_bucket', 'reagenica:benzene_bucket', 'reagenica:ethanol_bucket',
  'reagenica:bioethanol_bucket', 'reagenica:crude_oil_bucket',
  'dcs_climate:fluid/bucket_fuel_oil', 'dcs_climate:fluid/bucket_plant_oil', 'dcs_climate:fluid/bucket_used_plant_oil',
  'createpropulsion:turpentine_bucket'
]

PlayerEvents.tick(function (event) {
  try {
    var player = event.player
    if (player.level.isClientSide()) return
    if (player.tickCount % 20 != 0) return
    if (player.isCreative() || player.isSpectator()) return
    if (player.isOnFire() || player.isInWaterRainOrBubble()) return
    if (Math.random() >= 1 / 60) return
    var inv = player.inventory
    var carrying = false
    for (var i = 0; i < inv.getContainerSize(); i++) {
      var stack = inv.getItem(i)
      if (!stack.isEmpty() && FUEL_BUCKETS.indexOf(String(stack.id)) >= 0) { carrying = true; break }
    }
    if (!carrying) return
    player.setSecondsOnFire(4)
    player.setStatusMessage(Text.gold('The fumes from your open bucket of fuel ignite!'))
  } catch (e) {
    console.warn('[fuel_bucket_fire] ' + e)
  }
})
