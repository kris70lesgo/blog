import { Users } from "lucide-react"

const leadership = [
  {
    role: "Founder & President",
    organization: "Sahayaks",
    period: "Nov 2022 - Mar 2024",
    description: "Founded youth-led NGO supporting underserved communities during COVID-19 through food drives, tree-planting, and sustainability initiatives."
  },
  {
    role: "Founder",
    organization: "Saving-Souls",
    period: "Jan 2023 - Jan 2024",
    description: "Founded organization supporting community health during dengue outbreak through blood donation drives and mosquito-control initiatives."
  },

]

export function LeadershipSection() {
  return (
    <section id="leadership" className="w-full py-20 bg-background">
      <div className="max-w-[1060px] mx-auto px-4">
        <div className="space-y-12">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-serif text-foreground text-balance">
              Leadership & Service
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Committed to community service, humanitarian work, and environmental sustainability through leadership roles and volunteer initiatives.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {leadership.map((item, index) => (
              <div key={index} className="bg-secondary rounded-xl p-6 border border-border hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-background rounded-lg">
                    <Users className="w-6 h-6 text-foreground" />
                  </div>
                  <div className="flex-1 space-y-2">
                    <h3 className="text-xl font-semibold text-foreground">{item.role}</h3>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span className="font-medium">{item.organization}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{item.period}</p>
                    <p className="text-muted-foreground leading-relaxed pt-2">{item.description}</p>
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
