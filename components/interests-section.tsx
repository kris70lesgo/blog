import { Globe, Users } from "lucide-react"

const interests = [
  {
    icon: Globe,
    title: "Geopolitics & Technology Policy",
    description: "I closely follow global geopolitics and technology policy, with a particular interest in great-power competition, international governance mechanisms, and how states adapt to emerging technologies."
  },
  {
    icon: Users,
    title: "Civic Engagement & Institution-Building",
    description: "I care deeply about civic engagement and community-driven initiatives, which has shaped my interest in institution-building and public-interest technology governance."
  }
]

export function InterestsSection() {
  return (
    <section id="interests" className="w-full py-20 bg-secondary">
      <div className="max-w-[1060px] mx-auto px-4">
        <div className="space-y-12">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-serif text-foreground text-balance">
              Other Interests
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Beyond my formal work, interests that shape my perspective on technology and governance.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {interests.map((interest, index) => {
              const Icon = interest.icon
              return (
                <div key={index} className="bg-background rounded-xl p-8 border border-border hover:shadow-lg transition-shadow">
                  <div className="space-y-4">
                    <div className="p-4 bg-secondary rounded-lg inline-block">
                      <Icon className="w-8 h-8 text-foreground" />
                    </div>
                    <h3 className="text-2xl font-semibold text-foreground">{interest.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{interest.description}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
