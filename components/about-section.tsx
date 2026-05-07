'use client'

import { Card } from '@/components/ui/card'
import { Code2, Database, Network, Cpu } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { InteractiveCode } from './interactive-code'

export function AboutSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  const highlights = [
    {
      icon: Network,
      title: "Distributed Systems",
      description:
        "Designing scalable and fault-tolerant backend architectures",
      color: "text-cyan-400",
    },
    {
      icon: Cpu,
      title: "Low-Latency Systems",
      description: "Building high-performance systems optimized for speed",
      color: "text-orange-400",
    },
    {
      icon: Database,
      title: "Event-Driven Design",
      description:
        "Developing asynchronous microservices with Kafka and RabbitMQ",
      color: "text-green-400",
    },
    {
      icon: Code2,
      title: "Scalable Backend",
      description:
        "Engineering reliable APIs, schedulers, and real-time platforms",
      color: "text-purple-400",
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
      id="about"
      className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      <div className="absolute inset-0 -z-10 opacity-5">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-accent rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-accent rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-accent rounded-full" />
      </div>

      <div className="max-w-6xl mx-auto">
        <div
          className={`text-center mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-foreground to-accent bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-accent to-accent/50 mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div
            className={`space-y-6 transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}
          >
            <p className="text-lg leading-relaxed text-muted-foreground">
              I&apos;m a Backend Engineer passionate about building scalable and
              low-latency backend systems that solve complex engineering
              problems. My interests lie in{" "}
              <span className="text-foreground font-semibold">
                distributed systems
              </span>
              ,{" "}
              <span className="text-foreground font-semibold">
                event-driven architectures
              </span>
              , concurrency, and high-performance backend development.
            </p>

            <p className="text-lg leading-relaxed text-muted-foreground">
              I specialize in designing{" "}
              <span className="text-foreground font-semibold">
                microservices
              </span>{" "}
              and real-time platforms focused on scalability, fault tolerance,
              and maintainability. My experience includes building distributed
              payment systems, scheduling engines, AI-powered platforms, and
              high-throughput backend services.
            </p>

            <p className="text-lg leading-relaxed text-muted-foreground">
              My technology stack includes{" "}
              <span className="text-accent font-mono bg-accent/10 px-2 py-0.5 rounded">
                Go
              </span>
              ,{" "}
              <span className="text-accent font-mono bg-accent/10 px-2 py-0.5 rounded">
                C++
              </span>
              ,{" "}
              <span className="text-accent font-mono bg-accent/10 px-2 py-0.5 rounded">
                Kafka
              </span>
              ,{" "}
              <span className="text-accent font-mono bg-accent/10 px-2 py-0.5 rounded">
                Redis
              </span>
              , and{" "}
              <span className="text-accent font-mono bg-accent/10 px-2 py-0.5 rounded">
                PostgreSQL
              </span>
              . I enjoy exploring system design, backend optimization, and
              distributed computing while continuously building production-grade
              systems.
            </p>

            <div className="flex gap-4 pt-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-accent">0-1</div>
                <div className="text-sm text-muted-foreground">Years Exp</div>
              </div>
              <div className="w-px bg-border" />
              <div className="text-center">
                <div className="text-3xl font-bold text-accent">6+</div>
                <div className="text-sm text-muted-foreground">Projects</div>
              </div>
              <div className="w-px bg-border" />
              <div className="text-center">
                <div className="text-3xl font-bold text-accent">10k+</div>
                <div className="text-sm text-muted-foreground">
                  Requests/Day
                </div>
              </div>
            </div>
          </div>

          <div
            className={`grid grid-cols-2 gap-4 transition-all duration-700 delay-400 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}
          >
            {highlights.map((item, index) => (
              <Card
                key={index}
                className="p-6 hover:border-accent transition-all duration-300 group hover:shadow-lg hover:shadow-accent/20 hover:-translate-y-1"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-accent/5 rounded-lg blur-xl group-hover:bg-accent/10 transition-all duration-300" />
                  <item.icon
                    className={`h-8 w-8 ${item.color} mb-4 group-hover:scale-110 transition-transform duration-300 relative z-10`}
                  />
                </div>
                <h3 className="font-semibold mb-2 group-hover:text-accent transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </Card>
            ))}
          </div>
        </div>

        {/* Interactive Code Demo */}
        <div
          className={`mt-20 transition-all duration-700 delay-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <h3 className="text-2xl font-bold text-center mb-8">
            Try Out Interactive Code
          </h3>
          <InteractiveCode />
        </div>
      </div>
    </section>
  );
}
