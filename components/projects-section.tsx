'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ExternalLink, Github } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

export function ProjectsSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)
  const sectionRef = useRef<HTMLElement>(null)

  const projects = [
    {
      title: "SchedulrX",
      description:
        "Low-latency distributed CPU scheduling platform supporting 6 scheduling algorithms with sub-ms latency and 10,000+ tasks/sec throughput.",
      tech: ["Go", "C++17", "Redis", "PostgreSQL", "Prometheus", "Docker"],
      highlights: [
        "SMP work-stealing scheduler",
        "Adaptive burst prediction",
        "Concurrent execution pipelines",
      ],
      github: "https://github.com/Shivam-1827/Schedulrx",
      demo: null,
      gradient: "from-cyan-500/10 to-blue-500/10",
    },

    {
      title: "Payment Engine",
      description:
        "Fault-tolerant distributed payment system with event-driven processing, exactly-once handling, and strongly consistent ledger architecture.",
      tech: ["Go", "C++", "Kafka", "PostgreSQL", "Redis", "Docker"],
      highlights: [
        "Exactly-once semantics",
        "ACID-compliant ledger",
        "Idempotent event processing",
      ],
      github: "https://github.com/Shivam-1827/payment-processing-engine",
      demo: null,
      gradient: "from-orange-500/10 to-red-500/10",
    },

    {
      title: "Worksy",
      description:
        "Multimodal RAG platform for semantic search, transcription, and real-time collaboration using event-driven microservices.",
      tech: [
        "Node.js",
        "PostgreSQL",
        "RabbitMQ",
        "Redis",
        "Pinecone",
        "Docker",
      ],
      highlights: [
        "Semantic search pipelines",
        "Real-time WebSocket updates",
        "Event-driven microservices",
      ],
      github: "https://github.com/Shivam-1827/Worksy",
      demo: null,
      gradient: "from-purple-500/10 to-pink-500/10",
    },

    {
      title: "StratosMesh",
      description:
        "AI-powered data ingestion platform using schema inference and parallel analytics pipelines for real-time processing.",
      tech: ["Node.js", "TypeScript", "gRPC", "RabbitMQ", "Redis", "Docker"],
      highlights: [
        "AI schema inference",
        "Parallel worker pipelines",
        "Custom API gateway",
      ],
      github: "https://github.com/Shivam-1827/Stratosmesh",
      demo: null,
      gradient: "from-green-500/10 to-emerald-500/10",
    },

    {
      title: "ChatSphere",
      description:
        "Real-time communication platform with temporary chat rooms, live messaging, and AI-powered conversation summarization.",
      tech: ["React", "Node.js", "WebSocket", "TypeScript", "Tailwind CSS"],
      highlights: [
        "Real-time messaging",
        "Dynamic room lifecycle",
        "AI conversation summaries",
      ],
      github: "https://github.com/Shivam-1827/ChatSphere",
      demo: null,
      gradient: "from-indigo-500/10 to-blue-500/10",
    },

    {
      title: "SoulScript",
      description:
        "Full-stack AI-powered blogging platform with responsive design, Gemini-based comment generation, and RESTful APIs.",
      tech: ["React", "Node.js", "MongoDB", "Tailwind CSS", "Gemini AI"],
      highlights: [
        "AI-generated responses",
        "RESTful API architecture",
        "Responsive full-stack UI",
      ],
      github: "https://github.com/Shivam-1827/SoulScript",
      demo: null,
      gradient: "from-pink-500/10 to-rose-500/10",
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
      id="projects"
      className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      <div className="absolute inset-0 -z-10 opacity-30">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-r from-accent/20 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-l from-accent/20 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto">
        <div
          className={`text-center mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-foreground to-accent bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-accent to-accent/50 mx-auto mb-4 rounded-full" />
          <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
            A selection of projects showcasing expertise in distributed systems,
            scalable backend platforms, and event-driven architectures.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <Card
              key={index}
              className={`p-6 sm:p-8 transition-all duration-500 group flex flex-col relative overflow-hidden border-border/50 ${
                hoveredProject === index
                  ? "border-accent shadow-2xl shadow-accent/20 scale-[1.02]"
                  : "hover:border-accent/50"
              } ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{
                transitionDelay: `${index * 150}ms`,
                animationDelay: `${index * 150}ms`,
              }}
              onMouseEnter={() => setHoveredProject(index)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              />

              <div className="relative z-10 flex-1">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-bold group-hover:text-accent transition-colors duration-300">
                    {project.title}
                  </h3>
                  <div className="flex gap-2">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-accent transition-colors"
                      >
                        <Github className="h-5 w-5" />
                      </a>
                    )}
                  </div>
                </div>

                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="mb-4 bg-card/50 backdrop-blur-sm rounded-lg p-4 border border-border/50">
                  <h4 className="text-sm font-semibold mb-2 text-accent flex items-center gap-2">
                    <div className="w-1 h-4 bg-accent rounded-full" />
                    Architecture Highlights
                  </h4>
                  <ul className="space-y-1.5">
                    {project.highlights.map((highlight, i) => (
                      <li
                        key={i}
                        className="text-sm text-muted-foreground flex items-center gap-2 group-hover:translate-x-1 transition-transform duration-300"
                        style={{ transitionDelay: `${i * 50}ms` }}
                      >
                        <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, techIndex) => (
                    <Badge
                      key={techIndex}
                      variant="outline"
                      className="font-mono text-xs hover:bg-accent/10 hover:border-accent transition-all duration-300"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="relative z-10 flex gap-3 pt-4 border-t border-border/50">
                {project.github && (
                  <Button
                    variant="outline"
                    size="sm"
                    asChild
                    className="flex-1 group-hover:border-accent transition-colors"
                  >
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="mr-2 h-4 w-4" />
                      Code
                    </a>
                  </Button>
                )}
                {project.demo && (
                  <Button size="sm" asChild className="flex-1">
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Demo
                    </a>
                  </Button>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
