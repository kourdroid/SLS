import React from 'react'
import { Rubik } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { fetchHeader, fetchFooter } from '@/lib/fetchGlobals'

const rubik = Rubik({
  subsets: ['latin'],
  variable: '--font-rubik',
  display: 'swap',
})

export const metadata = {
  title: 'SLS Partner | Consulting & Supply Chain',
  description: 'Cabinet de conseil en logistique et supply chain',
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [header, footer] = await Promise.all([fetchHeader(), fetchFooter()])

  return (
    <html lang="fr" className={`${rubik.variable}`}>
      <body className="antialiased min-h-screen flex flex-col">
        <Navbar navItems={header?.navItems} ctaButton={header?.ctaButton} />
        <main className="flex-grow">{children}</main>
        <Footer
          description={footer?.description}
          socialLinks={footer?.socialLinks}
          contactInfo={footer?.contactInfo}
          navGroups={footer?.navGroups}
          newsletterHeading={footer?.newsletterHeading}
          newsletterDescription={footer?.newsletterDescription}
          copyright={footer?.copyright}
          legalLinks={footer?.legalLinks}
        />
      </body>
    </html>
  )
}
