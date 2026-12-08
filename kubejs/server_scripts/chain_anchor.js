// Long Connectible Chains: keep the first post loaded while someone walks the chain to the second one.
// The mod only finds the held chain's first end among loaded entities, so once its chunk unloads
// (about 7-8 chunks away) clicking the second post silently fails, whatever maxChainRange says.
// Clicking a block with a chain item loads that chunk for 10 minutes; every further chain click
// restarts the timer. The ticket expires on its own and is not saved with the world.
// Note: keep maxChainRange in config/connectiblechains.toml at 192 or less. The mod searches that many
// blocks around the post for the held chain, and on this pack entity searches reaching 256+ blocks out return nothing (200 still works).

const ChainTicketType = Java.loadClass('net.minecraft.server.level.TicketType')
const ChainChunkPos = Java.loadClass('net.minecraft.world.level.ChunkPos')
const ChainComparator = Java.loadClass('java.util.Comparator')

const ChainAABB = Java.loadClass('net.minecraft.world.phys.AABB')
const ChainKnot = Java.loadClass('com.evandev.connectiblechains.entity.ChainKnotEntity')

const CHAIN_TICKET_MINUTES = 10
const CHAIN_TICKET = ChainTicketType.create('quanpack_chain_anchor',
    ChainComparator.comparingLong(p => p.toLong()), CHAIN_TICKET_MINUTES * 60 * 20)

// Diagnostics: which loaded chain posts within 256 blocks hold a chain to this player.
// (var, not const/let: this script engine rejects block-scoped declarations that run more than once.)
function chainDiagnostics(level, player, pos) {
    try {
        var box = new ChainAABB(player.x - 256, player.y - 256, player.z - 256, player.x + 256, player.y + 256, player.z + 256)
        var knots = level.getEntitiesOfClass(ChainKnot, box)
        var holding = []
        for (var i = 0; i < knots.size(); i++) {
            var k = knots.get(i)
            if (k.getChainData(player) != null) {
                holding.push(k.blockX + ',' + k.blockY + ',' + k.blockZ + ' (' + Math.round(k.distanceTo(player)) + ' m)')
            }
        }
        console.info('[chain_anchor] click at ' + pos.x + ',' + pos.y + ',' + pos.z + ': ' + knots.size()
            + ' chain posts loaded within 256, holding ' + player.username + "'s chain: " + (holding.length ? holding.join('; ') : 'none'))
    } catch (e) {
        console.warn('[chain_anchor] diagnostics failed: ' + e)
    }
}

BlockEvents.rightClicked(event => {
    if (!event.item.hasTag('connectiblechains:catenary_items')) return
    const pos = event.block.pos
    const chunk = new ChainChunkPos(pos.x >> 4, pos.z >> 4)
    // Distance 1: the post's chunk and its neighbours stay loaded with their entities.
    event.level.getChunkSource().addRegionTicket(CHAIN_TICKET, chunk, 1, chunk)
    chainDiagnostics(event.level, event.player, pos)
    console.info(`[chain_anchor] ${event.player.username} holds chunk ${chunk.x},${chunk.z} loaded for ${CHAIN_TICKET_MINUTES} min`)
})
