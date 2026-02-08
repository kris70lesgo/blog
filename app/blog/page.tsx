import { Header } from "@/components/header"
import { Card } from "@/components/ui/card"
import { Calendar, Clock, ArrowRight } from "lucide-react"
import Link from "next/link"
import { blogPosts } from "@/lib/blog-data"

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-[#f7f5f3]">
      <Header />
      <main>
        <section className="w-full py-20 bg-[#f7f5f3]">
          <div className="max-w-[1060px] mx-auto px-4">
            <div className="space-y-6 max-w-3xl">
              <h1 className="text-5xl md:text-6xl font-serif text-[#37322f] leading-tight text-balance">
                Insights on AI Policy & Governance
              </h1>
              <p className="text-xl text-[#37322f]/70 leading-relaxed">
                Analysis on compute governance, export controls, strategic competition,
                and the policy mechanisms shaping frontier AI development.
              </p>
            </div>
          </div>
        </section>

        <section className="w-full py-20 bg-white">
          <div className="max-w-[1060px] mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-8">
              {blogPosts.map((post) => (
                <Link key={post.id} href={`/blog/${post.id}`}>
                  <Card className="overflow-hidden border-[#37322f]/10 hover:shadow-lg transition-all hover:-translate-y-1 bg-white h-full">
                    <div className="p-6 space-y-4">
                      <div className="flex items-center gap-3 text-sm">
                        <span className="px-3 py-1 bg-[#f7f5f3] text-[#37322f] rounded-full font-medium">
                          {post.category}
                        </span>
                        <div className="flex items-center gap-2 text-[#37322f]/60">
                          <Calendar className="w-4 h-4" />
                          <span>{post.date}</span>
                        </div>
                      </div>
                      <h2 className="text-2xl font-semibold text-[#37322f] leading-tight hover:text-[#37322f]/70 transition-colors">
                        {post.title}
                      </h2>
                      <p className="text-[#37322f]/70 leading-relaxed">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center justify-between pt-2">
                        <div className="flex items-center gap-2 text-sm text-[#37322f]/60">
                          <Clock className="w-4 h-4" />
                          <span>{post.readTime}</span>
                        </div>
                        <div className="flex items-center gap-2 text-[#37322f] font-medium">
                          <span>Read more</span>
                          <ArrowRight className="w-4 h-4" />
                        </div>
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
