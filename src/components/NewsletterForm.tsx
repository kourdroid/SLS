'use client'

import React, { useActionState, useEffect } from 'react'
import { subscribeToNewsletter, type NewsletterState } from '@/app/(frontend)/actions/newsletter'

const initialState: NewsletterState = { status: 'idle', message: '' }

export function NewsletterForm() {
  const [state, formAction, isPending] = useActionState(subscribeToNewsletter, initialState)
  const [email, setEmail] = React.useState('')

  // Clear email on success
  useEffect(() => {
    if (state.status === 'success') {
      setEmail('')
    }
  }, [state.status])

  return (
    <form action={formAction} className="mt-8 flex flex-col gap-3">
      {/* Honeypot field */}
      <input type="text" name="_newsletter_hp" aria-hidden="true" tabIndex={-1} className="sr-only" />
      <input type="hidden" name="source" value="footer" />

      <div className="relative">
        <input
          type="email"
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Entrez votre email"
          required
          className="w-full bg-[#1A1A1A] border border-white/10 rounded-md py-3 pl-4 pr-12 text-white text-sm placeholder:text-neutral-500 focus:outline-none focus:border-[var(--color-primary)] transition-colors duration-300"
        />
        <button
          type="submit"
          disabled={isPending}
          className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-[#1A1A1A] rounded transition-colors disabled:opacity-50"
          aria-label="S'inscrire"
        >
          {isPending ? (
            <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          )}
        </button>
      </div>

      {state.status === 'success' && (
        <p className="text-green-400 text-xs">{state.message}</p>
      )}
      {state.status === 'error' && (
        <p className="text-red-400 text-xs">{state.message}</p>
      )}
    </form>
  )
}
