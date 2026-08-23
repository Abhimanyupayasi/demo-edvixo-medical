'use client'

import { motion } from 'motion/react'
import { ArrowRight, HeartPulse } from 'lucide-react'
import Link from 'next/link'

export default function Hero() {
  return (
    <section className="hero-hospital" id="home">

      <motion.div
        className="hero-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >

        {/* Hero Content */}

        <div className="hero-content">

          <motion.p
            className="kicker"
            initial={{
              opacity: 0,
              x: -40,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.7,
              delay: 0.2,
            }}
          >
            TRUSTED CARE FOR EVERY FAMILY
          </motion.p>


          <motion.h1
            initial={{
              opacity: 0,
              y: 50,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.9,
              delay: 0.3,
              ease: [0.22, 1, 0.36, 1] as const,
            }}
          >
            Trusted Care for You
            <br />
            and <em>Your Family</em>
          </motion.h1>


          <motion.p
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              delay: 0.5,
            }}
          >
            Compassionate healthcare backed by experienced
            doctors, advanced technology and patient-focused
            treatment.
          </motion.p>


          {/* Buttons */}

          <motion.div
            className="hero-actions"
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.7,
              delay: 0.7,
            }}
          >

            <motion.div
              whileHover={{
                scale: 1.04,
                y: -3,
              }}
              whileTap={{
                scale: 0.97,
              }}
            >
              <Link
                className="button button-teal"
                href="/appointment"
              >
                Book an Appointment
                <ArrowRight />
              </Link>
            </motion.div>


            <motion.div
              whileHover={{
                scale: 1.04,
                y: -3,
              }}
              whileTap={{
                scale: 0.97,
              }}
            >
              <Link
                className="button button-ghost"
                href="/services"
              >
                Explore Our Services
                <ArrowRight />
              </Link>
            </motion.div>

          </motion.div>

        </div>


        {/* Emergency Card */}

        <motion.div
          className="hero-floating"

          initial={{
            opacity: 0,
            x: 80,
            scale: 0.85,
          }}

          animate={{
            opacity: 1,
            x: 0,
            scale: 1,
          }}

          transition={{
            duration: 0.8,
            delay: 0.9,

            type: 'spring',
            stiffness: 90,
            damping: 15,
          }}
        >

          <motion.span
            className="pulse-icon"

            animate={{
              scale: [1, 1.08, 1],
            }}

            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <HeartPulse />
          </motion.span>


          <div>
            <strong>
              24/7 Emergency Care
            </strong>

            <small>
              We&apos;re here when you need us.
            </small>
          </div>

        </motion.div>

      </motion.div>

    </section>
  )
}