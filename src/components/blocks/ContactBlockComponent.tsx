import React from 'react'
import Image from 'next/image'
import { ContactForm } from '@/components/ContactForm'
import type { Media } from '@/payload-types'

export interface ContactBlockProps {
  heroText?: string | null
  heroImage?: Media | null
  googleMapsUrl?: string | null
  contactInfo?: {
    heading?: string | null
    phone?: string | null
    email?: string | null
    officeAddress?: string | null
    warehouseAddress?: string | null
    twitterLink?: string | null
    linkedinLink?: string | null
  }
  formSection?: {
    heading?: string | null
    description?: string | null
  }
}

export function ContactBlockComponent({
  heroText,
  heroImage,
  googleMapsUrl,
  contactInfo,
  formSection,
}: ContactBlockProps) {
  const imageUrl =
    heroImage && typeof heroImage === 'object' && heroImage.url ? heroImage.url : null

  return (
    <div className="flex flex-col min-h-screen bg-[#F7F7F7]">
      {/* Hero / Background Section */}
      <section className="relative w-full h-[550px] lg:h-[700px] flex items-start justify-center overflow-hidden bg-[#8e8e8e]">
        {/* Background: image or gradient */}
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={typeof heroImage === 'object' && heroImage?.alt ? heroImage.alt : 'Contact hero'}
            fill
            className="object-cover object-center"
            priority
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-[#4A4647] via-[#9A989A] to-[#F7F7F7]" />
        )}

        {/* Overlays */}
        <div className="absolute inset-0 bg-black/30 z-[1]" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/40 to-transparent z-[2]" />
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#F7F7F7] via-[#F7F7F7]/80 to-transparent z-[2]" />

        <div className="container mx-auto px-4 lg:px-20 relative z-10 flex flex-col items-center pt-32 lg:pt-40">
          <h1 className="text-3xl md:text-5xl lg:text-[56px] font-bold text-white font-['Rubik'] uppercase tracking-tight text-center leading-[1.1] max-w-4xl drop-shadow-md">
            {heroText || 'PARLONS DE VOTRE PROJET LOGISTIQUE'}
          </h1>
        </div>
      </section>

      {/* Contact Card Section */}
      <section className="relative z-20 -mt-[280px] lg:-mt-[360px] pb-20">
        <div className="container mx-auto px-4 lg:px-12 xl:px-24">
          <div className="rounded-[10px] overflow-hidden shadow-[0px_20px_40px_rgba(0,0,0,0.1)] flex flex-col lg:flex-row max-w-[1100px] mx-auto bg-white">

            {/* Left Panel - Contact Info */}
            <div className="w-full lg:w-[38%] bg-[#C8C3C4] px-10 py-12 lg:py-16 flex flex-col text-white relative">
              <div className="mb-10">
                <h2 className="text-[26px] font-bold font-['Rubik'] uppercase tracking-wide">
                  {contactInfo?.heading || 'CONTACTEZ-NOUS'}
                </h2>
                <div className="w-[180px] h-[2px] bg-white mt-4 opacity-80" />
              </div>

              <div className="flex flex-col gap-8 flex-grow">
                {contactInfo?.phone && (
                  <div className="flex items-center gap-5">
                    <div className="w-11 h-11 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm text-[#1A1A1A]">
                      <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-white text-[13px] font-bold uppercase tracking-wider font-['Rubik']">Téléphone</span>
                      <span className="text-white text-[15px] font-['Rubik'] font-medium">{contactInfo.phone}</span>
                    </div>
                  </div>
                )}

                {contactInfo?.email && (
                  <div className="flex items-center gap-5">
                    <div className="w-11 h-11 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm text-[#1A1A1A]">
                      <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-white text-[13px] font-bold uppercase tracking-wider font-['Rubik']">E-mail</span>
                      <span className="text-white text-[15px] font-['Rubik'] font-medium">{contactInfo.email}</span>
                    </div>
                  </div>
                )}

                {contactInfo?.officeAddress && (
                  <div className="flex items-center gap-5">
                    <div className="w-11 h-11 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm text-[#1A1A1A]">
                      <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-white text-[13px] font-bold uppercase tracking-wider font-['Rubik']">Adresse de bureau</span>
                      <span className="text-white text-[15px] font-['Rubik'] font-medium leading-snug">{contactInfo.officeAddress}</span>
                    </div>
                  </div>
                )}

                {contactInfo?.warehouseAddress && (
                  <div className="flex items-center gap-5">
                    <div className="w-11 h-11 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm text-[#1A1A1A]">
                      <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-white text-[13px] font-bold uppercase tracking-wider font-['Rubik']">Adresse de l'entrepôt</span>
                      <span className="text-white text-[15px] font-['Rubik'] font-medium leading-snug whitespace-pre-line">{contactInfo.warehouseAddress}</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="w-[180px] h-[1px] bg-white mt-12 mb-6 opacity-80" />
              <div className="flex gap-4">
                {(contactInfo?.twitterLink || contactInfo?.linkedinLink) ? (
                  <>
                    {contactInfo?.twitterLink && (
                      <a href={contactInfo.twitterLink} className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#1A1A1A] hover:bg-[#FFCD0E] transition-colors duration-300 shadow-sm" aria-label="Twitter / X">
                        <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
                      </a>
                    )}
                    {contactInfo?.linkedinLink && (
                      <a href={contactInfo.linkedinLink} className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#1A1A1A] hover:bg-[#FFCD0E] transition-colors duration-300 shadow-sm" aria-label="LinkedIn">
                        <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
                      </a>
                    )}
                  </>
                ) : (
                  <>
                    <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#1A1A1A] hover:bg-[#FFCD0E] transition-colors duration-300 shadow-sm" aria-label="Twitter / X">
                      <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
                    </a>
                    <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#1A1A1A] hover:bg-[#FFCD0E] transition-colors duration-300 shadow-sm" aria-label="LinkedIn">
                      <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
                    </a>
                  </>
                )}
              </div>
            </div>

            {/* Right Panel - Form */}
            <div className="w-full lg:w-[62%] bg-white p-10 lg:p-14 xl:p-16 relative">
              <div className="mb-8">
                <h2 className="text-[28px] font-bold text-[#1A1A1A] font-['Rubik'] mb-2">
                  {formSection?.heading || 'Envoyez-nous un message'}
                </h2>
                <p className="text-[#6B7280] text-[13.5px] font-['Rubik'] font-light">
                  {formSection?.description || 'Remplissez le formulaire ci-dessous et nous vous répondrons dans les plus brefs délais'}
                </p>
              </div>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Google Maps Section */}
      {googleMapsUrl && (
        <section className="w-full pb-0">
          <div className="relative w-full h-[420px] lg:h-[500px] overflow-hidden">
            <iframe
              src={googleMapsUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Notre localisation"
              className="absolute inset-0 w-full h-full"
            />
          </div>
        </section>
      )}
    </div>
  )
}
