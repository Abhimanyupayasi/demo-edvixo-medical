import { ArrowRight, Check } from 'lucide-react'
import Link from 'next/link'

const benefits = [
  'Experienced Medical Professionals',
  'Advanced Medical Technology',
  'Patient-Centered Care',
  '24/7 Support',
]

export default function About() {
  return (
    <section className="content-section about">
      <div className="section-intro">
        <p className="kicker">ABOUT OUR HOSPITAL</p>

        <h2>
          Compassionate care.
          <br />
          <em>Advanced medicine.</em>
        </h2>
      </div>

      <div className="about-grid">
        <div className="image-frame">
          <img
            src="/care-team.png"
            alt="MediCare medical team in a modern hospital"
          />
        </div>

        <div className="about-copy">
          <p className="lead">
            We are committed to providing high-quality
            healthcare through experienced medical
            professionals, modern technology and
            personalized treatment.
          </p>

          <p>
            Our goal is simple — to make every patient feel
            safe, respected and cared for throughout their
            healthcare journey.
          </p>

          <ul>
            {benefits.map((benefit) => (
              <li key={benefit}>
                <Check />
                {benefit}
              </li>
            ))}
          </ul>

          <Link
            className="text-link"
            href="/about"
          >
            Learn More About Us
            <ArrowRight />
          </Link>
        </div>
      </div>
    </section>
  )
}