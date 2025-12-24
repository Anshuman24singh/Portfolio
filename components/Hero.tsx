"use client"

import { ArrowRight, MessageSquare } from "lucide-react"
import { useState, useEffect } from "react"

interface HeroProps {
  name: string
  tagline: string
  skills: string[]
}

export function Hero({ name, tagline, skills }: HeroProps) {
  const [cursorX, setCursorX] = useState(0)
  const [cursorY, setCursorY] = useState(0)

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setCursorX(e.clientX)
      setCursorY(e.clientY)
    }
    window.addEventListener("mousemove", onMove)
    return () => window.removeEventListener("mousemove", onMove)
  }, [])

  return (
    <section
      className="relative w-full min-h-[72vh] overflow-hidden bg-background pt-24"
      style={
        {
          // subtle interactive glow
          ["--x" as any]: `${cursorX}px`,
          ["--y" as any]: `${cursorY}px`,
          background:
            "radial-gradient(800px 400px at var(--x) var(--y), color-mix(in oklch, var(--foreground) 10%, transparent), transparent)",
        } as React.CSSProperties
      }
    >
      {/* background blobs */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      {/* full-width but comfy paddings */}
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-16">
        <div className="grid gap-10 lg:grid-cols-2 items-center py-10">
          {/* Left: text */}
          <div className="text-center lg:text-left">
            <p className="text-sm sm:text-base text-muted-foreground mb-2">Hi, I’m</p>

            <h1 className="font-bold leading-tight text-4xl sm:text-6xl lg:text-7xl text-foreground mb-4">
              {name}
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-muted-foreground mb-8 max-w-3xl lg:max-w-none mx-auto lg:mx-0">
              {tagline}
            </p>

            <div className="flex flex-wrap gap-2 justify-center lg:justify-start mb-8">
              {skills.map((s) => (
                <span
                  key={s}
                  className="px-3 py-1.5 rounded-xl border border-border/50 bg-background/70 text-sm"
                >
                  {s}
                </span>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-border/60 hover:bg-foreground/5 transition"
              >
                View Projects <ArrowRight className="h-4 w-4" />
              </a>

              {/* Link directly to the chat section */}
              <a
                href="#chat"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-border/60 hover:bg-foreground/5 transition"
              >
                Ask me anything <MessageSquare className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right: avatar/card */}
          <div className="flex justify-center lg:justify-end">
            <div
              className="w-32 h-32 sm:w-40 sm:h-40 lg:w-48 lg:h-48 rounded-full overflow-hidden border border-border/60 bg-black/50"
              style={{
                transform: `translate(${(cursorX - (typeof window !== "undefined" ? window.innerWidth / 2 : 0)) * 0.04
                  }px, ${(cursorY - (typeof window !== "undefined" ? window.innerHeight / 2 : 0)) * 0.04}px)`,
                transition: "transform 100ms linear",
              }}
            >
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-GoAsNMPHrUlptZDfyCD956mJcxpdS8.png"
                alt="Avatar"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
