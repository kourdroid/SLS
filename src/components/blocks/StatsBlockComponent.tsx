import React from 'react'

type StatItem = { value: string; label: string; description?: string | null }

interface StatsBlockProps {
  heading?: string | null
  stats?: StatItem[] | null
  layout?: 'grid' | 'row' | null
}

export function StatsBlockComponent({ heading, stats, layout }: StatsBlockProps) {
  if (!stats || stats.length === 0) return null
  const isRow = layout === 'row'

  return (
    <section className="py-16 bg-white">
      <div className="max-w-[var(--container-max-width)] mx-auto px-6 lg:px-12">
        {heading && (
          <h2 className="text-2xl font-bold text-[#1A1A1A] font-[&#39;Rubik&#39;] text-center mb-12">{heading}</h2>
        )}
        <div className={isRow ? 'flex flex-wrap justify-center gap-8 lg:gap-16' : 'grid grid-cols-2 md:grid-cols-4 gap-8'}>
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-4xl lg:text-5xl font-bold text-[#1A1A1A] font-[&#39;Rubik&#39;]">{stat.value}</div>
              <div className="text-sm font-semibold text-neutral-600 mt-2">{stat.label}</div>
              {stat.description && <div className="text-xs text-neutral-400 mt-1">{stat.description}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
