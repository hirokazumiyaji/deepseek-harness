/**
 * Failures the terminal surface reports to the person who launched it.
 * @module @deepseek-ai/dsh-tui/error
 */

import { HarnessError } from '@deepseek-ai/dsh-llm'

/** Every machine-routable terminal surface failure. */
export const TUI_ERROR_CODES = [
  'TUI_TTY_UNAVAILABLE',
  'TUI_SERVICE_UNAVAILABLE',
  'TUI_SESSION_NOT_FOUND',
  'TUI_UNSUPPORTED_SESSION',
  'TUI_TIMEOUT',
] as const

/** One terminal surface failure code. */
export type TuiErrorCode = typeof TUI_ERROR_CODES[number]

/** Typed terminal surface failure; `code` is one of {@link TUI_ERROR_CODES}. */
export class TuiError extends HarnessError {
  override readonly code: TuiErrorCode

  constructor(message: string, code: TuiErrorCode, options?: ErrorOptions) {
    super(message, code, options)
    this.code = code
    this.name = 'TuiError'
  }
}
