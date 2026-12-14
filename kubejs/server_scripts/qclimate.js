// Op-only debug: /qclimate <pos> prints Heat and Climate's climate (heat, humidity, airflow) at a block.
ServerEvents.commandRegistry(function (event) {
  var Commands = event.commands
  var Arguments = event.arguments
  event.register(Commands.literal('qclimate')
    .requires(function (src) { return src.hasPermission(2) })
    .then(Commands.argument('pos', Arguments.BLOCK_POS.create(event))
      .executes(function (ctx) {
        try {
          var pos = Arguments.BLOCK_POS.getResult(ctx, 'pos')
          var level = ctx.source.level
          var Supplier = Java.loadClass('defeatedcrow.hac.api.climate.ClimateSupplier')
          var c = new Supplier(level, pos).get()
          var msg = 'HaC climate at ' + pos.x + ' ' + pos.y + ' ' + pos.z + ': heat ' + c.getHeat() + ', humidity ' + c.getHumidity() + ', airflow ' + c.getAirflow() + ' (drop-item smelting ' + (Java.loadClass('defeatedcrow.hac.core.config.ConfigCommonBuilder').INSTANCE.enDropSmelting.get() ? 'ON' : 'OFF') + ')'
          ctx.source.sendSuccess(Text.of(msg), false)
          console.info('[qclimate] ' + msg)
          return 1
        } catch (e) {
          console.warn('[qclimate] ' + e)
          ctx.source.sendFailure(Text.of('qclimate failed: ' + e))
          return 0
        }
      })))
})
