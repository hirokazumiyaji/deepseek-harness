/** History replayed by the surface covers events committed while it is being read. */

import { Context } from '@deepseek-ai/cordis'
import { createLiveSession, MemorySessionDataService } from '@deepseek-ai/dsh-agent-loop-testkit'
import { brandString } from '@deepseek-ai/dsh-brand'
import type { SessionId } from '@deepseek-ai/dsh-session'
import SessionStore from '@deepseek-ai/dsh-session-store'
import { expect, it } from 'vitest'
import { readHistory } from '../src/history.ts'

it('includes an event appended after the read started', async () => {
  const ctx = new Context()
  try {
    await ctx.plugin(MemorySessionDataService)
    await ctx.plugin(SessionStore)
    const session = await createLiveSession(ctx, { id: brandString<SessionId>('session-history-test'), meta: {} })
    session.append('turn/start', { turn: 1 })
    const reading = readHistory(session)
    session.append('turn/end', { turn: 1, reason: { kind: 'completed' } })
    expect(await reading).toEqual(session.snapshotEvents())
  } finally {
    await ctx.fiber.dispose()
  }
})
