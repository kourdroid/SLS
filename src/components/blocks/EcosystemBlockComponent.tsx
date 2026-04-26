import React from 'react'
import Image from 'next/image'

type MediaObject = { url?: string | null; alt?: string; width?: number; height?: number }
type NodeItem = { label: string; description?: string | null; icon?: MediaObject | null }

interface EcosystemBlockProps {
  heading: string
  description?: string | null
  diagramImage?: MediaObject | null
  nodes?: NodeItem[] | null
}

export function EcosystemBlockComponent({ heading, description, diagramImage, nodes }: EcosystemBlockProps) {
  return (
    <section className="py-24 bg-[#1A1A1A] text-white">
      <div className="max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold font-[&#39;Rubik&#39;]">{heading}</h2>
          {description && (
            <p className="mt-4 text-white/60 max-w-2xl mx-auto">{description}</p>
          )}
        </div>
        {diagramImage?.url ? (
          <div className="relative mx-auto max-w-5xl">
            <Image
              src={diagramImage.url}
              alt={diagramImage.alt ?? heading}
              width={diagramImage.width ?? 1200}
              height={diagramImage.height ?? 700}
              className="w-full h-auto rounded-2xl"
            />
          </div>
        ) : nodes && nodes.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {nodes.map((node, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-6 text-center hover:bg-white/10 transition-colors">
                {node.icon?.url && (
                  <Image src={node.icon.url} alt={node.label} width={40} height={40} className="mx-auto mb-3 object-contain" />
                )}
                <h3 className="text-sm font-semibold">{node.label}</h3>
                {node.description && <p className="text-xs text-white/50 mt-1">{node.description}</p>}
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  )
}
