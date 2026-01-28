"use client"

import Image from "next/image"
import { Github, Linkedin, Mail, Twitter } from "lucide-react"

export function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center">
      <div className="space-y-6">
        <div className="relative w-28 h-28 rounded-full overflow-hidden border-2 border-primary/30">
          <Image
            src="/profile.jpg"
            alt="Profile photo"
            fill
            className="object-cover"
            priority
          />
        </div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground text-balance">
          Your Name
        </h1>
        <h2 className="text-xl md:text-2xl font-medium text-primary">
          Mobile App Developer
        </h2>
        <p className="text-muted-foreground max-w-md leading-relaxed">
          I build elegant, high-performance mobile applications for iOS and
          Android. Passionate about creating seamless user experiences and clean
          code.
        </p>

        <div className="flex items-center gap-5 pt-4">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
            aria-label="GitHub"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
            aria-label="Twitter"
          >
            <Twitter className="w-5 h-5" />
          </a>
          <a
            href="mailto:hello@example.com"
            className="text-muted-foreground hover:text-primary transition-colors"
            aria-label="Email"
          >
            <Mail className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  )
}
