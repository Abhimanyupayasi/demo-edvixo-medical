import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { services } from '@/lib/data'

export default function Services() {
  return (
    <section className="content-section services">
      <div className="section-heading">
        <div>
          <p className="kicker">
            OUR MEDICAL SERVICES
          </p>

          <h2>
            Advanced healthcare
            <br />
            <em>services</em>
          </h2>
        </div>

        <p>
          Comprehensive medical care delivered with
          precision, compassion and expertise.
        </p>
      </div>

      <div className="service-grid">
        {services.map((service) => {
          const Icon = service.icon

          return (
            <article
              className="service-card"
              key={service.title}
            >
              <span className="service-icon">
                <Icon />
              </span>

              <h3>{service.title}</h3>

              <p>{service.description}</p>

              <Link href="/services">
                Learn More
                <ArrowRight />
              </Link>
            </article>
          )
        })}
      </div>
    </section>
  )
}