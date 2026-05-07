'use client'

import { Button } from '@/components/ui/button'
import { ArrowRight, Github, Linkedin, Mail, Terminal } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { AnimatedProfileImage } from './animated-profile-image'

export function HeroSection() {
  const [displayedText, setDisplayedText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)
  const fullText =
    "const developer = { name: 'Shivam Yadav', role: 'Backend Engineer | Distributed Systems' };";
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [titleWords, setTitleWords] = useState<string[]>([])
  const [roleIndex, setRoleIndex] = useState(0)
  const roles = [
    "Backend Engineer",
    "Scalable Systems",
    "Low-Latency Systems ",
    "Competitive Programmer",
  ];

  useEffect(() => {
    if (currentIndex < fullText.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(prev => prev + fullText[currentIndex])
        setCurrentIndex(prev => prev + 1)
      }, 50)
      return () => clearTimeout(timeout)
    }
  }, [currentIndex])

  useEffect(() => {
    const words = 'Shivam Yadav'.split(' ')
    words.forEach((word, index) => {
      setTimeout(() => {
        setTitleWords(prev => [...prev, word])
      }, index * 300)
    })
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const particles: Array<{
      x: number
      y: number
      vx: number
      vy: number
      size: number
    }> = []

    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 1
      })
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = 'rgba(96, 165, 250, 0.1)'

      particles.forEach(particle => {
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        ctx.fill()

        particle.x += particle.vx
        particle.y += particle.vy

        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1
      })

      particles.forEach((p1, i) => {
        particles.slice(i + 1).forEach(p2 => {
          const dx = p1.x - p2.x
          const dy = p1.y - p2.y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 150) {
            ctx.strokeStyle = `rgba(96, 165, 250, ${0.15 * (1 - distance / 150)})`
            ctx.lineWidth = 0.5
            ctx.beginPath()
            ctx.moveTo(p1.x, p1.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.stroke()
          }
        })
      })

      requestAnimationFrame(animate)
    }

    animate()

    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <canvas ref={canvasRef} className="absolute inset-0 -z-10" />

      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background via-background/95 to-background" />

      <div className="max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Text content */}
          <div className="text-center lg:text-left space-y-8 order-2 lg:order-1">
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 border border-accent/20 rounded-full">
                <Terminal className="h-4 w-4 text-accent" />
                <p className="text-accent font-mono text-sm tracking-wider">
                  {"<Hello, World />"}
                </p>
              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight">
                <span className="text-balance inline-flex flex-wrap gap-x-4 justify-center lg:justify-start">
                  {titleWords.map((word, index) => (
                    <span
                      key={index}
                      className="bg-gradient-to-r from-foreground via-foreground to-accent bg-clip-text text-transparent animate-in fade-in slide-in-from-bottom-8 duration-700"
                      style={{
                        animationDelay: `${index * 200 + 200}ms`,
                        animationFillMode: "backwards",
                      }}
                    >
                      {word.split("").map((char, charIndex) => (
                        <span
                          key={charIndex}
                          className="inline-block hover:scale-125 hover:text-accent transition-all duration-300 cursor-default hover:-translate-y-1"
                          style={{
                            animationName: "bounce-in",
                            animationDuration: "0.6s",
                            animationTimingFunction: "ease-out",
                            animationDelay: `${index * 200 + charIndex * 50 + 200}ms`,
                            animationFillMode: "backwards",
                          }}
                        >
                          {char}
                        </span>
                      ))}
                    </span>
                  ))}
                </span>
              </h1>

              <div className="flex items-center justify-center lg:justify-start min-h-[3rem] sm:min-h-[3.5rem]">
                <h2 className="text-xl sm:text-2xl lg:text-2xl text-muted-foreground font-light animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300 flex items-center flex-wrap justify-center lg:justify-start gap-x-2">
                  <span className="inline-block relative min-w-[280px] sm:min-w-[320px] h-[2rem] sm:h-[2.5rem] lg:h-[3rem]">
                    {roles.map((role, index) => (
                      <span
                        key={index}
                        className={`absolute inset-0 flex items-center justify-center text-accent font-semibold transition-all duration-500 ${
                          index === roleIndex
                            ? "opacity-100 translate-y-0 scale-100"
                            : index < roleIndex
                              ? "opacity-0 -translate-y-4 scale-95"
                              : "opacity-0 translate-y-4 scale-95"
                        }`}
                      >
                        {role.split("").map((char, charIndex) => (
                          <span
                            key={charIndex}
                            className="inline-block"
                            style={
                              index === roleIndex
                                ? {
                                    animationName: "wave",
                                    animationDuration: "0.6s",
                                    animationTimingFunction: "ease-in-out",
                                    animationDelay: `${charIndex * 50}ms`,
                                    animationFillMode: "backwards",
                                  }
                                : undefined
                            }
                          >
                            {char === " " ? "\u00A0" : char}
                          </span>
                        ))}
                      </span>
                    ))}
                  </span>
                  <span className="whitespace-nowrap">
                    | Distributed Systems
                  </span>
                </h2>
              </div>
            </div>

            <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-lg p-4 max-w-2xl mx-auto lg:mx-0 font-mono text-sm sm:text-base text-left animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500">
              <div className="flex items-center gap-2 mb-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-destructive" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
              </div>
              <code className="text-accent">
                {displayedText}
                <span className="animate-pulse">|</span>
              </code>
            </div>

            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto lg:mx-0 text-pretty leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-700">
              {"Building scalable, high-performance systems with a focus on distributed systems, microservices, event-driven architecture, and low-latency backend engineering."
                .split(" ")
                .map((word, index) => (
                  <span
                    key={index}
                    className="inline-block hover:text-accent hover:scale-110 transition-all duration-300 cursor-default mx-1"
                    style={{
                      animationName: "fade-in-up",
                      animationDuration: "0.5s",
                      animationTimingFunction: "ease-out",
                      animationDelay: `${700 + index * 30}ms`,
                      animationFillMode: "backwards",
                    }}
                  >
                    {word}
                  </span>
                ))}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center lg:items-start pt-4 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-1000">
              <Button
                size="lg"
                className="group w-full sm:w-auto relative overflow-hidden"
                onClick={() => scrollToSection("projects")}
              >
                <span className="relative z-10 flex items-center">
                  View Projects
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-accent to-accent/80 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto group hover:border-accent"
                onClick={() => scrollToSection("contact")}
              >
                Contact Me
                <Mail className="ml-2 h-4 w-4 group-hover:rotate-12 transition-transform" />
              </Button>
            </div>

            <div className="flex gap-6 justify-center lg:justify-start pt-8 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-1000">
              <a
                href="https://github.com/Shivam-1827"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-accent transition-all duration-300 hover:scale-110"
              >
                <Github className="h-6 w-6" />
                <span className="sr-only">GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/shivam-yadav-18278652s/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-accent transition-all duration-300 hover:scale-110"
              >
                <Linkedin className="h-6 w-6" />
                <span className="sr-only">LinkedIn</span>
              </a>
              <a
                href="mailto:shivam018860@gmail.com"
                className="text-muted-foreground hover:text-accent transition-all duration-300 hover:scale-110"
              >
                <Mail className="h-6 w-6" />
                <span className="sr-only">Email</span>
              </a>
            </div>
          </div>

          {/* Right side - Animated Profile Image */}
          <div className="flex justify-center items-center order-1 lg:order-2 animate-in fade-in zoom-in duration-1000 delay-200">
            <AnimatedProfileImage size={280} />
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-accent/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1.5 h-2 bg-accent rounded-full animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
}
