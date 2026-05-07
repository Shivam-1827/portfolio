'use client'

import { Moon, Sun } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useEffect, useState } from 'react'

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    const root = document.documentElement
    if (isDark) {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }, [isDark])

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setIsDark(!isDark)}
      className="relative group"
    >
      <Sun className={`h-5 w-5 transition-all duration-300 ${
        isDark 
          ? 'rotate-0 scale-100' 
          : 'rotate-90 scale-0'
      }`} />
      <Moon className={`h-5 w-5 absolute transition-all duration-300 ${
        isDark 
          ? 'rotate-90 scale-0' 
          : 'rotate-0 scale-100'
      }`} />
      <span className="sr-only">Toggle theme</span>
    </Button>
  )
}
