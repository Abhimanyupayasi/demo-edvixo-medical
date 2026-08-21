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
        {blogPosts.map((title, index) => (
          <article
            className="blog-card"
            key={title}
          >
            <div
              className={`blog-image blog-${index}`}
            >
              <img
                src="/health-blog.png"
                alt=""
              />
            </div>

            <p className="kicker">
              HEALTH GUIDE / 06.08.26
            </p>

            <h3>{title}</h3>

            <p>
              Simple, practical guidance to help you make
              informed choices for your health.
            </p>

            <Link href="/blog">
              Read Article
              <ArrowRight />
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}