'use client'

import { motion } from 'motion/react'
import { HeartPulse } from 'lucide-react'
import { whyChooseUs } from '@/lib/data'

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
    y: 30,
    scale: 0.94,
  },

  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
}

export default function WhyChooseUs() {
  return (
    <section className="content-section why-section">

      <motion.div
        className="why-content"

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

        <div className="why-heading">

          <p className="kicker">
            THE MEDICARE+ DIFFERENCE
          </p>

          <h2>
            Why Patients
            <br />
            <em>Choose Us</em>
          </h2>

          <p className="why-description">
            Every detail of our hospital is designed around
            your comfort, clarity and recovery.
          </p>

        </div>


        <div className="why-visual">

          <motion.div
            className="why-circle"

            initial={{
              opacity: 0,
              scale: 0.65,
              rotate: -12,
            }}

            whileInView={{
              opacity: 1,
              scale: 1,
              rotate: 0,
            }}

            viewport={{
              once: true,
              amount: 0.3,
            }}

            transition={{
              duration: 0.9,
              ease: [0.22, 1, 0.36, 1] as const,
            }}

            whileHover={{
              scale: 1.05,
            }}
          >

            <motion.div
              className="why-icon"

              animate={{
                y: [0, -7, 0],
              }}

              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <HeartPulse />
            </motion.div>

            <h3>
              Patient-first
              <br />
              healthcare
            </h3>

          </motion.div>


          <motion.div
            className="why-features"

            variants={containerVariants}

            initial="hidden"

            whileInView="show"

            viewport={{
              once: true,
              amount: 0.15,
            }}
          >

            {whyChooseUs.map((item, index) => (
              <motion.div
                key={item}
                className={`why-feature why-feature-${index}`}

                variants={itemVariants}

                whileHover={{
                  y: -6,
                  scale: 1.03,
                }}

                transition={{
                  type: 'spring',
                  stiffness: 280,
                  damping: 20,
                }}
              >
                {item}
              </motion.div>
            ))}

          </motion.div>

        </div>

      </motion.div>

    </section>
  )
}