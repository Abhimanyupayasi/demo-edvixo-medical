import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, Clock } from 'lucide-react'
import { blogPosts } from '@/lib/data'

type BlogPageProps = {
  params: Promise<{
    slug: string
  }>
}

export default async function BlogArticlePage({
  params,
}: BlogPageProps) {
  const { slug } = await params

  const post = blogPosts.find(
    (item) => item.slug === slug
  )

  if (!post) {
    notFound()
  }

  return (
    <main className="article-page">
      <article className="article-container">
        <Link
          href="/blogs"
          className="article-back"
        >
          <ArrowLeft size={18} />
          Back to Articles
        </Link>

        <p className="kicker">
          {post.category} / {post.date}
        </p>

        <h1>{post.title}</h1>

        <div className="article-meta">
          <Clock size={18} />
          <span>{post.readTime}</span>
        </div>

        <img
          src={post.image}
          alt={post.title}
          className="article-image"
        />

        <div className="article-content">
          {post.content
            .trim()
            .split('\n\n')
            .map((paragraph, index) => (
              <p key={index}>
                {paragraph.trim()}
              </p>
            ))}
        </div>
      </article>
    </main>
  )
}