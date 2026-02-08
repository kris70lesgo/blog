import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, ArrowRight, BookOpen } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

const featuredPosts = [
  {
    id: "ai-governance-challenges-2024",
    title: "The State of AI Governance in 2024: Challenges and Opportunities",
    excerpt: "As artificial intelligence systems become more powerful and pervasive, the need for effective governance frameworks has never been more urgent.",
    category: "AI Policy",
    date: "January 15, 2024",
    readTime: "8 min read",
    image: "/blog-ai-governance.jpg"
  },
  {
    id: "tech-competition-us-china",
    title: "Technology Competition Between the US and China",
    excerpt: "The technological rivalry between the United States and China is reshaping the global order in semiconductors, AI, and quantum computing.",
    category: "Geopolitics",
    date: "January 8, 2024",
    readTime: "12 min read",
    image: "/blog-us-china-tech.jpg"
  },
  {
    id: "ethical-frameworks-autonomous-weapons",
    title: "Ethical Frameworks for Autonomous Weapons Systems",
    excerpt: "The development of lethal autonomous weapons systems raises profound ethical and legal questions about the future of warfare.",
    category: "AI Policy",
    date: "December 20, 2023",
    readTime: "10 min read",
    image: "/blog-autonomous-weapons.jpg"
  }
]

export function BlogPreviewSection() {
  return (
    <section id="blog" className="w-full py-20 bg-white">
      <div className="max-w-[1060px] mx-auto px-4">
        <div className="space-y-12">
          <div className="flex items-end justify-between">
            <div className="space-y-4 max-w-2xl">
              <div className="flex items-center gap-2 text-[#37322f]/60">
                <BookOpen className="w-5 h-5" />
                <span className="font-medium">Latest Insights</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-serif text-[#37322f] text-balance">
                Research & Analysis
              </h2>
              <p className="text-lg text-[#37322f]/70">
                Exploring the intersection of AI policy, governance, and geopolitics through research and commentary.
              </p>
            </div>
            <Link href="/blog" className="hidden md:block">
              <Button variant="outline" className="gap-2 bg-transparent border-[#37322f]/20 text-[#37322f] hover:bg-[#f7f5f3]">
                View All Articles
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {featuredPosts.map((post) => (
              <Link key={post.id} href={`/blog/${post.id}`}>
                <Card className="overflow-hidden border-[#37322f]/10 hover:shadow-lg transition-all hover:-translate-y-1 bg-[#f7f5f3] h-full">
                  <div className="relative h-48 bg-white">
                    <Image
                      src={post.image || "/placeholder.svg"}
                      alt={post.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6 space-y-4">
                    <div className="flex items-center gap-3 text-sm">
                      <span className="px-3 py-1 bg-white text-[#37322f] rounded-full font-medium text-xs">
                        {post.category}
                      </span>
                      <div className="flex items-center gap-2 text-[#37322f]/60">
                        <Clock className="w-3 h-3" />
                        <span className="text-xs">{post.readTime}</span>
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold text-[#37322f] leading-tight hover:text-[#37322f]/70 transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-[#37322f]/70 leading-relaxed text-sm line-clamp-3">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center gap-2 text-[#37322f] font-medium pt-2">
                      <span className="text-sm">Read more</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>

          <div className="flex justify-center md:hidden">
            <Link href="/blog">
              <Button variant="outline" className="gap-2 bg-transparent border-[#37322f]/20 text-[#37322f] hover:bg-[#f7f5f3]">
                View All Articles
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
