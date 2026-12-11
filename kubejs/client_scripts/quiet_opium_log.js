// Opium 1.1.0 ships debug logging in MouthSlotGuiHandler: an INFO line per frame on every open screen
// ("[MouthSlot] ScreenEvent.Render.Post fired for: ..."). Raise just that class's logger to WARN.
try {
  var Configurator = Java.loadClass('org.apache.logging.log4j.core.config.Configurator')
  var Level = Java.loadClass('org.apache.logging.log4j.Level')
  Configurator.setLevel('net.opium.mod.client.MouthSlotGuiHandler', Level.WARN)
} catch (e) {
  console.warn('quiet_opium_log: ' + e)
}
