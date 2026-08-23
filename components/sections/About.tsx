'use client'

import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function About() {
  return (
    <section className="content-section about-section">

      <motion.div
        className="section-intro"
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
            ABOUT MEDICARE+
          </p>

          <h2>
            Healthcare with
            <br />
            <em>heart and purpose.</em>
          </h2>
        </div>

        <Link
          href="/about"
          className="section-link"
        >
          Learn More
          <ArrowRight />
        </Link>
      </motion.div>


      <div className="about-grid">

        {/* IMAGE */}

        <motion.div
          className="image-frame"

          initial={{
            opacity: 0,
            x: -60,
            scale: 0.95,
          }}

          whileInView={{
            opacity: 1,
            x: 0,
            scale: 1,
          }}

          viewport={{
            once: true,
            amount: 0.2,
          }}

          transition={{
            duration: 0.9,
            ease: [0.22, 1, 0.36, 1] as const,
          }}

          whileHover={{
            scale: 1.015,
          }}
        >
          <motion.img
            src="/care-team.png"
            alt="MediCare healthcare team"

            initial={{
              scale: 1.08,
            }}

            whileInView={{
              scale: 1,
            }}

            viewport={{
              once: true,
            }}

            transition={{
              duration: 1.2,
              ease: 'easeOut',
            }}

            whileHover={{
              scale: 1.05,
            }}
          />
        </motion.div>


        {/* CONTENT */}

        <motion.div
          className="about-content"

          initial="hidden"
          whileInView="show"

          viewport={{
            once: true,
            amount: 0.2,
          }}

          variants={{
            hidden: {},
            show: {
              transition: {
                staggerChildren: 0.15,
              },
            },
          }}
        >

          <motion.p
            variants={{
              hidden: {
                opacity: 0,
                y: 30,
              },

              show: {
                opacity: 1,
                y: 0,

                transition: {
                  duration: 0.65,
                },
              },
            }}
          >
            At MediCare+, we believe healthcare should
            be accessible, compassionate and centered
            around every patient.
          </motion.p>


          <motion.p
            variants={{
              hidden: {
                opacity: 0,
                y: 30,
              },

              show: {
                opacity: 1,
                y: 0,

                transition: {
                  duration: 0.65,
                },
              },
            }}
          >
            Our experienced medical professionals combine
            advanced technology with personalized care
            to deliver better health outcomes for you
            and your family.
          </motion.p>


          <motion.div
            className="about-points"

            variants={{
              hidden: {
                opacity: 0,
                y: 25,
              },

              show: {
                opacity: 1,
                y: 0,

                transition: {
                  duration: 0.6,
                },
              },
            }}
          >
            <div>
              <strong>10+</strong>
              <span>Years of Experience</span>
            </div>

            <div>
              <strong>50+</strong>
              <span>Expert Doctors</span>
            </div>
          </motion.div>


          <motion.div
            variants={{
              hidden: {
                opacity: 0,
                y: 25,
              },

              show: {
                opacity: 1,
                y: 0,

                transition: {
                  duration: 0.6,
                },
              },
            }}
          >
            <Link
              href="/about"
              className="button button-teal"
            >
              Discover Our Story
              <ArrowRight />
            </Link>
          </motion.div>

        </motion.div>

      </div>

    </section>
  )
}