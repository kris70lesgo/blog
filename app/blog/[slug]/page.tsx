import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, ArrowLeft, Share2 } from "lucide-react"
import Link from "next/link"
import { blogPosts, getBlogPost } from "@/lib/blog-data"
import { notFound } from "next/navigation"

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.id }))
}

function renderMarkdown(content: string) {
  const lines = content.split("\n")
  const elements: React.ReactNode[] = []
  let listItems: string[] = []
  let key = 0

  const flushList = () => {
    if (listItems.length > 0) {
      elements.push(
        <ul key={key++} className="space-y-2 my-6 pl-6">
          {listItems.map((item, i) => (
            <li key={i} className="text-[#37322f] leading-relaxed list-disc">
              <span dangerouslySetInnerHTML={{ __html: formatInline(item) }} />
            </li>
          ))}
        </ul>
      )
      listItems = []
    }
  }

  const formatInline = (text: string) => {
    return text
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g, '<em>$1</em>')
  }

  for (const line of lines) {
    const trimmed = line.trim()

    if (trimmed.startsWith("## ")) {
      flushList()
      elements.push(
        <h2 key={key++} className="text-3xl font-serif text-[#37322f] mt-12 mb-6">
          {trimmed.slice(3)}
        </h2>
      )
    } else if (trimmed.startsWith("- ")) {
      listItems.push(trimmed.slice(2))
    } else if (trimmed === "") {
      flushList()
    } else {
      flushList()
      elements.push(
        <p
          key={key++}
          className="text-[#37322f] leading-relaxed mb-6"
          dangerouslySetInnerHTML={{ __html: formatInline(trimmed) }}
        />
      )
    }
  }
  flushList()

  return elements
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getBlogPost(slug)

  if (!post) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <article className="w-full py-20">
          <div className="max-w-4xl mx-auto px-4">
            <Link href="/blog" className="inline-flex items-center gap-2 text-[#37322f]/60 hover:text-[#37322f] mb-8 transition-colors">
              <ArrowLeft className="w-4 h-4" />
              Back to Blog
            </Link>

            <div className="space-y-8">
              <div className="space-y-6">
                <div className="flex flex-wrap items-center gap-3 text-sm">
                  <span className="px-3 py-1 bg-[#f7f5f3] text-[#37322f] rounded-full font-medium">
                    {post.category}
                  </span>
                  <div className="flex items-center gap-2 text-[#37322f]/60">
                    <Calendar className="w-4 h-4" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#37322f]/60">
                    <Clock className="w-4 h-4" />
                    <span>{post.readTime}</span>
                  </div>
                </div>

                <h1 className="text-4xl md:text-5xl font-serif text-[#37322f] leading-tight text-balance">
                  {post.title}
                </h1>

                <div className="flex items-center justify-between pt-4 pb-8 border-b border-[#37322f]/10">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-[#f7f5f3] rounded-full" />
                    <div>
                      <p className="font-medium text-[#37322f]">Agastya Khati</p>
                      <p className="text-sm text-[#37322f]/60">AI Policy & Governance</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="prose prose-lg max-w-none">
                {renderMarkdown(post.content)}
              </div>

              <div className="pt-8 border-t border-[#37322f]/10">
                <Link href="/blog">
                  <Button variant="outline" className="gap-2 bg-transparent border-[#37322f]/20 text-[#37322f] hover:bg-[#f7f5f3]">
                    <ArrowLeft className="w-4 h-4" />
                    Back to all articles
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </article>
      </main>
    </div>
  )
}
