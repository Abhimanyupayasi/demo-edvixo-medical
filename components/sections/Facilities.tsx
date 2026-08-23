'use client'

import { motion } from 'motion/react'
import { ArrowRight, Check } from 'lucide-react'
import Link from 'next/link'
import { facilities } from '@/lib/data'

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
}

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 35,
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

export default function Facilities() {
  return (
    <section className="content-section facilities-section">

      {/* Heading */}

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
            OUR FACILITIES
          </p>

          <h2>
            Designed for
            <br />
            <em>better care.</em>
          </h2>
        </div>

        <Link
          href="/facilities"
          className="section-link"
        >
          Explore Facilities
          <ArrowRight />
        </Link>
      </motion.div>


      {/* Facilities */}

      <motion.div
        className="facilities-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{
          once: true,
          amount: 0.12,
        }}
      >
        {facilities.map((facility, index) => (
          <motion.div
            key={facility}
            className="facility-card"
            variants={itemVariants}

            whileHover={{
              y: -7,
              scale: 1.02,
            }}

            transition={{
              type: 'spring',
              stiffness: 280,
              damping: 20,
            }}
          >

            <motion.div
              className="facility-number"

              whileHover={{
                scale: 1.1,
                rotate: 5,
              }}
            >
              {String(index + 1).padStart(2, '0')}
            </motion.div>


            <div className="facility-content">
              <h3>
                {facility}
              </h3>

              <motion.span
                className="facility-check"

                whileHover={{
                  scale: 1.15,
                }}
              >
                <Check size={17} />
              </motion.span>
            </div>

          </motion.div>
        ))}
      </motion.div>

    </section>
  )
}