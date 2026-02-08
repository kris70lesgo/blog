const skillCategories = [
  {
    category: "Technical Skills",
    skills: [
      "Python",
      "SQL",
      "C/C++",
      "JavaScript",
      "AI",
      "Machine Learning",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "PyTorch",
      "Next.js",
      "Node.js",
      "Git",
      "Linux",
      "LaTeX",
      "Power BI",
      "Postman",
      "Microsoft Excel"
    ]
  },
  {
    category: "Professional & Policy Skills",
    skills: [
      "AI Governance",
      "Research",
      "AI Safety",
      "AI Ethics",
      "Policy Analysis",
      "Problem Solving",
      "Program Development",
      "Project Management",
      "Leadership"
    ]
  }
]

export function SkillsSection() {
  return (
    <section id="skills" className="w-full py-20 bg-background">
      <div className="max-w-[1060px] mx-auto px-4">
        <div className="space-y-8">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-serif text-foreground text-balance">
              Skills & Expertise
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl">
              A diverse skill set combining technical knowledge, policy expertise, and communication abilities.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {skillCategories.map((category, index) => (
              <div key={index} className="bg-secondary rounded-xl p-6 border border-border">
                <h3 className="text-xl font-semibold text-foreground mb-4">{category.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, i) => (
                    <span key={i} className="px-3 py-1.5 bg-background text-foreground text-sm rounded-lg border border-border">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
