'use client'

import { useEffect, useState } from 'react'

interface Shape {
  id: number
  x: number
  y: number
  size: number
  speedX: number
  speedY: number
  rotation: number
  rotationSpeed: number
}

export function FloatingShapes() {
  const [shapes, setShapes] = useState<Shape[]>([])
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    // Initialize shapes
    const initialShapes: Shape[] = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 40 + Math.random() * 80,
      speedX: (Math.random() - 0.5) * 0.5,
      speedY: (Math.random() - 0.5) * 0.5,
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 2,
    }))
    setShapes(initialShapes)

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      })
    }

    window.addEventListener('mousemove', handleMouseMove)

    // Animate shapes
    const interval = setInterval(() => {
      setShapes(prevShapes =>
        prevShapes.map(shape => {
          let newX = shape.x + shape.speedX
          let newY = shape.y + shape.speedY
          let newSpeedX = shape.speedX
          let newSpeedY = shape.speedY

          // Bounce off edges
          if (newX <= 0 || newX >= 100) newSpeedX = -shape.speedX
          if (newY <= 0 || newY >= 100) newSpeedY = -shape.speedY

          // Keep in bounds
          newX = Math.max(0, Math.min(100, newX))
          newY = Math.max(0, Math.min(100, newY))

          return {
            ...shape,
            x: newX,
            y: newY,
            speedX: newSpeedX,
            speedY: newSpeedY,
            rotation: shape.rotation + shape.rotationSpeed,
          }
        })
      )
    }, 50)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      clearInterval(interval)
    }
  }, [])

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {shapes.map((shape, index) => {
        // Calculate distance from mouse
        const dx = mousePosition.x - shape.x
        const dy = mousePosition.y - shape.y
        const distance = Math.sqrt(dx * dx + dy * dy)
        const scale = Math.max(0.5, 1 - distance / 100)

        return (
          <div
            key={shape.id}
            className="absolute transition-all duration-300 ease-out"
            style={{
              left: `${shape.x}%`,
              top: `${shape.y}%`,
              width: `${shape.size}px`,
              height: `${shape.size}px`,
              transform: `translate(-50%, -50%) rotate(${shape.rotation}deg) scale(${scale})`,
            }}
          >
            {index % 3 === 0 ? (
              <div className="w-full h-full bg-gradient-to-br from-accent/5 to-accent/10 rounded-full blur-xl" />
            ) : index % 3 === 1 ? (
              <div className="w-full h-full bg-gradient-to-br from-blue-500/5 to-cyan-500/10 rounded-lg blur-xl" />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-purple-500/5 to-pink-500/10 blur-xl"
                   style={{ clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)' }} />
            )}
          </div>
        )
      })}
    </div>
  )
}
