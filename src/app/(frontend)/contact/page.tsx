import React from 'react'
import Link from 'next/link'

export const metadata = {
  title: 'Contact - SLS',
  description: 'Envoyez-nous un message ou contactez-nous directement. Nous sommes à votre écoute pour votre projet logistique.',
}

export default function ContactPage() {
  return (
    <main className="flex flex-col min-h-screen bg-[#F7F7F7]">
      {/* Hero / Background Section */}
      <section className="relative w-full h-[550px] lg:h-[700px] flex items-start justify-center overflow-hidden bg-[#8e8e8e]">
        {/* Abstract gradient matching the metallic/warehouse blurred depth */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#4A4647] via-[#9A989A] to-[#F7F7F7]"></div>
        {/* Top/bottom overlays for depth */}
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/40 to-transparent"></div>
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#F7F7F7] via-[#F7F7F7]/80 to-transparent z-10"></div>
        
        <div className="container mx-auto px-4 lg:px-20 relative z-10 flex flex-col items-center pt-32 lg:pt-40">
          <h1 className="text-3xl md:text-5xl lg:text-[56px] font-bold text-white font-['Rubik'] uppercase tracking-tight text-center leading-[1.1] max-w-4xl drop-shadow-md">
            PARLONS DE VOTRE PROJET LOGISTIQUE
          </h1>
        </div>
      </section>

      {/* Contact Card Section */}
      <section className="relative z-20 -mt-[280px] lg:-mt-[360px] pb-32">
        <div className="container mx-auto px-4 lg:px-12 xl:px-24">
          <div className="rounded-[10px] overflow-hidden shadow-[0px_20px_40px_rgba(0,0,0,0.1)] flex flex-col lg:flex-row max-w-[1100px] mx-auto bg-white">
            
            {/* Left Panel - Contact Info */}
            <div className="w-full lg:w-[38%] bg-[#C8C3C4] px-10 py-12 lg:py-16 flex flex-col text-white relative">
              <div className="mb-10">
                <h2 className="text-[26px] font-bold font-['Rubik'] uppercase tracking-wide">
                  CONTACTEZ-NOUS
                </h2>
                <div className="w-[180px] h-[2px] bg-white mt-4 opacity-80"></div>
              </div>
              
              <div className="flex flex-col gap-8 flex-grow">
                {/* Phone */}
                <div className="flex items-center gap-5">
                  <div className="w-11 h-11 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm text-[#1A1A1A]">
                    <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-white text-[13px] font-bold uppercase tracking-wider font-['Rubik']">
                      Téléphone
                    </span>
                    <span className="text-white text-[15px] font-['Rubik'] font-medium">05 20 00 18 78 / 79</span>
                  </div>
                </div>
                
                {/* Email */}
                <div className="flex items-center gap-5">
                  <div className="w-11 h-11 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm text-[#1A1A1A]">
                    <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-white text-[13px] font-bold uppercase tracking-wider font-['Rubik']">
                      E-mail
                    </span>
                    <span className="text-white text-[15px] font-['Rubik'] font-medium">contact@slspartner.ma</span>
                  </div>
                </div>
                
                {/* Address Bureau */}
                <div className="flex items-center gap-5">
                  <div className="w-11 h-11 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm text-[#1A1A1A]">
                    <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-white text-[13px] font-bold uppercase tracking-wider font-['Rubik']">
                      Adresse de bureau
                    </span>
                    <span className="text-white text-[15px] font-['Rubik'] font-medium leading-snug">
                      BD Al bina Q.Benoussi Casablanca
                    </span>
                  </div>
                </div>
                
                {/* Address Entrepot */}
                <div className="flex items-center gap-5">
                  <div className="w-11 h-11 rounded-full bg-white flex items-center justify-center shrink-0 shadow-sm text-[#1A1A1A] relative">
                    <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 19V6l12-3v13M9 19c-1.105 0-2-.895-2-2V7c0-1.105.895-2 2-2h12c1.105 0 2 .895 2 2v10c0 1.105-.895 2-2 2H9z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 19a2 2 0 002 2h2a2 2 0 002-2" />
                    </svg>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-white text-[13px] font-bold uppercase tracking-wider font-['Rubik']">
                      Adresse de l'entrepôt
                    </span>
                    <span className="text-white text-[15px] font-['Rubik'] font-medium leading-snug">
                      Appart N°8, 59 Rue Al Khansa.<br/>Casablanca 20250
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="w-[180px] h-[1px] bg-white mt-12 mb-6 opacity-80"></div>

              {/* Social Icons */}
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#1A1A1A] hover:bg-[#FFCD0E] transition-colors shadow-sm">
                  {/* X / Twitter icon */}
                  <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#1A1A1A] hover:bg-[#FFCD0E] transition-colors shadow-sm">
                  {/* LinkedIn icon */}
                  <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
              </div>
            </div>
            
            {/* Right Panel - Form */}
            <div className="w-full lg:w-[62%] bg-white p-10 lg:p-14 xl:p-16 relative">
              <div className="mb-8">
                <h2 className="text-[28px] font-bold text-[#1A1A1A] font-['Rubik'] mb-2">
                  Envoyez-nous un message
                </h2>
                <p className="text-[#6B7280] text-[13.5px] font-['Rubik'] font-light">
                  Remplissez le formulaire ci-dessous et nous vous répondrons dans les plus brefs délais
                </p>
              </div>
              
              <form className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Prénom */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[#6B7280] text-[13px] font-['Rubik'] font-medium">Prénom *</label>
                    <input 
                      type="text" 
                      placeholder="Votre prénom" 
                      className="w-full bg-[#f4f4f4] rounded-[4px] py-2.5 px-4 text-[#1A1A1A] text-[14px] font-['Rubik'] font-light placeholder:text-[#9CA3AF] focus:outline-none focus:ring-1 focus:ring-[#FFCD0E] transition-shadow" 
                      required
                    />
                  </div>
                  
                  {/* Nom */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[#6B7280] text-[13px] font-['Rubik'] font-medium">Nom *</label>
                    <input 
                      type="text" 
                      placeholder="Votre nom" 
                      className="w-full bg-[#f4f4f4] rounded-[4px] py-2.5 px-4 text-[#1A1A1A] text-[14px] font-['Rubik'] font-light placeholder:text-[#9CA3AF] focus:outline-none focus:ring-1 focus:ring-[#FFCD0E] transition-shadow" 
                      required
                    />
                  </div>
                  
                  {/* Entreprise */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[#6B7280] text-[13px] font-['Rubik'] font-medium">Entreprise *</label>
                    <input 
                      type="text" 
                      placeholder="Nom de votre entreprise" 
                      className="w-full bg-[#f4f4f4] rounded-[4px] py-2.5 px-4 text-[#1A1A1A] text-[14px] font-['Rubik'] font-light placeholder:text-[#9CA3AF] focus:outline-none focus:ring-1 focus:ring-[#FFCD0E] transition-shadow" 
                      required
                    />
                  </div>

                  {/* Email */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[#6B7280] text-[13px] font-['Rubik'] font-medium">Email professionnel *</label>
                    <input 
                      type="email" 
                      placeholder="votre.email@entreprise" 
                      className="w-full bg-[#f4f4f4] rounded-[4px] py-2.5 px-4 text-[#1A1A1A] text-[14px] font-['Rubik'] font-light placeholder:text-[#9CA3AF] focus:outline-none focus:ring-1 focus:ring-[#FFCD0E] transition-shadow" 
                      required
                    />
                  </div>
                  
                  {/* Téléphone */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[#6B7280] text-[13px] font-['Rubik'] font-medium">Téléphone *</label>
                    <input 
                      type="tel" 
                      placeholder="Votre numéro de téléphone" 
                      className="w-full bg-[#f4f4f4] rounded-[4px] py-2.5 px-4 text-[#1A1A1A] text-[14px] font-['Rubik'] font-light placeholder:text-[#9CA3AF] focus:outline-none focus:ring-1 focus:ring-[#FFCD0E] transition-shadow" 
                      required
                    />
                  </div>
                  
                  {/* Sujet */}
                  <div className="flex flex-col gap-1.5 relative">
                    <label className="text-[#6B7280] text-[13px] font-['Rubik'] font-medium">Sujet</label>
                    <select className="w-full bg-[#f4f4f4] rounded-[4px] py-2.5 px-4 text-[#9CA3AF] text-[14px] font-['Rubik'] font-light focus:outline-none focus:ring-1 focus:ring-[#FFCD0E] appearance-none transition-shadow cursor-pointer">
                      <option>Demande de Rendez-vous</option>
                      <option>Demande de devis</option>
                      <option>Information sur vos services</option>
                      <option>Autre</option>
                    </select>
                    <div className="absolute right-4 top-[32px] pointer-events-none text-gray-400">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="6 9 12 15 18 9"></polyline>
                      </svg>
                    </div>
                  </div>
                </div>
                
                {/* Message */}
                <div className="flex flex-col gap-1.5 mt-2">
                  <label className="text-[#6B7280] text-[13px] font-['Rubik'] font-medium">Message *</label>
                  <textarea 
                    placeholder="Décrivez votre projet ou votre besoin" 
                    rows={4}
                    className="w-full bg-[#f4f4f4] rounded-[4px] py-3 px-4 text-[#1A1A1A] text-[14px] font-['Rubik'] font-light placeholder:text-[#9CA3AF] focus:outline-none focus:ring-1 focus:ring-[#FFCD0E] resize-none transition-shadow" 
                    required
                  ></textarea>
                </div>
                
                {/* Checkbox */}
                <div className="flex items-center gap-2 mt-4">
                  <input 
                    type="checkbox" 
                    id="privacy" 
                    className="w-3.5 h-3.5 rounded-sm border-gray-300 text-[#FFCD0E] focus:ring-[#FFCD0E] accent-[#FFCD0E] cursor-pointer" 
                    required
                  />
                  <label htmlFor="privacy" className="text-[#6B7280] text-[11px] font-['Rubik']">
                    Veuillez accepter notre politique de confidentialité.{' '}
                    <Link href="/politique-de-confidentialite" className="text-[#FFCD0E] hover:underline transition-all font-medium">
                      Politique de Confidentialité.
                    </Link>
                  </label>
                </div>
                
                {/* Submit Button */}
                <div className="mt-8 flex justify-center w-full">
                  <button 
                    type="submit" 
                    className="bg-[#FFCD0E] hover:bg-[#FFCD0E]/90 text-white px-8 py-3 rounded-[4px] font-bold font-['Rubik'] text-[14px] transition-all flex items-center justify-center gap-2 group shadow-sm active:scale-95"
                  >
                    Envoyer ma demande
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transform transition-transform group-hover:translate-x-1">
                      <line x1="22" y1="2" x2="11" y2="13"></line>
                      <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                    </svg>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
