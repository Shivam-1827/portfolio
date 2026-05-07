'use client'

import { Card } from '@/components/ui/card'
import { Trophy, Award, BookOpen, Code } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

export function AchievementsSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const achievements = [
    {
      icon: Trophy,
      title: "Competitive Programming",
      items: [
        "1700+ rating on LeetCode",
        "Codeforces Pupil",
        "Solved 1500+ DSA problems",
      ],
      color: "text-yellow-400",
      bgGradient: "from-yellow-500/10 to-orange-500/10",
    },

    {
      icon: Code,
      title: "Backend Engineering",
      items: [
        "Built distributed payment systems",
        "Designed low-latency schedulers",
        "Engineered scalable microservices",
      ],
      color: "text-blue-400",
      bgGradient: "from-blue-500/10 to-cyan-500/10",
    },

    {
      icon: Award,
      title: "System Design",
      items: [
        "Event-driven architectures",
        "Concurrency & fault tolerance",
        "High-throughput backend systems",
      ],
      color: "text-green-400",
      bgGradient: "from-green-500/10 to-emerald-500/10",
    },

    {
      icon: BookOpen,
      title: "Technical Expertise",
      items: [
        "Distributed systems",
        "Real-time communication",
        "Scalable backend platforms",
      ],
      color: "text-purple-400",
      bgGradient: "from-purple-500/10 to-pink-500/10",
    },
  ];
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="achievements" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(96,165,250,0.05),transparent_50%)]" />
      </div>

      <div className="max-w-6xl mx-auto">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-foreground to-accent bg-clip-text text-transparent">
            Achievements & Recognition
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-accent to-accent/50 mx-auto rounded-full" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((achievement, index) => (
            <Card 
              key={index}
              className={`p-6 transition-all duration-500 group cursor-default relative overflow-hidden ${
                hoveredIndex === index 
                  ? 'border-accent shadow-2xl shadow-accent/20 scale-105' 
                  : 'hover:border-accent/50'
              } ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ 
                transitionDelay: `${index * 100}ms`,
                animationDelay: `${index * 100}ms`
              }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${achievement.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div className="relative z-10">
                <div className="mb-6 relative">
                  <div className="absolute inset-0 bg-accent/5 rounded-full blur-xl group-hover:bg-accent/20 transition-all duration-500" />
                  <div className={`w-16 h-16 rounded-full bg-gradient-to-br from-accent/10 to-accent/5 flex items-center justify-center group-hover:scale-110 transition-transform duration-500 relative`}>
                    <achievement.icon className={`h-8 w-8 ${achievement.color} group-hover:rotate-12 transition-transform duration-500`} />
                  </div>
                </div>

                <h3 className="text-lg font-bold mb-4 group-hover:text-accent transition-colors duration-300">
                  {achievement.title}
                </h3>

                <ul className="space-y-3">
                  {achievement.items.map((item, itemIndex) => (
                    <li 
                      key={itemIndex} 
                      className="text-sm text-muted-foreground flex items-start gap-2 group-hover:translate-x-1 transition-transform duration-300"
                      style={{ transitionDelay: `${itemIndex * 50}ms` }}
                    >
                      <span className={`w-1.5 h-1.5 ${achievement.color} rounded-full mt-1.5 flex-shrink-0`} />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-accent/5 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </Card>
          ))}
        </div>

        <div className={`mt-12 text-center transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="inline-flex items-center gap-2 bg-accent/10 border border-accent/20 rounded-full px-6 py-3">
            <Trophy className="h-5 w-5 text-accent" />
            <p className="text-sm font-medium text-foreground">
              Driven by passion for excellence and continuous learning
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
