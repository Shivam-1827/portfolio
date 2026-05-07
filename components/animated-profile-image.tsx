"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

interface AnimatedProfileImageProps {
  src?: string;
  alt?: string;
  size?: number;
}

export function AnimatedProfileImage({
  src = "/myImage.jpeg",
  alt = "Profile Picture",
  size = 250,
}: AnimatedProfileImageProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [particles, setParticles] = useState<
    Array<{ top: number; left: number; delay: number; duration: number }>
  >([]);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Generate particles on client side to avoid hydration mismatch
    setParticles(
      Array.from({ length: 6 }, (_, i) => ({
        top: 20 + Math.random() * 60,
        left: 20 + Math.random() * 60,
        delay: i * 0.5,
        duration: 3 + Math.random() * 2,
      })),
    );
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!imageRef.current) return;

      const rect = imageRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const deltaX = (e.clientX - centerX) / (rect.width / 2);
      const deltaY = (e.clientY - centerY) / (rect.height / 2);

      setMousePosition({ x: deltaX * 15, y: deltaY * 15 });
    };

    if (isHovered) {
      window.addEventListener("mousemove", handleMouseMove);
    } else {
      setMousePosition({ x: 0, y: 0 });
    }

    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [isHovered]);

  return (
    <div className="relative inline-block animate-float">
      <div
        ref={imageRef}
        className="relative group cursor-pointer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{
          width: size,
          height: size,
          transform: `perspective(1000px) rotateX(${-mousePosition.y}deg) rotateY(${mousePosition.x}deg) scale(${isHovered ? 1.1 : 1})`,
          transition: isHovered
            ? "transform 0.1s ease-out"
            : "transform 0.3s ease-out",
        }}
      >
        {/* Rotating gradient border */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-accent via-blue-500 to-purple-500 animate-spin-slow" />

        {/* Pulsing glow effect */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-accent/50 via-blue-500/50 to-purple-500/50 blur-xl animate-pulse" />

        {/* Inner white border */}
        <div className="absolute inset-1 rounded-full bg-background" />

        {/* Image container */}
        <div className="absolute inset-2 rounded-full overflow-hidden border-2 border-accent/20">
          <div className="relative w-full h-full bg-gradient-to-br from-accent/10 to-purple-500/10">
            {src !== "/profile-placeholder.jpg" ? (
              <Image
                src={src}
                alt={alt}
                fill
                className="object-cover"
                priority
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-accent/20 to-purple-500/20">
                <svg
                  className="w-1/2 h-1/2 text-accent/40"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                </svg>
              </div>
            )}
          </div>
        </div>

        {/* Hover glow overlay */}
        <div
          className="absolute inset-0 rounded-full bg-gradient-to-r from-accent/0 via-accent/30 to-accent/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: `radial-gradient(circle at ${50 + mousePosition.x * 2}% ${50 + mousePosition.y * 2}%, rgba(96, 165, 250, 0.3), transparent 70%)`,
          }}
        />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {particles.map((particle, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-accent/60 rounded-full animate-float-particle"
            style={{
              top: `${particle.top}%`,
              left: `${particle.left}%`,
              animationDelay: `${particle.delay}s`,
              animationDuration: `${particle.duration}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
