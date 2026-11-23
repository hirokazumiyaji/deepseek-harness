/**
 * Asynchronous read of the Session log a transcript replays.
 * @module @deepseek-ai/dsh-tui/history
 */

import { SessionLogOffset, type Session, type SessionEvent } from '@deepseek-ai/dsh-session'

/**
 * Read every event of a Session, including those appended while the read runs.
 * @param session - the Session a surface is about to show.
 * @returns the committed events in log order.
 */
export async function readHistory(session: Session): Promise<readonly SessionEvent[]> {
  const events = [...await session.readEvents()]
  while (events.length < session.seq) {
    events.push(...await session.readEvents(SessionLogOffset(events.length)))
  }
  return events
}
