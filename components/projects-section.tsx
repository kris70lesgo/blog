import { ExternalLink, Github } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

const projects = [
  {
    title: "Unified AI-Powered Desktop Browser",
    status: "Completed",
    description: "Architected an LLM-driven agentic browser control system that converts natural-language instructions into validated browser actions with domain whitelisting and rate limiting, achieving >92% correct action execution accuracy across 150+ manual command test cases.",
    image: "/browsers.png",
    tags: ["AI", "LLM", "Browser"],
    link: "#",
    github: "https://github.com/kris70lesgo/Browser"
  },
  {
    title: "QuantumEdge",
    status: "Completed",
    description: "A sophisticated AI-powered algorithmic trading system that combines cutting-edge sentiment analysis, technical analysis, risk management, and portfolio optimization — all inside an interactive real-time dashboard.",
    image: "/quantshot.png",
    tags: ["AI", "Trading", "Dashboard"],
    link: "https://quantumedge.streamlit.app/",
    github: "https://github.com/kris70lesgo/QuantumEdge"
  },
  {
    title: "SpaceX Falcon Lander Prediction",
    status: "Completed",
    description: "ML system predicting Falcon 9 landing success with 83.3% accuracy. Analyzed 100+ launch records, benchmarked multiple models, and identified factors increasing recovery rates by 35%.",
    image: "/spacex.png",
    tags: ["ML", "Scikit-learn", "Geospatial"],
    link: "#",
    github: "#"
  },
  {
    title: "Dendritic Optimization — Fashion-MNIST",
    status: "Completed",
    description: "Applied Perforated AI's Dendritic Optimization to a CNN on Fashion-MNIST, improving validation accuracy from 92.84% (baseline) to 93.70% with ~12% remaining error reduction. Used W&B sweeps to find optimal dendrite configurations across 116 epochs.",
    image: "/PAI.png",
    tags: ["PyTorch", "AI Research", "Optimization"],
    link: "https://github.com/PerforatedAI/PerforatedAI/pull/43",
    github: "https://github.com/PerforatedAI/PerforatedAI/pull/43"
  }
]

export function ProjectsSection() {
  return (
    <section id="projects" className="w-full py-20 bg-background">
      <div className="max-w-[1060px] mx-auto px-4">
        <div className="space-y-12">
          <div className="space-y-2">
            <p className="text-sm font-medium tracking-wide text-muted-foreground uppercase">
              Featured
            </p>
            <h2 className="text-4xl md:text-5xl font-serif italic text-foreground inline-block border-b-2 border-dashed border-foreground/30 pb-1">
              Projects
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="group space-y-4">
                <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-secondary/50 border border-border">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-serif italic text-foreground">
                      {project.title}
                    </h3>
                    <div className="flex items-center gap-2 shrink-0 ml-4">
                      {project.link && project.link !== "#" && (
                        <Link
                          href={project.link}
                          target="_blank"
                          className="p-1.5 rounded-md hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </Link>
                      )}
                      {project.github && project.github !== "#" && (
                        <Link
                          href={project.github}
                          target="_blank"
                          className="p-1.5 rounded-md hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
                        >
                          <Github className="w-4 h-4" />
                        </Link>
                      )}
                    </div>
                  </div>

                  <p className="text-sm font-medium text-muted-foreground">
                    {project.status}
                  </p>

                  <p className="text-muted-foreground leading-relaxed text-[15px]">
                    {project.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
