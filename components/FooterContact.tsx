"use client"

import { Mail, Github, Linkedin } from "lucide-react"

export function FooterContact() {
  return (
    <footer className="w-full bg-card border-t border-border">
      {/* ✅ Full width — removed max-w-6xl and mx-auto */}
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-16 py-12">

        {/* Contact Section */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-foreground mb-6">Get in touch</h3>

          <div className="flex flex-wrap gap-6">
            {/* Email */}
            <a
              href="mailto:anshumansinghs044@.com"
              className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
            >
              <Mail size={20} />
              <span>Mail</span>
            </a>

            {/* GitHub */}
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
            >
              <Github size={20} />
              <span>GitHub</span>
            </a>

            {/* LinkedIn */}
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
            >
              <Linkedin size={20} />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        {/* Footer bottom */}
        <div className="pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
