export function About() {
  return (
    <section id="about" className="py-24">
      <h2 className="text-sm uppercase tracking-widest text-primary mb-8 flex items-center gap-4">
        <span className="w-8 h-px bg-primary" />
        About
      </h2>

      <div className="space-y-6 text-muted-foreground leading-relaxed">
        <p>
          I&apos;m a mobile developer passionate about crafting pixel-perfect,
          high-performance applications that users love. My focus lies at the
          intersection of design and engineering, creating experiences that not
          only look great but are meticulously built for performance and
          usability.
        </p>
        <p>
          Currently, I specialize in building cross-platform mobile applications
          using <span className="text-foreground font-medium">React Native</span>{" "}
          and <span className="text-foreground font-medium">Flutter</span>, as
          well as native iOS development with{" "}
          <span className="text-foreground font-medium">Swift</span>. I&apos;ve
          had the opportunity to develop apps across various industries, from{" "}
          <span className="text-foreground font-medium">fintech startups</span>{" "}
          to{" "}
          <span className="text-foreground font-medium">
            enterprise solutions
          </span>
          .
        </p>
        <p>
          When I&apos;m not coding, you&apos;ll find me exploring new
          technologies, contributing to open-source projects, or enjoying a good
          cup of coffee while reading about the latest mobile development
          trends.
        </p>
      </div>
    </section>
  )
}
