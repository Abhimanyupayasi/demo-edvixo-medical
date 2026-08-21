'use client'

import { ArrowRight, X } from 'lucide-react'
import { useState } from 'react'
import { facilities } from '@/lib/data'

export default function Facilities() {
  const [lightbox, setLightbox] =
    useState<number | null>(null)

  return (
    <>
      <section className="content-section facilities-section">
        <div className="section-heading">
          <div>
            <p className="kicker">
              WORLD-CLASS FACILITIES
            </p>

            <h2>
              Designed for
              <br />
              <em>better healing.</em>
            </h2>
          </div>

          <p>
            Thoughtful spaces, advanced equipment and a
            calm environment at every step.
          </p>
        </div>

        <div className="facility-grid">
          {facilities.map((name, index) => (
            <button
              className={`facility facility-${index}`}
              key={name}
              onClick={() => setLightbox(index)}
            >
              <img
                src="/facilities.png"
                alt={name}
              />

              <span>
                {name}
                <ArrowRight />
              </span>
            </button>
          ))}
        </div>
      </section>

      {lightbox !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightbox(null)}
        >
          <button
            onClick={() => setLightbox(null)}
            aria-label="Close facility preview"
          >
            <X />
          </button>

          <img
            src="/facilities.png"
            alt={facilities[lightbox]}
          />

          <strong>
            {facilities[lightbox]}
          </strong>
        </div>
      )}
    </>
  )
}