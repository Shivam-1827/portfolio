'use client'

import { useEffect, useState } from 'react'

export function CursorFollower() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isPointer, setIsPointer] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY })
      setIsVisible(true)
      
      const target = e.target as HTMLElement
      setIsPointer(
        window.getComputedStyle(target).cursor === 'pointer' ||
        target.tagName === 'A' ||
        target.tagName === 'BUTTON'
      )
    }

    const handleMouseLeave = () => {
      setIsVisible(false)
    }

    window.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  return (
    <>
      {/* Outer ring */}
      <div
        className={`hidden md:block fixed top-0 left-0 pointer-events-none z-50 transition-all duration-300 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          transform: `translate(${position.x}px, ${position.y}px)`,
        }}
      >
        <div
          className={`relative -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ${
            isPointer ? 'scale-150' : 'scale-100'
          }`}
        >
          <div className="w-8 h-8 border-2 border-accent/50 rounded-full" />
          <div className="absolute inset-0 w-8 h-8 border-2 border-accent/30 rounded-full animate-ping" />
        </div>
      </div>

      {/* Inner dot */}
      <div
        className={`hidden md:block fixed top-0 left-0 pointer-events-none z-50 transition-all duration-100 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          transform: `translate(${position.x}px, ${position.y}px)`,
        }}
      >
        <div
          className={`relative -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-accent rounded-full transition-all duration-300 ${
            isPointer ? 'scale-0' : 'scale-100'
          }`}
        />
      </div>
    </>
  )
}
