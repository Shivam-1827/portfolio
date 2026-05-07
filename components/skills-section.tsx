'use client'

import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { useEffect, useRef, useState } from 'react'
import { SkillMeter } from './skill-meter'

export function SkillsSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null)

  const skillCategories = [
    {
      category: "Languages",
      icon: "{ }",
      skills: ["Go", "C++", "C", "JavaScript", "TypeScript", "SQL"],
    },
    {
      category: "Backend Systems",
      icon: "⚡",
      skills: [
        "Microservices",
        "REST APIs",
        "gRPC",
        "WebSockets",
        "GraphQL",
        "API Gateway",
      ],
    },
    {
      category: "Distributed Systems",
      icon: "🔧",
      skills: [
        "Kafka",
        "RabbitMQ",
        "Redis",
        "PostgreSQL",
        "Event-Driven Architecture",
        "Concurrency",
      ],
    },
    {
      category: "Infrastructure",
      icon: "🚀",
      skills: ["Docker", "Linux", "AWS", "CI/CD", "Prometheus", "Scalability"],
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
    <section
      ref={sectionRef}
      id="skills"
      className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-muted/30 relative overflow-hidden"
    >
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-accent/5 rounded-full blur-3xl animate-pulse delay-700" />
      </div>

      <div className="max-w-6xl mx-auto">
        <div
          className={`text-center mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-foreground to-accent bg-clip-text text-transparent">
            Skills & Technologies
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-accent to-accent/50 mx-auto rounded-full" />
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Building scalable backend systems, distributed architectures, and
            low-latency platforms.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {skillCategories.map((category, index) => (
            <Card
              key={index}
              className={`p-6 sm:p-8 hover:shadow-xl hover:shadow-accent/10 transition-all duration-500 hover:-translate-y-2 border-border/50 hover:border-accent/50 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{
                transitionDelay: `${index * 150}ms`,
                animationDelay: `${index * 150}ms`,
              }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="text-3xl">{category.icon}</div>
                <h3 className="text-xl font-semibold bg-gradient-to-r from-accent to-accent/70 bg-clip-text text-transparent">
                  {category.category}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <Badge
                    key={skillIndex}
                    variant="secondary"
                    className={`px-3 py-1.5 text-sm font-mono transition-all duration-300 cursor-default ${
                      hoveredSkill === skill
                        ? "bg-accent text-accent-foreground scale-110 shadow-lg shadow-accent/20"
                        : "hover:bg-accent/20 hover:scale-105"
                    }`}
                    onMouseEnter={() => setHoveredSkill(skill)}
                    onMouseLeave={() => setHoveredSkill(null)}
                    style={{
                      animationDelay: `${index * 150 + skillIndex * 50}ms`,
                    }}
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>

        <div
          className={`mt-12 transition-all duration-700 delay-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <SkillMeter />
        </div>

        <div
          className={`mt-8 text-center transition-all duration-700 delay-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <p className="text-muted-foreground italic">
            Always learning, always growing
          </p>
        </div>
      </div>
    </section>
  );
}
