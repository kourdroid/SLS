'use server'

import { getPayload } from 'payload'
import config from '@payload-config'

export interface ContactFormState {
  status: 'idle' | 'success' | 'error'
  message: string
}

export interface ContactFormData {
  firstName: string
  lastName: string
  company: string
  email: string
  phone: string
  subject: string
  message: string
  acceptPolicy: boolean
}

function validate(data: ContactFormData): string | null {
  if (!data.firstName.trim()) return 'Le prénom est requis.'
  if (!data.lastName.trim()) return 'Le nom est requis.'
  if (!data.company.trim()) return 'Le nom de l\'entreprise est requis.'
  if (!data.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) return 'Adresse email invalide.'
  if (!data.phone.trim()) return 'Le numéro de téléphone est requis.'
  if (!data.message.trim() || data.message.trim().length < 10) return 'Le message doit contenir au moins 10 caractères.'
  if (!data.acceptPolicy) return 'Vous devez accepter la politique de confidentialité.'
  return null
}

export async function submitContactForm(
  _prevState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const data: ContactFormData = {
    firstName: String(formData.get('firstName') ?? ''),
    lastName: String(formData.get('lastName') ?? ''),
    company: String(formData.get('company') ?? ''),
    email: String(formData.get('email') ?? ''),
    phone: String(formData.get('phone') ?? ''),
    subject: String(formData.get('subject') ?? ''),
    message: String(formData.get('message') ?? ''),
    acceptPolicy: formData.get('acceptPolicy') === 'on',
  }

  // Anti-spam honeypot
  const honeypot = formData.get('_website')
  if (honeypot) {
    // Bot detected — silently succeed
    return { status: 'success', message: 'Votre message a été envoyé avec succès.' }
  }

  const validationError = validate(data)
  if (validationError) {
    return { status: 'error', message: validationError }
  }

  try {
    const payload = await getPayload({ config })

    // Persist submission to CMS (form-submissions collection via form-builder plugin)
    // We store raw data in a structured way
    await payload.create({
      collection: 'form-submissions',
      draft: true,
      data: {
        form: undefined, // form-builder will link this if a form is configured
        submissionData: [
          { field: 'firstName', value: data.firstName },
          { field: 'lastName', value: data.lastName },
          { field: 'company', value: data.company },
          { field: 'email', value: data.email },
          { field: 'phone', value: data.phone },
          { field: 'subject', value: data.subject },
          { field: 'message', value: data.message },
        ],
      },
    })

    return {
      status: 'success',
      message: 'Votre message a bien été envoyé. Nous vous répondrons dans les plus brefs délais.',
    }
  } catch (error) {
    console.error('[ContactForm] Submission error:', error)
    return {
      status: 'error',
      message: 'Une erreur est survenue lors de l\'envoi. Veuillez réessayer ou nous contacter directement.',
    }
  }
}
