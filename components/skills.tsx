import {
  Smartphone,
  Code2,
  Database,
  Cloud,
  Palette,
  GitBranch,
} from "lucide-react"

const skillCategories = [
  {
    title: "Mobile Development",
    icon: Smartphone,
    skills: ["React Native", "Flutter", "Swift", "Kotlin", "SwiftUI", "Jetpack Compose"],
  },
  {
    title: "Languages",
    icon: Code2,
    skills: ["TypeScript", "JavaScript", "Dart", "Python", "Java", "Objective-C"],
  },
  {
    title: "Backend & APIs",
    icon: Database,
    skills: ["Node.js", "Firebase", "GraphQL", "REST APIs", "PostgreSQL", "MongoDB"],
  },
  {
    title: "Cloud & DevOps",
    icon: Cloud,
    skills: ["AWS", "Google Cloud", "App Store Connect", "Play Console", "CI/CD", "Fastlane"],
  },
  {
    title: "UI/UX",
    icon: Palette,
    skills: ["Figma", "Adobe XD", "Responsive Design", "Animations", "Accessibility"],
  },
  {
    title: "Tools & Workflow",
    icon: GitBranch,
    skills: ["Git", "Xcode", "Android Studio", "VS Code", "Jira", "Agile/Scrum"],
  },
]

export function Skills() {
  return (
    <section id="skills" className="py-24">
      <h2 className="text-sm font-semibold uppercase tracking-widest text-primary mb-8">
        Skills
      </h2>

      <div className="grid gap-6 sm:grid-cols-2">
        {skillCategories.map((category) => (
          <div
            key={category.title}
            className="group p-5 rounded-lg bg-secondary/30 border border-border hover:border-primary/30 transition-colors"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-md bg-primary/10 text-primary">
                <category.icon className="w-4 h-4" />
              </div>
              <h3 className="font-medium text-foreground">{category.title}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className="text-xs px-2.5 py-1 rounded-full bg-muted text-muted-foreground"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
