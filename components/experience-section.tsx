import { Briefcase } from "lucide-react"

const experiences = [
  {
    title: "Co-Founder",
    company: "AI Integrity Foundation (AIF)",
    period: "Nov 2024 – Present",
    description: "Worked on AI privacy and integrity issues, advising individuals affected by AI-enabled harms and contributing to policy-oriented analysis on compute governance and U.S.–China competition.",
    achievements: []
  },
  {
    title: "Co-Founder",
    company: "Student AI Policy Think Tank",
    period: "Nov 2025 – Present",
    description: "Founded a global, student-led AI policy forum providing a structured platform for publishing student writing on AI governance, safety, and development. Designed editorial workflows and facilitated thematic discussions translating student insights into policy-relevant narratives.",
    achievements: []
  },
  {
    title: "Frontend Developer (Contract)",
    company: "CodeCarrot (LogChimp)",
    period: "Jul 2025 – Aug 2025",
    description: "Contributed to an open-source product, implementing pagination and frontend improvements, and supporting developer experience and reliability.",
    achievements: []
  },
  {
    title: "Independent Technical Research",
    company: "",
    period: "",
    description: "Built applied AI systems including LLM-based agents, an AI-assisted browser, and deep-learning models, developing a practical understanding of AI capabilities, limitations, and deployment risks.",
    achievements: []
  }
]

export function ExperienceSection() {
  return (
    <section id="experience" className="w-full py-20 bg-secondary">
      <div className="max-w-[1060px] mx-auto px-4">
        <div className="space-y-12">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-serif text-foreground text-balance">
              Work Experience
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl">
              A selection of roles and initiatives spanning applied AI, open-source software, and AI policy.
            </p>
          </div>

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div key={index} className="bg-background rounded-xl p-8 border border-border hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-secondary rounded-lg">
                    <Briefcase className="w-6 h-6 text-foreground" />
                  </div>
                  <div className="flex-1 space-y-4">
                    <div>
                      <h3 className="text-2xl font-semibold text-foreground">{exp.title}</h3>
                      {(exp.company || exp.period) && (
                        <div className="flex flex-wrap items-center gap-2 mt-2 text-muted-foreground">
                          {exp.company && <span className="font-medium">{exp.company}</span>}
                          {exp.company && exp.period && <span>•</span>}
                          {exp.period && <span>{exp.period}</span>}
                        </div>
                      )}
                    </div>
                    <p className="text-muted-foreground leading-relaxed">{exp.description}</p>
                    {exp.achievements.length > 0 && (
                      <ul className="space-y-2">
                        {exp.achievements.map((achievement, i) => (
                          <li key={i} className="flex items-start gap-2 text-foreground">
                            <span className="text-muted-foreground mt-1">•</span>
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
