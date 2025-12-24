"use client"

import { Navbar } from "@/components/Navbar"
import { Hero } from "@/components/Hero"
import ChatWidget from "@/components/ChatWidget"
import { ProjectCard } from "@/components/ProjectCard"
import { FooterContact } from "@/components/FooterContact"
import { projects } from "@/data/projects"
import Reveal from "@/components/Reveal"

export default function Home() {
  const portfolioName = "Anshuman Singh"
  const portfolioTagline =
    "Full-stack developer crafting efficient, reliable, and user-friendly web applications"

  // ✅ Simplified & professional skill set (as you requested)
  const skills = [
    "Python",
    "Java",
    "C",
    "SQL",
    "JavaScript",
    "HTML",
    "CSS",
    "DSA",
    "Django",
    "FastAPI",
    "SQLite",
    "MySQL",
    "React",
    "Git",
    "REST API",
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar name={portfolioName} />
      <Hero name={portfolioName} tagline={portfolioTagline} skills={skills} />

      {/* Projects */}
      <section
        id="projects"
        className="w-full px-4 sm:px-6 lg:px-10 xl:px-16 py-16 bg-background"
      >
        <Reveal>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-10 text-balance">
            Featured Projects
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={i * 0.08}>
              <ProjectCard {...project} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* About */}
      <section
        id="about"
        className="w-full px-4 sm:px-6 lg:px-10 xl:px-16 py-16 bg-card/30"
      >
        <Reveal>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6 text-balance">
            About Me
          </h2>
        </Reveal>
        <Reveal delay={0.06}>
          <div className="space-y-4">
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              I'm a full-stack developer with a strong foundation in Python,
              Java, and web technologies. I specialize in backend frameworks
              like Django and FastAPI, while also crafting responsive frontends
              using React.
            </p>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              I enjoy solving algorithmic challenges (DSA) and building
              practical solutions that combine clean architecture, strong
              database design, and seamless user experience.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Chat Section */}
      <section
        id="chat"
        className="w-full px-4 sm:px-6 lg:px-10 xl:px-16 py-16"
      >
        <Reveal>
          <ChatWidget />
        </Reveal>
      </section>

      <FooterContact />
    </div>
  )
}
