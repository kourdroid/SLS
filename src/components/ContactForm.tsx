'use client'

import React, { useActionState } from 'react'
import Link from 'next/link'
import { submitContactForm, type ContactFormState } from '@/app/(frontend)/actions/contact'

const initialState: ContactFormState = { status: 'idle', message: '' }

export function ContactForm() {
  const [state, formAction, isPending] = useActionState(submitContactForm, initialState)

  if (state.status === 'success') {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center gap-6">
        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
          <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-[var(--color-stone-900)] font-[&#39;Rubik&#39;]">Message envoyé !</h3>
        <p className="text-neutral-500 text-sm max-w-sm">{state.message}</p>
        <button
          onClick={() => window.location.reload()}
          className="text-sm text-[var(--color-primary)] hover:underline font-medium"
        >
          Envoyer un autre message
        </button>
      </div>
    )
  }

  return (
    <form action={formAction} className="space-y-5" noValidate>
      {/* Honeypot anti-spam field (hidden from real users) */}
      <input type="text" name="_website" aria-hidden="true" tabIndex={-1} className="sr-only" />

      {state.status === 'error' && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-md px-4 py-3">
          {state.message}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Prénom */}
        <div className="flex flex-col gap-1.5 group">
          <label htmlFor="firstName" className="text-[var(--color-grey)] group-focus-within:text-[var(--color-stone-900)] text-[13px] transition-colors font-[&#39;Rubik&#39;] font-medium">Prénom *</label>
          <input id="firstName" name="firstName" type="text" placeholder="Votre prénom" required
            className="w-full bg-[var(--color-neutral-100)] rounded-[4px] py-2.5 px-4 text-[var(--color-stone-900)] text-[14px] font-[&#39;Rubik&#39;] font-light placeholder:text-[#9CA3AF] focus:outline-none focus:ring-1 focus:ring-[var(--color-primary)] transition-shadow" />
        </div>

        {/* Nom */}
        <div className="flex flex-col gap-1.5 group">
          <label htmlFor="lastName" className="text-[var(--color-grey)] group-focus-within:text-[var(--color-stone-900)] text-[13px] transition-colors font-[&#39;Rubik&#39;] font-medium">Nom *</label>
          <input id="lastName" name="lastName" type="text" placeholder="Votre nom" required
            className="w-full bg-[var(--color-neutral-100)] rounded-[4px] py-2.5 px-4 text-[var(--color-stone-900)] text-[14px] font-[&#39;Rubik&#39;] font-light placeholder:text-[#9CA3AF] focus:outline-none focus:ring-1 focus:ring-[var(--color-primary)] transition-shadow" />
        </div>

        {/* Entreprise */}
        <div className="flex flex-col gap-1.5 group">
          <label htmlFor="company" className="text-[var(--color-grey)] group-focus-within:text-[var(--color-stone-900)] text-[13px] transition-colors font-[&#39;Rubik&#39;] font-medium">Entreprise *</label>
          <input id="company" name="company" type="text" placeholder="Nom de votre entreprise" required
            className="w-full bg-[var(--color-neutral-100)] rounded-[4px] py-2.5 px-4 text-[var(--color-stone-900)] text-[14px] font-[&#39;Rubik&#39;] font-light placeholder:text-[#9CA3AF] focus:outline-none focus:ring-1 focus:ring-[var(--color-primary)] transition-shadow" />
        </div>

        {/* Email */}
        <div className="flex flex-col gap-1.5 group">
          <label htmlFor="email" className="text-[var(--color-grey)] group-focus-within:text-[var(--color-stone-900)] text-[13px] transition-colors font-[&#39;Rubik&#39;] font-medium">Email professionnel *</label>
          <input id="email" name="email" type="email" placeholder="votre.email@entreprise" required
            className="w-full bg-[var(--color-neutral-100)] rounded-[4px] py-2.5 px-4 text-[var(--color-stone-900)] text-[14px] font-[&#39;Rubik&#39;] font-light placeholder:text-[#9CA3AF] focus:outline-none focus:ring-1 focus:ring-[var(--color-primary)] transition-shadow" />
        </div>

        {/* Téléphone */}
        <div className="flex flex-col gap-1.5 group">
          <label htmlFor="phone" className="text-[var(--color-grey)] group-focus-within:text-[var(--color-stone-900)] text-[13px] transition-colors font-[&#39;Rubik&#39;] font-medium">Téléphone *</label>
          <input id="phone" name="phone" type="tel" placeholder="Votre numéro de téléphone" required
            className="w-full bg-[var(--color-neutral-100)] rounded-[4px] py-2.5 px-4 text-[var(--color-stone-900)] text-[14px] font-[&#39;Rubik&#39;] font-light placeholder:text-[#9CA3AF] focus:outline-none focus:ring-1 focus:ring-[var(--color-primary)] transition-shadow" />
        </div>

        {/* Sujet */}
        <div className="flex flex-col gap-1.5 relative group">
          <label htmlFor="subject" className="text-[var(--color-grey)] group-focus-within:text-[var(--color-stone-900)] text-[13px] transition-colors font-[&#39;Rubik&#39;] font-medium">Sujet</label>
          <select id="subject" name="subject"
            className="w-full bg-[var(--color-neutral-100)] rounded-[4px] py-2.5 px-4 text-[var(--color-stone-900)] text-[14px] font-[&#39;Rubik&#39;] font-light focus:outline-none focus:ring-1 focus:ring-[var(--color-primary)] appearance-none transition-shadow cursor-pointer">
            <option>Demande de Rendez-vous</option>
            <option>Demande de devis</option>
            <option>Information sur vos services</option>
            <option>Autre</option>
          </select>
          <div className="absolute right-4 top-[32px] pointer-events-none text-gray-400">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </div>
        </div>
      </div>

      {/* Message */}
      <div className="flex flex-col gap-1.5 mt-2 group">
        <label htmlFor="message" className="text-[var(--color-grey)] group-focus-within:text-[var(--color-stone-900)] text-[13px] transition-colors font-[&#39;Rubik&#39;] font-medium">Message *</label>
        <textarea id="message" name="message" placeholder="Décrivez votre projet ou votre besoin" rows={4} required
          className="w-full bg-[var(--color-neutral-100)] rounded-[4px] py-3 px-4 text-[var(--color-stone-900)] text-[14px] font-[&#39;Rubik&#39;] font-light placeholder:text-[#9CA3AF] focus:outline-none focus:ring-1 focus:ring-[var(--color-primary)] resize-none transition-shadow" />
      </div>

      {/* Privacy checkbox */}
      <div className="flex items-center gap-2 mt-4">
        <input type="checkbox" id="acceptPolicy" name="acceptPolicy" required
          className="w-3.5 h-3.5 rounded-sm border-gray-300 text-[var(--color-primary)] focus:ring-[var(--color-primary)] accent-[var(--color-primary)] cursor-pointer" />
        <label htmlFor="acceptPolicy" className="text-[#6B7280] text-[11px] font-[&#39;Rubik&#39;]">
          Veuillez accepter notre politique de confidentialité.{' '}
          <Link href="/politique-de-confidentialite" className="text-[var(--color-primary)] hover:underline transition-all font-medium">
            Politique de Confidentialité.
          </Link>
        </label>
      </div>

      {/* Submit */}
      <div className="mt-8 flex justify-center w-full">
        <button type="submit" disabled={isPending}
          className="bg-[var(--color-primary)] hover:bg-[var(--color-primary)]/90 disabled:opacity-60 disabled:cursor-not-allowed text-[var(--color-stone-900)] px-8 py-3 rounded-[4px] font-bold font-[&#39;Rubik&#39;] text-[14px] transition-all flex items-center justify-center gap-2 group shadow-sm active:scale-95">
          {isPending ? 'Envoi en cours...' : 'Envoyer ma demande'}
          {!isPending && (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transform transition-transform group-hover:translate-x-1">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          )}
        </button>
      </div>
    </form>
  )
}
