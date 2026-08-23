'use client'

import { motion } from 'motion/react'
import Counter from '@/components/motion/Counter'
import { stats } from '@/lib/data'

export default function Stats() {
  return (
    <motion.section
      className="stats-section"

      initial="hidden"
      whileInView="show"

      viewport={{
        once: true,
        amount: 0.25,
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

      {stats.map((stat) => {

        const numericValue = Number(
          stat.value.replace(/[^0-9]/g, '')
        )

        const prefix =
          stat.value.startsWith('+')
            ? '+'
            : ''

        return (
          <motion.div
            key={stat.label}

            variants={{
              hidden: {
                opacity: 0,
                y: 35,
                scale: 0.9,
              },

              show: {
                opacity: 1,
                y: 0,
                scale: 1.25,

                transition: {
                  duration: 0.7,
                  ease: [0.22, 1, 0.36, 1] as const,
                },
              },
            }}

            whileHover={{
              y: -5,
              scale: 1.03,
            }}

            transition={{
              type: 'spring',
              stiffness: 250,
              damping: 20,
            }}
          >

            <strong>
              <Counter
                value={numericValue}
                prefix={prefix}
              />
            </strong>

            <span>
              {stat.label}
            </span>

          </motion.div>
        )
      })}

    </motion.section>
  )
}