'use client'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Mail, MessageSquare, Github, Linkedin, Send } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

export function ContactSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)
  const sectionRef = useRef<HTMLElement>(null)

  const contactMethods = [
    {
      icon: Mail,
      title: "Email",
      value: "shivam018860@gmail.com",
      href: "mailto:shivam018860@gmail.com",
      description: "Send me an email anytime",
      color: "text-blue-400",
      bgGradient: "from-blue-500/10 to-cyan-500/10",
    },
    {
      icon: Linkedin,
      title: "LinkedIn",
      value: "/in/shivam-yadav-18278652s",
      href: "https://www.linkedin.com/in/shivam-yadav-18278652s/",
      description: "Let's connect professionally",
      color: "text-blue-600",
      bgGradient: "from-blue-600/10 to-blue-400/10",
    },
    {
      icon: Github,
      title: "GitHub",
      value: "@Shivam-1827",
      href: "https://github.com/Shivam-1827",
      description: "Check out my code",
      color: "text-purple-400",
      bgGradient: "from-purple-500/10 to-pink-500/10",
    },
    {
      icon: MessageSquare,
      title: "Twitter",
      value: "@yourusername",
      href: "https://twitter.com/yourusername",
      description: "Follow for tech insights",
      color: "text-cyan-400",
      bgGradient: "from-cyan-500/10 to-blue-500/10",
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
      id="contact"
      className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-muted/30 relative overflow-hidden"
    >
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-accent/10 to-transparent rounded-full blur-3xl animate-pulse" />
      </div>

      <div className="max-w-5xl mx-auto">
        <div
          className={`text-center mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-foreground to-accent bg-clip-text text-transparent">
            Get In Touch
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-accent to-accent/50 mx-auto mb-4 rounded-full" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            I&apos;m always excited to collaborate on backend engineering,
            distributed systems, and scalable platform development
            opportunities.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {contactMethods.map((method, index) => (
            <Card
              key={index}
              className={`p-6 transition-all duration-500 group cursor-pointer relative overflow-hidden ${
                hoveredCard === index
                  ? "border-accent shadow-xl shadow-accent/20 scale-105"
                  : "hover:border-accent/50"
              } ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{
                transitionDelay: `${index * 100}ms`,
                animationDelay: `${index * 100}ms`,
              }}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <a
                href={method.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${method.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />

                <div className="relative z-10">
                  <div className="mb-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent/10 to-accent/5 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                      <method.icon
                        className={`h-6 w-6 ${method.color} group-hover:rotate-12 transition-transform duration-500`}
                      />
                    </div>
                  </div>

                  <h3 className="font-bold mb-1 group-hover:text-accent transition-colors duration-300">
                    {method.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mb-2">
                    {method.description}
                  </p>
                  <p className="text-sm font-mono text-accent truncate">
                    {method.value}
                  </p>
                </div>
              </a>
            </Card>
          ))}
        </div>

        <Card
          className={`p-8 sm:p-12 text-center relative overflow-hidden transition-all duration-700 delay-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent" />

          <div className="relative z-10">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 border border-accent/20 mb-6 animate-pulse">
              <Send className="h-8 w-8 text-accent" />
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold mb-4">
              Let&apos;s Build Something Amazing Together
            </h3>

            <p className="text-muted-foreground mb-8 max-w-xl mx-auto text-pretty">
              Whether it&apos;s backend engineering, distributed systems, or
              scalable platform development, I&apos;m always open to meaningful
              discussions and exciting opportunities.
            </p>

            <Button
              size="lg"
              className="group relative overflow-hidden"
              asChild
            >
              <a href="mailto:shivam018860@gmail.com">
                <span className="relative z-10 flex items-center">
                  Send Message
                  <Mail className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-accent to-accent/80 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </a>
            </Button>
          </div>
        </Card>
      </div>
    </section>
  );
}
