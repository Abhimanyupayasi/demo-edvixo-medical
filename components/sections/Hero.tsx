import { ArrowRight, HeartPulse } from 'lucide-react'
import Link from 'next/link'

export default function Hero() {
  return (
    <section className="hero-hospital" id="home">
      <div className="hero-overlay">
        <div className="hero-content">
          <p className="kicker">
            TRUSTED CARE FOR EVERY FAMILY
          </p>

          <h1>
            Trusted Care for You
            <br />
            and <em>Your Family</em>
          </h1>

          <p>
            Compassionate healthcare backed by experienced
            doctors, advanced technology and patient-focused
            treatment.
          </p>

          <div className="hero-actions">
            <Link
              className="button button-teal"
              href="/appointment"
            >
              Book an Appointment
              <ArrowRight />
            </Link>

            <Link
              className="button button-ghost"
              href="/services"
            >
              Explore Our Services
              <ArrowRight />
            </Link>
          </div>
        </div>

        <div className="hero-floating">
          <span className="pulse-icon">
            <HeartPulse />
          </span>

          <div>
            <strong>24/7 Emergency Care</strong>
            <small>
              We&apos;re here when you need us.
            </small>
          </div>
        </div>
      </div>
    </section>
  )
}