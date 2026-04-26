import React from 'react'
import Image from 'next/image'

type MediaObject = { url?: string | null; alt?: string }
type Step = { stepNumber?: string | null; title: string; description?: string | null; icon?: MediaObject | null }

interface MethodologyBlockProps {
  heading: string
  subheading?: string | null
  steps?: Step[] | null
}

export function MethodologyBlockComponent({ heading, subheading, steps }: MethodologyBlockProps) {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          {subheading && <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-primary)] mb-3">{subheading}</p>}
          <h2 className="text-3xl lg:text-4xl font-bold text-[#1A1A1A] font-[&#39;Rubik&#39;]">{heading}</h2>
        </div>
        {steps && steps.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <div key={i} className="relative">
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-6 left-full w-full h-px bg-neutral-200 -translate-x-4" />
                )}
                <div className="w-12 h-12 rounded-full bg-[#1A1A1A] flex items-center justify-center text-[var(--color-primary)] font-bold mb-4">
                  {step.icon?.url ? (
                    <Image src={step.icon.url} alt={step.title} width={24} height={24} className="object-contain brightness-200" />
                  ) : (
                    <span>{step.stepNumber ?? String(i + 1).padStart(2, '0')}</span>
                  )}
                </div>
                <h3 className="font-bold text-[#1A1A1A] mb-2">{step.title}</h3>
                {step.description && <p className="text-neutral-500 text-sm leading-relaxed">{step.description}</p>}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
