import { Button } from "@/components/ui/button"
import { Mail, Linkedin, Twitter, Github } from "lucide-react"
import Link from "next/link"

export function ContactSection() {
  return (
    <section id="contact" className="w-full py-20 bg-secondary">
      <div className="max-w-[1060px] mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-serif text-foreground text-balance">
              Let's Connect
            </h2>
            <p className="text-lg text-muted-foreground">
              I'm always interested in discussing AI policy, geopolitics, technology governance, 
              or potential collaboration opportunities. Feel free to reach out.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" className="bg-foreground text-background hover:bg-foreground/90">
              <Link href="mailto:fukutsu07@gmail.com" className="flex items-center gap-2">
                <Mail className="w-5 h-5" />
                Email Me
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-foreground text-foreground hover:bg-foreground hover:text-background bg-transparent">
              <Link href="https://www.linkedin.com/in/agk25k/" target="_blank" className="flex items-center gap-2">
                <Linkedin className="w-5 h-5" />
                LinkedIn
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-foreground text-foreground hover:bg-foreground hover:text-background bg-transparent">
              <Link href="https://github.com/kris70lesgo" target="_blank" className="flex items-center gap-2">
                <Github className="w-5 h-5" />
                GitHub
              </Link>
            </Button>
          </div>

          <div className="pt-8 text-sm text-muted-foreground">
            <p>Computer Science Student | AI Policy, Governance & National Security</p>
          </div>
        </div>
      </div>
    </section>
  )
}
