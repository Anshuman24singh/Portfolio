"use client"

import { useRef, useState } from "react"
import Reveal from "@/components/Reveal"

type ProjectCardProps = {
  title: string
  year: number
  pitch: string
  stack: string[]
  links?: { demo?: string; repo?: string }
}

export function ProjectCard({ title, year, pitch, stack, links }: ProjectCardProps) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [style, setStyle] = useState<React.CSSProperties>({})

  function onMove(e: React.MouseEvent) {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    const rotateX = (py - 0.5) * -8  // tilt up/down
    const rotateY = (px - 0.5) * 10  // tilt left/right

    setStyle({
      transform: `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(0)`,
    })
  }

  function onLeave() {
    setStyle({ transform: `perspective(900px) rotateX(0deg) rotateY(0deg)` })
  }

  return (
    <Reveal>
      <div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className="rounded-2xl border border-border/60 bg-card/40 backdrop-blur-sm p-5 transition-transform duration-200 will-change-transform"
        style={style}
      >
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-semibold">{title}</h3>
          <span className="text-xs rounded-lg border border-border/60 px-2 py-0.5">{year}</span>
        </div>

        <p className="text-sm text-muted-foreground mb-3">{pitch}</p>

        <div className="flex flex-wrap gap-2 mb-4">
          {stack.map((s) => (
            <span key={s} className="text-xs rounded-lg border border-border/60 bg-background/60 px-2 py-1">
              {s}
            </span>
          ))}
        </div>

        <div className="flex gap-2">
          {links?.demo && (
            <a
              href={links.demo}
              target="_blank"
              className="rounded-xl border border-border/60 px-3 py-2 text-sm hover:bg-foreground/5 transition"
            >
              Demo
            </a>
          )}
          {links?.repo && (
            <a
              href={links.repo}
              target="_blank"
              className="rounded-xl border border-border/60 px-3 py-2 text-sm hover:bg-foreground/5 transition"
            >
              Code
            </a>
          )}
        </div>
      </div>
    </Reveal>
  )
}
