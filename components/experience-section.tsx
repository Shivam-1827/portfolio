'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Briefcase, Calendar } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

export function ExperienceSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const experiences = [
    {
      title: "Software Developer Intern",
      company: "Raja Software Labs",
      period: "Jan 2026 - May 2025",
      location: "Pune, India",
      description:
        "Built AI-powered backend systems focused on automated coding assessments, real-time evaluation, and scalable platform workflows.",
      achievements: [
        "Built an AI coding platform reducing manual evaluation effort by 70%",
        "Automated test generation with 30+ edge cases and plagiarism detection",
        "Improved candidate screening efficiency by 50% with real-time analytics",
      ],
      tags: ["Node.js", "PostgreSQL", "Redis", "Docker", "Ollama", "React"],
    },

    {
      title: "Backend Engineer",
      company: "StayAccom",
      period: "Aug 2025 - Dec 2025",
      location: "Remote",
      description:
        "Engineered distributed backend systems for a scalable hotel booking and payment platform.",
      achievements: [
        "Integrated pricing, booking, and secure payment workflows",
        "Reduced API latency by 45% and improved booking success by 35%",
        "Built scalable caching and search pipelines with 99.9% availability",
      ],
      tags: [
        "Node.js",
        "Redis",
        "Elasticsearch",
        "Docker",
        "AWS",
        "Payment Systems",
      ],
    },

    {
      title: "Software Developer Intern",
      company: "Symphony Fintech Solutions",
      period: "May 2025 - Jul 2025",
      location: "Mumbai, India",
      description:
        "Worked on high-performance backend systems, networking, and low-latency TCP communication infrastructure.",
      achievements: [
        "Built a non-blocking C++ TCP server supporting 10,000+ connections",
        "Implemented heartbeat monitoring and message queuing pipelines",
        "Improved system reliability by 35% and reduced latency by 40%",
      ],
      tags: ["C++", "Boost.Asio", "RabbitMQ", "TCP/IP", "Concurrency", "C#"],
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
    <section ref={sectionRef} id="experience" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-muted/30 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-0 w-1/2 h-1/2 bg-gradient-to-br from-accent/5 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-foreground to-accent bg-clip-text text-transparent">
            Experience
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-accent to-accent/50 mx-auto rounded-full" />
        </div>

        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent via-accent/50 to-transparent hidden sm:block" />

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div 
                key={index}
                className={`relative transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
                }`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <div className="absolute left-8 top-8 w-4 h-4 bg-accent rounded-full border-4 border-background hidden sm:block z-10 animate-pulse" 
                     style={{ animationDelay: `${index * 200}ms` }} 
                />
                
                <Card className="sm:ml-20 p-6 sm:p-8 hover:border-accent transition-all duration-300 hover:shadow-xl hover:shadow-accent/10 group">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Briefcase className="h-5 w-5 text-accent" />
                        <h3 className="text-xl font-bold group-hover:text-accent transition-colors">
                          {exp.title}
                        </h3>
                      </div>
                      <p className="text-lg text-foreground font-semibold">{exp.company}</p>
                      <p className="text-sm text-muted-foreground">{exp.location}</p>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground bg-accent/10 px-3 py-1.5 rounded-full border border-accent/20">
                      <Calendar className="h-4 w-4 text-accent" />
                      <span className="text-sm font-mono">{exp.period}</span>
                    </div>
                  </div>

                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {exp.description}
                  </p>

                  <div className="space-y-2 mb-4">
                    {exp.achievements.map((achievement, i) => (
                      <div 
                        key={i} 
                        className="flex items-start gap-2 group-hover:translate-x-1 transition-transform duration-300"
                        style={{ transitionDelay: `${i * 50}ms` }}
                      >
                        <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0" />
                        <p className="text-sm text-muted-foreground leading-relaxed">{achievement}</p>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2 pt-4 border-t border-border/50">
                    {exp.tags.map((tag, tagIndex) => (
                      <Badge 
                        key={tagIndex} 
                        variant="outline" 
                        className="font-mono text-xs hover:bg-accent/10 hover:border-accent transition-all duration-300"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
