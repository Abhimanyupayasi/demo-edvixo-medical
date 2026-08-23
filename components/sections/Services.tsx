'use client'

import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { services } from '@/lib/data'

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
}

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 45,
    scale: 0.96,
  },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
}

export default function Services() {
  return (
    <section className="content-section services-section">

      {/* Section Heading */}

      <motion.div
        className="section-heading"
        initial={{
          opacity: 0,
          y: 35,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
          amount: 0.2,
        }}
        transition={{
          duration: 0.7,
        }}
      >
        <div>
          <p className="kicker">
            OUR MEDICAL SERVICES
          </p>

          <h2>
            Complete care.
            <br />
            <em>One trusted place.</em>
          </h2>
        </div>

        <Link
          href="/services"
          className="section-link"
        >
          View All Services
          <ArrowRight />
        </Link>
      </motion.div>


      {/* Service Cards */}

      <motion.div
        className="service-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{
          once: true,
          amount: 0.12,
        }}
      >

        {services.map((service) => {
          const Icon = service.icon

          return (
            <motion.article
              key={service.title}
              className="service-card"
              variants={cardVariants}

              whileHover={{
                y: -8,
                scale: 1.015,
              }}

              transition={{
                type: 'spring',
                stiffness: 280,
                damping: 20,
              }}
            >

              {/* Icon */}

              <motion.div
                className="service-icon"

                whileHover={{
                  scale: 1.15,
                  rotate: 5,
                }}

                transition={{
                  type: 'spring',
                  stiffness: 350,
                  damping: 15,
                }}
              >
                <Icon />
              </motion.div>


              {/* Content */}

              <h3>
                {service.title}
              </h3>

              <p>
                {service.description}
              </p>


              {/* Arrow */}

              <motion.div
                className="service-arrow"

                initial={{
                  opacity: 0.6,
                  x: 0,
                }}

                whileHover={{
                  opacity: 1,
                  x: 5,
                }}
              >
                <ArrowRight />
              </motion.div>

            </motion.article>
          )
        })}

      </motion.div>

    </section>
  )
}