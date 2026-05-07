'use client'

import { Card } from '@/components/ui/card'
import { useEffect, useState } from 'react'

interface Skill {
  name: string
  level: number
  color: string
}

export function SkillMeter() {
  const [isVisible, setIsVisible] = useState(false)

  const skills: Skill[] = [
    {
      name: "Distributed Systems",
      level: 90,
      color: "from-cyan-500 to-blue-500",
    },
    {
      name: "Backend Engineering",
      level: 88,
      color: "from-purple-500 to-pink-500",
    },
    {
      name: "Concurrency & Networking",
      level: 84,
      color: "from-orange-500 to-red-500",
    },
    {
      name: "Kafka & RabbitMQ",
      level: 82,
      color: "from-green-500 to-emerald-500",
    },
    {
      name: "Redis & PostgreSQL",
      level: 86,
      color: "from-red-500 to-pink-500",
    },
    { name: "Docker & Linux", level: 80, color: "from-indigo-500 to-blue-500" },
  ];

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 300)
    return () => clearTimeout(timer)
  }, [])

  return (
    <Card className="p-8 space-y-6">
      <h3 className="text-2xl font-bold text-center mb-8">
        Core Engineering Expertise
      </h3>
      {skills.map((skill, index) => (
        <div
          key={skill.name}
          className="space-y-2"
          style={{
            animationDelay: `${index * 100}ms`,
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateX(0)" : "translateX(-20px)",
            transition: `all 0.5s ease ${index * 100}ms`,
          }}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-sm font-semibold">
              {skill.name}
            </span>
            <span className="text-xs text-muted-foreground font-mono">
              {skill.level}%
            </span>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div
              className={`h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000 ease-out relative`}
              style={{
                width: isVisible ? `${skill.level}%` : "0%",
                transitionDelay: `${index * 100}ms`,
              }}
            >
              <div className="absolute inset-0 bg-white/20 animate-pulse" />
            </div>
          </div>
        </div>
      ))}
    </Card>
  );
}
