// Long Connectible Chains: keep the first post loaded while someone walks the chain to the second one.
// The mod only finds the held chain's first end among loaded entities, so once its chunk unloads
// (about 7-8 chunks away) clicking the second post silently fails, whatever maxChainRange says.
// Clicking a block with a chain item loads that chunk for 10 minutes; every further chain click
// restarts the timer. The ticket expires on its own and is not saved with the world.

const ChainTicketType = Java.loadClass('net.minecraft.server.level.TicketType')
const ChainChunkPos = Java.loadClass('net.minecraft.world.level.ChunkPos')
const ChainComparator = Java.loadClass('java.util.Comparator')

const CHAIN_TICKET_MINUTES = 10
const CHAIN_TICKET = ChainTicketType.create('quanpack_chain_anchor',
    ChainComparator.comparingLong(p => p.toLong()), CHAIN_TICKET_MINUTES * 60 * 20)

BlockEvents.rightClicked(event => {
    if (!event.item.hasTag('connectiblechains:catenary_items')) return
    const pos = event.block.pos
    const chunk = new ChainChunkPos(pos.x >> 4, pos.z >> 4)
    // Distance 1: the post's chunk and its neighbours stay loaded with their entities.
    event.level.getChunkSource().addRegionTicket(CHAIN_TICKET, chunk, 1, chunk)
    console.info(`[chain_anchor] ${event.player.username} holds chunk ${chunk.x},${chunk.z} loaded for ${CHAIN_TICKET_MINUTES} min`)
})
