'use client'

import { motion } from 'motion/react'
import { ArrowRight, Quote, Star } from 'lucide-react'
import { testimonials } from '@/lib/data'

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 45,
  },

  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
}

export default function Testimonials() {
  return (
    <section className="content-section testimonials-section">

      <motion.div
        className="section-heading testimonials-heading"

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
          ease: [0.22, 1, 0.36, 1] as const,
        }}
      >

        <div>
          <p className="kicker">
            PATIENT STORIES
          </p>

          <h2>
            Trusted by
            <br />
            <em>our patients.</em>
          </h2>
        </div>

        <p className="testimonials-intro">
          Real experiences from people who trusted
          MediCare+ with their healthcare journey.
        </p>

      </motion.div>


      <motion.div
        className="testimonials-grid"

        variants={containerVariants}

        initial="hidden"

        whileInView="show"

        viewport={{
          once: true,
          amount: 0.15,
        }}
      >

        {testimonials.map((testimonial, index) => (
          <motion.article
            key={testimonial.author}
            className="testimonial-card"

            variants={cardVariants}

            whileHover={{
              y: -8,
              scale: 1.015,
            }}

            transition={{
              type: 'spring',
              stiffness: 260,
              damping: 20,
            }}
          >

            <motion.div
              className="testimonial-quote"

              initial={{
                scale: 0,
                rotate: -20,
              }}

              whileInView={{
                scale: 1,
                rotate: 0,
              }}

              viewport={{
                once: true,
              }}

              transition={{
                delay: 0.25 + index * 0.15,
                duration: 0.5,
                type: 'spring',
              }}
            >
              <Quote />
            </motion.div>


            <div className="testimonial-stars">

              {[1, 2, 3, 4, 5].map((star) => (
                <motion.span
                  key={star}

                  initial={{
                    opacity: 0,
                    scale: 0,
                  }}

                  whileInView={{
                    opacity: 1,
                    scale: 1,
                  }}

                  viewport={{
                    once: true,
                  }}

                  transition={{
                    delay:
                      0.35 +
                      index * 0.15 +
                      star * 0.05,
                  }}
                >
                  <Star
                    size={16}
                    fill="currentColor"
                  />
                </motion.span>
              ))}

            </div>


            <p className="testimonial-text">
              “{testimonial.text}”
            </p>


            <div className="testimonial-author">

              <div className="testimonial-avatar">
                {testimonial.author
                  .split(' ')
                  .map((name) => name[0])
                  .join('')
                  .slice(0, 2)}
              </div>

              <div>
                <strong>
                  {testimonial.author}
                </strong>

                <small>
                  Verified Patient
                </small>
              </div>

              <ArrowRight className="testimonial-arrow" />

            </div>

          </motion.article>
        ))}

      </motion.div>

    </section>
  )
}