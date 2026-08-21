import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { doctors } from '@/lib/data'

export default function Doctors() {
  return (
    <section className="content-section doctors-section">
      <div className="section-heading">
        <div>
          <p className="kicker">
            MEET OUR EXPERT DOCTORS
          </p>

          <h2>
            Care led by
            <br />
            <em>experience.</em>
          </h2>
        </div>

        <p>
          Experienced professionals dedicated to providing
          exceptional healthcare.
        </p>
      </div>

      <div className="doctor-grid">
        {doctors.map((doctor, index) => (
          <article
            className="doctor-card"
            key={doctor.name}
          >
            <div
              className={`doctor-photo doctor-${index}`}
            >
              <span>{doctor.initials}</span>
            </div>

            <div className="doctor-info">
              <div>
                <h3>{doctor.name}</h3>
                <p>{doctor.role}</p>
                <small>{doctor.experience}</small>
              </div>

              <span className="rating">
                ★ {doctor.rating}
              </span>
            </div>

            <Link href="/doctors">
              View Profile
              <ArrowRight />
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}