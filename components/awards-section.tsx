import { Award } from "lucide-react"

const awards = [
  "Hackathon Winner (3×)",
  "Postman Notebook Challenge Winner",
  "International Youth Math Challenge Olympiad",
  "Tech Olympiad — Gold Medal",
  "$2,500 USD Grant Recipient (Postman)",
  "AI Safety Policy Publication — Campaign for AI Safety",
  "Campus Ambassador — International Model United Nations"
]

export function AwardsSection() {
  return (
    <section id="awards" className="w-full py-20 bg-secondary">
      <div className="max-w-[1060px] mx-auto px-4">
        <div className="space-y-12">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-serif text-foreground text-balance">
              Awards & Honors
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Recognition for contributions to technology policy, AI governance, and international relations research.
            </p>
          </div>

          <div className="bg-background rounded-xl p-8 border border-border">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-secondary rounded-lg">
                <Award className="w-6 h-6 text-foreground" />
              </div>
              <div className="flex-1 space-y-4">
                <ul className="grid md:grid-cols-2 gap-4">
                  {awards.map((award, index) => (
                    <li key={index} className="flex items-start gap-2 text-foreground">
                      <span className="text-muted-foreground mt-1">•</span>
                      <span>{award}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
