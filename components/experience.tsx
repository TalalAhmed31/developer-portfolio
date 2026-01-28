import { ExternalLink } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface ExperienceItem {
  period: string
  title: string
  company: string
  companyUrl?: string
  description: string
  technologies: string[]
}

const experiences: ExperienceItem[] = [
  {
    period: "2023 — Present",
    title: "Senior Mobile Developer",
    company: "TechCorp Inc",
    companyUrl: "https://example.com",
    description:
      "Lead mobile development for flagship applications serving millions of users. Architect and implement new features, mentor junior developers, and establish best practices for the mobile team.",
    technologies: ["React Native", "TypeScript", "Redux", "Firebase"],
  },
  {
    period: "2021 — 2023",
    title: "Mobile Developer",
    company: "StartupXYZ",
    companyUrl: "https://example.com",
    description:
      "Built and maintained cross-platform mobile applications from scratch. Collaborated with design and backend teams to deliver polished products on tight deadlines.",
    technologies: ["Flutter", "Dart", "REST APIs", "GraphQL"],
  },
  {
    period: "2019 — 2021",
    title: "Junior iOS Developer",
    company: "App Studio",
    companyUrl: "https://example.com",
    description:
      "Developed native iOS applications using Swift and UIKit. Participated in code reviews, implemented unit tests, and contributed to the company's internal component library.",
    technologies: ["Swift", "UIKit", "Core Data", "XCTest"],
  },
]

export function Experience() {
  return (
    <section id="experience" className="py-24">
      <h2 className="text-sm uppercase tracking-widest text-primary mb-12 flex items-center gap-4">
        <span className="w-8 h-px bg-primary" />
        Experience
      </h2>

      <div className="space-y-12">
        {experiences.map((exp, index) => (
          <div
            key={index}
            className="group grid md:grid-cols-[140px_1fr] gap-4 md:gap-8"
          >
            <div className="text-sm text-muted-foreground">{exp.period}</div>
            <div className="space-y-3">
              <h3 className="text-foreground font-medium">
                {exp.title} ·{" "}
                {exp.companyUrl ? (
                  <a
                    href={exp.companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline inline-flex items-center gap-1"
                  >
                    {exp.company}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ) : (
                  <span className="text-primary">{exp.company}</span>
                )}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {exp.description}
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {exp.technologies.map((tech) => (
                  <Badge
                    key={tech}
                    variant="secondary"
                    className="text-xs bg-primary/10 text-primary border-0 hover:bg-primary/20"
                  >
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
