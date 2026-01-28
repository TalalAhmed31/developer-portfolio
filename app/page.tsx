import { Navigation } from "@/components/navigation"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Skills } from "@/components/skills"
import { Experience } from "@/components/experience"
import { Education } from "@/components/education"
import { Projects } from "@/components/projects"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <>
      <Navigation />
      <main className="max-w-4xl mx-auto px-6 lg:px-8 pt-20">
        <div className="lg:grid lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          {/* Left Column - Sticky on Desktop */}
          <div className="lg:sticky lg:top-20 lg:h-[calc(100vh-5rem)] lg:flex lg:flex-col lg:justify-between lg:py-24">
            <Hero />
          </div>

          {/* Right Column - Scrollable Content */}
          <div>
            <About />
            <Skills />
            <Experience />
            <Education />
            <Projects />
          </div>
        </div>
        <Footer />
      </main>
    </>
  )
}
