'use client'

import React, { useEffect, useState } from 'react'

interface NavbarFrameProps {
  children: React.ReactNode
}

export function NavbarFrame({ children }: NavbarFrameProps) {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const updateScrolledState = () => {
      setIsScrolled(window.scrollY > 24)
    }

    updateScrolledState()
    window.addEventListener('scroll', updateScrolledState, { passive: true })

    return () => {
      window.removeEventListener('scroll', updateScrolledState)
    }
  }, [])

  return (
    <header
      className={[
        'fixed z-50 transition-all duration-300 ease-out',
        isScrolled
          ? 'top-4 left-1/2 w-[calc(100%-2rem)] max-w-[var(--container-max-width)] -translate-x-1/2 rounded-xl border border-white/20 bg-[#1A1A1A]/55 shadow-2xl shadow-black/20 backdrop-blur-xl'
          : 'top-0 left-0 w-full border-b border-white/10 bg-transparent',
      ].join(' ')}
    >
      {children}
    </header>
  )
}
