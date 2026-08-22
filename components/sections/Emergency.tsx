import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { blogPosts } from '@/lib/data'

export default function Blog() {
  return (
    <section className="content-section blog-section">
      <div className="section-heading">
        <div>
          <p className="kicker">
            HEALTH TIPS &amp; LATEST UPDATES
          </p>

          <h2>
            Knowledge for
            <br />
            <em>better living.</em>
          </h2>
        </div>
      </div>

      <div className="blog-grid">
        {blogPosts.map((post, index) => (
          <article
            className="blog-card"
            key={post.slug}
          >
            <div
              className={`blog-image blog-${index}`}
            >
              <img
                src={post.image}
                alt={post.title}
              />
            </div>

            <p className="kicker">
              {post.category} / {post.date}
            </p>

            <h3>{post.title}</h3>

            <p>
              {post.excerpt}
            </p>

            <Link href={`/blogs/${post.slug}`}>
              Read Article
              <ArrowRight />
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}