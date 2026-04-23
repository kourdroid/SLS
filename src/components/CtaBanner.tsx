import React from 'react'
import Link from 'next/link'

export const CtaBanner = ({
  heading,
  body,
  button,
}: {
  heading: string
  body: string
  button: { label: string; url: string }
}) => {
  return (
    <section className="bg-[var(--color-primary)] py-20 lg:py-24" id="cta">
      <div className="container max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl lg:text-[40px] font-bold text-white mb-6">
          {heading}
        </h2>
        
        <p className="text-white/90 text-[15px] md:text-base mb-10 max-w-2xl mx-auto leading-relaxed">
          {body}
        </p>
        
        <Link 
          href={button.url} 
          className="inline-block px-10 py-3.5 border-2 border-white text-white font-medium text-base rounded-md hover:bg-white hover:text-[var(--color-primary)] transition-colors duration-300"
        >
          {button.label}
        </Link>
      </div>
    </section>
  )
}
