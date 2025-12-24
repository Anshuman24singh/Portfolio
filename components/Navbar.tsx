"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Home, Menu } from "lucide-react"

interface NavbarProps {
  name: string
}

export function Navbar({ name }: NavbarProps) {
  const [isSticky, setIsSticky] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setIsSticky(window.scrollY > 10)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const closeMobile = () => setOpen(false)

  return (
    <nav
      className={`w-full z-50 transition-all duration-300 ${
        isSticky
          ? "fixed top-0 bg-background/60 backdrop-blur-lg border-b border-border"
          : "relative bg-background"
      }`}
    >
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-16 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="group text-foreground transition-all inline-flex items-center gap-2"
          >
            <div className="p-[6px] rounded-lg border border-border/50 bg-card/30 backdrop-blur-md
                transition-all duration-300 group-hover:border-primary/60 group-hover:shadow-[0_0_15px_rgba(var(--primary-rgb),0.3)]">
              <Home size={18} className="transition-all duration-300 group-hover:rotate-[15deg]" />
            </div>
            <span className="hidden sm:inline text-sm font-medium">{name}</span>
          </Link>

          {/* Desktop links */}
          <div className="hidden sm:flex items-center gap-8">
            {/* nav link style */}
            {[
              { href: "#projects", label: "Projects" },
              { href: "#about", label: "About" },
              { href: "#chat", label: "Ask me anything" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative text-muted-foreground text-sm px-1
                  transition-all duration-300 hover:text-foreground"
              >
                {item.label}
                <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-primary transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}

            {/* Resume button */}
            <a
              href="/resume.pdf"
              className="px-4 py-2 bg-primary/80 rounded-lg text-primary-foreground text-sm font-medium 
                transition-all duration-300 hover:bg-primary hover:shadow-[0_0_15px_rgba(var(--primary-rgb),0.4)]"
            >
              Download Resume
            </a>
          </div>

          {/* Mobile menu toggle */}
          <button
            className="sm:hidden inline-flex items-center justify-center rounded-lg border border-border/60 p-2
              hover:border-primary/60 hover:shadow-[0_0_10px_rgba(var(--primary-rgb),0.3)] transition-all"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
          >
            <Menu size={18} />
          </button>
        </div>

        {/* Mobile dropdown */}
        {open && (
          <div className="sm:hidden mt-3 rounded-xl border border-border/60 bg-background/80 backdrop-blur-xl p-3 space-y-2">
            {[
              { href: "#projects", label: "Projects" },
              { href: "#about", label: "About" },
              { href: "#chat", label: "Ask me anything" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMobile}
                className="block px-3 py-2 rounded-lg text-sm text-muted-foreground
                  transition-all duration-300 hover:bg-foreground/5 hover:text-foreground"
              >
                {item.label}
              </a>
            ))}

            <a
              href="/resume.pdf"
              onClick={closeMobile}
              className="block px-3 py-2 rounded-lg bg-primary text-primary-foreground text-center text-sm font-medium
                transition-all duration-300 hover:bg-primary hover:shadow-[0_0_15px_rgba(var(--primary-rgb),0.4)]"
            >
              Download Resume
            </a>
          </div>
        )}
      </div>
    </nav>
  )
}
