import { GraduationCap } from "lucide-react"

interface EducationItem {
  period: string
  degree: string
  institution: string
  description?: string
}

const educations: EducationItem[] = [
  {
    period: "2015 — 2019",
    degree: "Bachelor of Science in Computer Science",
    institution: "State University",
    description:
      "Focused on software engineering, algorithms, and mobile computing. Graduated with honors and completed a capstone project on cross-platform mobile development.",
  },
  {
    period: "2020",
    degree: "iOS Development Certification",
    institution: "Apple Developer Academy",
    description:
      "Intensive program covering Swift, SwiftUI, and iOS app architecture. Built and published an app to the App Store as part of the curriculum.",
  },
]

export function Education() {
  return (
    <section id="education" className="py-24">
      <h2 className="text-sm uppercase tracking-widest text-primary mb-12 flex items-center gap-4">
        <span className="w-8 h-px bg-primary" />
        Education
      </h2>

      <div className="space-y-12">
        {educations.map((edu, index) => (
          <div
            key={index}
            className="group grid md:grid-cols-[140px_1fr] gap-4 md:gap-8"
          >
            <div className="text-sm text-muted-foreground">{edu.period}</div>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-primary/10 text-primary mt-0.5">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-foreground font-medium">{edu.degree}</h3>
                  <p className="text-primary text-sm">{edu.institution}</p>
                </div>
              </div>
              {edu.description && (
                <p className="text-muted-foreground text-sm leading-relaxed md:pl-11">
                  {edu.description}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
