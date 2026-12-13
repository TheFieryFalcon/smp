// Opium 1.1.0 ships debug logging in MouthSlotGuiHandler: an INFO line per frame on every open screen
// ("[MouthSlot] ScreenEvent.Render.Post fired for: ..."). Raise just that class's logger to WARN.
// Configurator.setLevel can't be used: Rhino rejects it as an ambiguous overload. Set the level on the
// core Logger object instead (tested: INFO suppressed, WARN still printed).
try {
  var Level = Java.loadClass('org.apache.logging.log4j.Level')
  var LogManager = Java.loadClass('org.apache.logging.log4j.LogManager')
  var logger = LogManager.getLogger('net.opium.mod.client.MouthSlotGuiHandler')
  logger.setLevel(Level.WARN)
  console.info('quiet_opium_log: MouthSlotGuiHandler logger now ' + logger.getLevel())
} catch (e) {
  console.warn('quiet_opium_log: ' + e)
}
