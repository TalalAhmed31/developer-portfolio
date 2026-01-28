"use client"

import { ExternalLink, Github, Smartphone } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface Project {
  title: string
  description: string
  image: string
  technologies: string[]
  platform: "iOS" | "Android" | "Cross-platform"
  appStoreUrl?: string
  playStoreUrl?: string
  githubUrl?: string
}

const projects: Project[] = [
  {
    title: "FinTrack",
    description:
      "A personal finance management app that helps users track expenses, set budgets, and visualize spending patterns with beautiful charts and insights.",
    image: "/projects/fintrack.jpg",
    technologies: ["React Native", "TypeScript", "Firebase", "D3.js"],
    platform: "Cross-platform",
    appStoreUrl: "#",
    playStoreUrl: "#",
  },
  {
    title: "FitPulse",
    description:
      "Health and fitness tracking application with workout plans, progress tracking, and integration with wearable devices for real-time health monitoring.",
    image: "/projects/fitpulse.jpg",
    technologies: ["Swift", "SwiftUI", "HealthKit", "CoreML"],
    platform: "iOS",
    appStoreUrl: "#",
    githubUrl: "#",
  },
  {
    title: "QuickNotes",
    description:
      "A minimalist note-taking app with rich text editing, cloud sync, and offline support. Features include tags, folders, and powerful search capabilities.",
    image: "/projects/quicknotes.jpg",
    technologies: ["Flutter", "Dart", "SQLite", "Cloud Firestore"],
    platform: "Cross-platform",
    appStoreUrl: "#",
    playStoreUrl: "#",
    githubUrl: "#",
  },
  {
    title: "CityGuide",
    description:
      "Travel companion app featuring curated city guides, offline maps, local recommendations, and AR-powered landmark recognition.",
    image: "/projects/cityguide.jpg",
    technologies: ["Kotlin", "Jetpack Compose", "Google Maps SDK", "ARCore"],
    platform: "Android",
    playStoreUrl: "#",
  },
]

function PhoneMockup({ image, title }: { image: string; title: string }) {
  return (
    <div className="relative mx-auto w-[180px] h-[360px] bg-card rounded-[2.5rem] p-2 shadow-xl border border-border">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-6 bg-card rounded-b-2xl" />
      <div className="w-full h-full rounded-[2rem] bg-secondary overflow-hidden flex items-center justify-center">
        <div className="text-center p-4">
          <Smartphone className="w-12 h-12 mx-auto text-primary/40 mb-3" />
          <p className="text-xs text-muted-foreground">{title}</p>
        </div>
      </div>
    </div>
  )
}

function PlatformBadge({ platform }: { platform: Project["platform"] }) {
  const colors = {
    iOS: "bg-blue-500/10 text-blue-400",
    Android: "bg-green-500/10 text-green-400",
    "Cross-platform": "bg-primary/10 text-primary",
  }

  return (
    <span className={`text-xs px-2 py-1 rounded-full ${colors[platform]}`}>
      {platform}
    </span>
  )
}

export function Projects() {
  return (
    <section id="projects" className="py-24">
      <h2 className="text-sm uppercase tracking-widest text-primary mb-12 flex items-center gap-4">
        <span className="w-8 h-px bg-primary" />
        Projects
      </h2>

      <div className="space-y-16">
        {projects.map((project, index) => (
          <div
            key={index}
            className="group grid lg:grid-cols-[280px_1fr] gap-8 items-center"
          >
            <div className="order-2 lg:order-1">
              <PhoneMockup image={project.image} title={project.title} />
            </div>

            <div className="order-1 lg:order-2 space-y-4">
              <div className="flex items-center gap-3">
                <h3 className="text-xl font-semibold text-foreground">
                  {project.title}
                </h3>
                <PlatformBadge platform={project.platform} />
              </div>

              <p className="text-muted-foreground leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <Badge
                    key={tech}
                    variant="secondary"
                    className="text-xs bg-secondary text-muted-foreground border-0"
                  >
                    {tech}
                  </Badge>
                ))}
              </div>

              <div className="flex items-center gap-4 pt-2">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                    aria-label={`View ${project.title} on GitHub`}
                  >
                    <Github className="w-5 h-5" />
                  </a>
                )}
                {project.appStoreUrl && (
                  <a
                    href={project.appStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-1.5 text-sm"
                    aria-label={`View ${project.title} on App Store`}
                  >
                    <ExternalLink className="w-4 h-4" />
                    App Store
                  </a>
                )}
                {project.playStoreUrl && (
                  <a
                    href={project.playStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-1.5 text-sm"
                    aria-label={`View ${project.title} on Play Store`}
                  >
                    <ExternalLink className="w-4 h-4" />
                    Play Store
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
