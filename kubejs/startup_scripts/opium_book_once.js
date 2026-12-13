// Lumina Flora (opium) gives its encyclopedia on login unless the player has opium_received_guide, but it keeps that
// flag where Minecraft drops it on death, so everyone who had died got another book on their next login.
// Set the flag before its handler runs for anyone who has played here before. New players still get one book.
// KubeJS's entity.persistentData is its own KubeJSPersistentData tag, NOT Forge's ForgeData that Opium reads;
// use getForgePersistentData() (the first version of this script wrote to the wrong tag and did nothing).
// Note: never console.error in startup scripts - it aborts mod loading. Use console.warn.
const $OpiumBookForge = Java.loadClass('net.minecraftforge.common.MinecraftForge')
const $OpiumBookPriority = Java.loadClass('net.minecraftforge.eventbus.api.EventPriority')
const $OpiumBookLogin = Java.loadClass('net.minecraftforge.event.entity.player.PlayerEvent$PlayerLoggedInEvent')

try {
  $OpiumBookForge.EVENT_BUS.addListener($OpiumBookPriority.HIGHEST, false, $OpiumBookLogin, event => {
    var played = 1 // if the statistic cannot be read, give no book
    try {
      played = event.entity.stats.playTime
    } catch (e) {
      console.warn('opium_book_once.js stats: ' + e)
    }
    try {
      if (played > 0) event.entity.getForgePersistentData().putBoolean('opium_received_guide', true)
    } catch (e) {
      console.warn('opium_book_once.js: ' + e)
    }
  })
} catch (e) {
  console.warn('opium_book_once.js listener: ' + e)
}
