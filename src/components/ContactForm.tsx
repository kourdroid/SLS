'use client'

import { type ContactFormState, submitContactForm } from '@/app/(frontend)/actions/contact'
import Link from 'next/link'
import React, { useActionState } from 'react'

const initialState: ContactFormState = { message: '', status: 'idle' }

export function ContactForm() {
  const [state, formAction, isPending] = useActionState(submitContactForm, initialState)

  if (state.status === 'success') {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center gap-6">
        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
          <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-[var(--color-stone-900)] font-[&#39;Rubik&#39;]">Message envoyé !</h3>
        <p className="text-neutral-500 text-sm max-w-sm">{state.message}</p>
        <button
          className="text-sm text-[var(--color-primary)] hover:underline font-medium"
          onClick={() => window.location.reload()}
        >
          Envoyer un autre message
        </button>
      </div>
    )
  }

  return (
    <form action={formAction} className="space-y-5" noValidate>
      {/* Honeypot anti-spam field (hidden from real users) */}
      <input aria-hidden="true" className="sr-only" name="_website" tabIndex={-1} type="text" />

      {state.status === 'error' && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-md px-4 py-3">
          {state.message}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Prénom */}
        <div className="flex flex-col gap-1.5 group/field">
          <label className="text-[#6B7280] text-[13px] font-[&#39;Rubik&#39;] font-medium group-focus-within/field:text-[var(--color-primary)] transition-colors" htmlFor="firstName">Prénom *</label>
          <input className="w-full bg-[var(--color-neutral-100)] rounded-[4px] py-2.5 px-4 text-[var(--color-stone-900)] text-[14px] font-[&#39;Rubik&#39;] font-light placeholder:text-[#9CA3AF] focus:outline-none focus:ring-1 focus:ring-[var(--color-primary)] transition-shadow" id="firstName" name="firstName" placeholder="Votre prénom" required
            type="text" />
        </div>

        {/* Nom */}
        <div className="flex flex-col gap-1.5 group/field">
          <label className="text-[#6B7280] text-[13px] font-[&#39;Rubik&#39;] font-medium group-focus-within/field:text-[var(--color-primary)] transition-colors" htmlFor="lastName">Nom *</label>
          <input className="w-full bg-[var(--color-neutral-100)] rounded-[4px] py-2.5 px-4 text-[var(--color-stone-900)] text-[14px] font-[&#39;Rubik&#39;] font-light placeholder:text-[#9CA3AF] focus:outline-none focus:ring-1 focus:ring-[var(--color-primary)] transition-shadow" id="lastName" name="lastName" placeholder="Votre nom" required
            type="text" />
        </div>

        {/* Entreprise */}
        <div className="flex flex-col gap-1.5 group/field">
          <label className="text-[#6B7280] text-[13px] font-[&#39;Rubik&#39;] font-medium group-focus-within/field:text-[var(--color-primary)] transition-colors" htmlFor="company">Entreprise *</label>
          <input className="w-full bg-[var(--color-neutral-100)] rounded-[4px] py-2.5 px-4 text-[var(--color-stone-900)] text-[14px] font-[&#39;Rubik&#39;] font-light placeholder:text-[#9CA3AF] focus:outline-none focus:ring-1 focus:ring-[var(--color-primary)] transition-shadow" id="company" name="company" placeholder="Nom de votre entreprise" required
            type="text" />
        </div>

        {/* Email */}
        <div className="flex flex-col gap-1.5 group/field">
          <label className="text-[#6B7280] text-[13px] font-[&#39;Rubik&#39;] font-medium group-focus-within/field:text-[var(--color-primary)] transition-colors" htmlFor="email">Email professionnel *</label>
          <input className="w-full bg-[var(--color-neutral-100)] rounded-[4px] py-2.5 px-4 text-[var(--color-stone-900)] text-[14px] font-[&#39;Rubik&#39;] font-light placeholder:text-[#9CA3AF] focus:outline-none focus:ring-1 focus:ring-[var(--color-primary)] transition-shadow" id="email" name="email" placeholder="votre.email@entreprise" required
            type="email" />
        </div>

        {/* Téléphone */}
        <div className="flex flex-col gap-1.5 group/field">
          <label className="text-[#6B7280] text-[13px] font-[&#39;Rubik&#39;] font-medium group-focus-within/field:text-[var(--color-primary)] transition-colors" htmlFor="phone">Téléphone *</label>
          <input className="w-full bg-[var(--color-neutral-100)] rounded-[4px] py-2.5 px-4 text-[var(--color-stone-900)] text-[14px] font-[&#39;Rubik&#39;] font-light placeholder:text-[#9CA3AF] focus:outline-none focus:ring-1 focus:ring-[var(--color-primary)] transition-shadow" id="phone" name="phone" placeholder="Votre numéro de téléphone" required
            type="tel" />
        </div>

        {/* Sujet */}
        <div className="flex flex-col gap-1.5 relative group/field">
          <label className="text-[#6B7280] text-[13px] font-[&#39;Rubik&#39;] font-medium group-focus-within/field:text-[var(--color-primary)] transition-colors" htmlFor="subject">Sujet</label>
          <select className="w-full bg-[var(--color-neutral-100)] rounded-[4px] py-2.5 px-4 text-[var(--color-stone-900)] text-[14px] font-[&#39;Rubik&#39;] font-light focus:outline-none focus:ring-1 focus:ring-[var(--color-primary)] appearance-none transition-shadow cursor-pointer" id="subject"
            name="subject">
            <option>Demande de Rendez-vous</option>
            <option>Demande de devis</option>
            <option>Information sur vos services</option>
            <option>Autre</option>
          </select>
          <div className="absolute right-4 top-[32px] pointer-events-none text-gray-400">
            <svg fill="none" height="12" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="12">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </div>
        </div>
      </div>

      {/* Message */}
      <div className="flex flex-col gap-1.5 mt-2 group/field">
        <label className="text-[#6B7280] text-[13px] font-[&#39;Rubik&#39;] font-medium group-focus-within/field:text-[var(--color-primary)] transition-colors" htmlFor="message">Message *</label>
        <textarea className="w-full bg-[var(--color-neutral-100)] rounded-[4px] py-3 px-4 text-[var(--color-stone-900)] text-[14px] font-[&#39;Rubik&#39;] font-light placeholder:text-[#9CA3AF] focus:outline-none focus:ring-1 focus:ring-[var(--color-primary)] resize-none transition-shadow" id="message" name="message" placeholder="Décrivez votre projet ou votre besoin" required
          rows={4} />
      </div>

      {/* Privacy checkbox */}
      <div className="flex items-center gap-2 mt-4">
        <input className="w-3.5 h-3.5 rounded-sm border-gray-300 text-[var(--color-primary)] focus:ring-[var(--color-primary)] accent-[var(--color-primary)] cursor-pointer" id="acceptPolicy" name="acceptPolicy" required
          type="checkbox" />
        <label className="text-[#6B7280] text-[11px] font-[&#39;Rubik&#39;]" htmlFor="acceptPolicy">
          Veuillez accepter notre politique de confidentialité.{' '}
          <Link className="text-[var(--color-primary)] hover:underline transition-all font-medium" href="/politique-de-confidentialite">
            Politique de Confidentialité.
          </Link>
        </label>
      </div>

      {/* Submit */}
      <div className="mt-8 flex justify-center w-full">
        <button className="bg-[var(--color-primary)] hover:bg-[var(--color-primary)]/90 disabled:opacity-60 disabled:cursor-not-allowed text-[var(--color-stone-900)] px-8 py-3 rounded-[4px] font-bold font-[&#39;Rubik&#39;] text-[14px] transition-all flex items-center justify-center gap-2 group/btn shadow-sm active:scale-95" disabled={isPending}
          type="submit">
          {isPending ? 'Envoi en cours...' : 'Envoyer ma demande'}
          {!isPending && (
            <svg className="transform transition-transform group-hover/btn:translate-x-1" fill="none" height="16" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" viewBox="0 0 24 24" width="16">
              <line x1="22" x2="11" y1="2" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          )}
        </button>
      </div>
    </form>
  )
}
