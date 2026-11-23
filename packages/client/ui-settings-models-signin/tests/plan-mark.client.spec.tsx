// @vitest-environment jsdom
/** The row mark: an account sign-in's presence, where the credential dot sits. */
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen, waitFor } from '@testing-library/react'
import { PlanMark, type PlanMarkProps } from '../src/client/PlanMark.tsx'
import type { ModelSignInFace } from '../src/client/face.ts'
// Type-only: the locale namespace the component's `t` prop is typed by.
import type {} from '../src/client/index.ts'
import type { SignInFlowView } from '../src/types.ts'

afterEach(cleanup)

const t: PlanMarkProps['t'] = key => key

/** One flow whose stored record came from a sign-in. */
const GRANTED: SignInFlowView = {
  key: 'llm-pi-ai/openai-codex',
  provider: 'openai-codex',
  label: 'OpenAI (ChatGPT plan)',
  methods: [{ id: 'oauth', label: 'OpenAI (ChatGPT plan)' }],
  signedIn: true,
  credential: 'grant',
}

/** Render the mark for one row. */
function bench(flow: SignInFlowView | undefined = GRANTED) {
  const list: ModelSignInFace['list'] = vi.fn(async () => flow === undefined ? [] : [flow])
  const provider: PlanMarkProps['provider'] = {
    provider: 'openai-codex', displayName: 'OpenAI (ChatGPT plan)', settingsNs: 'llm-pi-ai', settingsPath: [], active: true,
  }
  const props: Pick<PlanMarkProps, 'provider' | 'list' | 't'> = { provider, list, t }
  render(<PlanMark {...props as PlanMarkProps} />)
}

describe('PlanMark', () => {
  it('marks a row an account sign-in supplies', async () => {
    bench()

    expect(await screen.findByRole('img', { name: 'accountMark' })).toBeTruthy()
    expect(screen.getByText('accountMark')).toBeTruthy()
  })

  it('leaves a row unmarked while no sign-in supplies it', async () => {
    bench({ ...GRANTED, signedIn: false, credential: 'none' })

    await waitFor(() => { expect(screen.queryByRole('img', { name: 'accountMark' })).toBeNull() })
  })

  it('leaves an api-key row to the page\'s own dot', async () => {
    bench({ ...GRANTED, signedIn: false, credential: 'api-key' })

    await waitFor(() => { expect(screen.queryByRole('img', { name: 'accountMark' })).toBeNull() })
  })
})
