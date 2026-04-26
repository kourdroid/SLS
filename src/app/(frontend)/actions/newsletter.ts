'use server'

import { getPayload } from 'payload'
import config from '@payload-config'

export interface NewsletterState {
  status: 'idle' | 'success' | 'error'
  message: string
}

export async function subscribeToNewsletter(
  prevState: NewsletterState,
  formData: FormData
): Promise<NewsletterState> {
  const email = formData.get('email')?.toString().trim()
  const source = formData.get('source')?.toString() || 'footer'
  const honeypot = formData.get('_newsletter_hp')

  if (honeypot) {
    return { status: 'success', message: 'Inscription réussie.' }
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { status: 'error', message: 'Veuillez entrer une adresse email valide.' }
  }

  try {
    const payload = await getPayload({ config })
    
    // Check if already subscribed
    const existing = await payload.find({
      collection: 'newsletter-subscribers',
      where: { email: { equals: email } },
      limit: 1,
    })

    if (existing.totalDocs > 0) {
      const sub = existing.docs[0]
      if (typeof sub === 'object' && sub !== null && 'active' in sub && sub.active === false) {
        // Reactivate
        await payload.update({
          collection: 'newsletter-subscribers',
          id: sub.id as any,
          data: { active: true },
        })
        return { status: 'success', message: 'Votre abonnement a été réactivé avec succès.' }
      }
      return { status: 'success', message: 'Vous êtes déjà inscrit à notre newsletter.' }
    }

    // New subscription
    await payload.create({
      collection: 'newsletter-subscribers',
      data: {
        email,
        active: true,
        source: source as 'footer' | 'popup' | 'contact',
      },
    })

    return { status: 'success', message: 'Merci pour votre inscription à notre newsletter !' }
  } catch (error) {
    console.error('[Newsletter] Error:', error)
    return { status: 'error', message: 'Une erreur est survenue. Veuillez réessayer.' }
  }
}
