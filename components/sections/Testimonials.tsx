'use client'

import {
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { useState } from 'react'
import { testimonials } from '@/lib/data'

export default function Testimonials() {
  const [testimonial, setTestimonial] =
    useState(0)

  const previous = () => {
    setTestimonial(
      (testimonial + testimonials.length - 1) %
        testimonials.length
    )
  }

  const next = () => {
    setTestimonial(
      (testimonial + 1) % testimonials.length
    )
  }

  const current = testimonials[testimonial]

  return (
    <section className="testimonial-section">
      <p className="kicker">PATIENT EXPERIENCE</p>

      <h2>What Our Patients Say</h2>

      <div className="testimonial-card">
        <button
          onClick={previous}
          aria-label="Previous testimonial"
        >
          <ChevronLeft />
        </button>

        <div>
          <div className="stars">
            ★★★★★
          </div>

          <blockquote>
            &ldquo;{current.text}&rdquo;
          </blockquote>

          <p>— {current.author}</p>
        </div>

        <button
          onClick={next}
          aria-label="Next testimonial"
        >
          <ChevronRight />
        </button>
      </div>
    </section>
  )
}