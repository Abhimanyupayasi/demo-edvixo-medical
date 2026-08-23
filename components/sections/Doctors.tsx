'use client'

import { motion } from 'motion/react'
import { ArrowRight, Star } from 'lucide-react'
import Link from 'next/link'
import { doctors } from '@/lib/data'

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.14,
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
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
}

export default function Doctors() {
  return (
    <section className="content-section doctors-section">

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
          ease: [0.22, 1, 0.36, 1] as const,
        }}
      >
        <div>
          <p className="kicker">
            OUR SPECIALISTS
          </p>

          <h2>
            Meet our
            <br />
            <em>expert doctors.</em>
          </h2>
        </div>

        <Link
          href="/doctors"
          className="section-link"
        >
          View All Doctors
          <ArrowRight />
        </Link>
      </motion.div>


      {/* Doctor Cards */}

      <motion.div
        className="doctor-grid"

        variants={containerVariants}

        initial="hidden"

        whileInView="show"

        viewport={{
          once: true,
          amount: 0.12,
        }}
      >

        {doctors.map((doctor) => (
          <motion.article
            key={doctor.name}
            className="doctor-card"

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

            {/* Doctor Image */}

            <div className="doctor-image">

              <motion.div
                className="doctor-initials"

                initial={{
                  opacity: 0,
                  scale: 0.7,
                }}

                whileInView={{
                  opacity: 1,
                  scale: 1,
                }}

                viewport={{
                  once: true,
                }}

                transition={{
                  duration: 0.5,
                }}

                whileHover={{
                  scale: 1.08,
                }}
              >
                {doctor.initials}
              </motion.div>

            </div>


            {/* Doctor Details */}

            <div className="doctor-info">

              <motion.h3
                initial={{
                  opacity: 0,
                  y: 10,
                }}

                whileInView={{
                  opacity: 1,
                  y: 0,
                }}

                viewport={{
                  once: true,
                }}

                transition={{
                  duration: 0.45,
                  delay: 0.15,
                }}
              >
                {doctor.name}
              </motion.h3>


              <p>
                {doctor.role}
              </p>


              <p>
                {doctor.experience}
              </p>


              {/* Rating */}

              <motion.div
                className="doctor-rating"

                initial={{
                  opacity: 0,
                  scale: 0.7,
                }}

                whileInView={{
                  opacity: 1,
                  scale: 1,
                }}

                viewport={{
                  once: true,
                }}

                transition={{
                  duration: 0.5,
                  delay: 0.25,
                }}

                whileHover={{
                  scale: 1.08,
                }}
              >
                <Star
                  size={14}
                  fill="currentColor"
                />

                <span>
                  {doctor.rating}
                </span>
              </motion.div>


              {/* Profile */}

              <motion.div
                whileHover={{
                  x: 4,
                }}
              >
                <Link
                  href="/doctors"
                  className="doctor-profile-link"
                >
                  View Profile
                  <ArrowRight size={17} />
                </Link>
              </motion.div>

            </div>

          </motion.article>
        ))}

      </motion.div>

    </section>
  )
}