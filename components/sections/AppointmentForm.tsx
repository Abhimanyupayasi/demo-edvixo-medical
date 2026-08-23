'use client'

import { ArrowRight, Check, Phone } from 'lucide-react'
import { useState } from 'react'

export default function AppointmentForm() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className="appointment-section">
      <div className="appointment-copy pt-10">
        <p className="kicker">
          YOUR HEALTH, ON YOUR TIME
        </p>

        <h2>
          Make an
          <br />
          <em>Appointment</em>
        </h2>

        <p>
          Your health deserves timely and personalized
          care. Schedule an appointment with one of our
          specialists today.
        </p>

        <div className="help-card">
          <img
            src="/hero-doctor.png"
            alt="Doctor available to help"
          />

          <div>
            <strong>Need Help?</strong>

            <span>
              <Phone />
              +91 12345 67890
            </span>

            <small>Available 24/7</small>
          </div>
        </div>
      </div>

      <form
        className="appointment-form"
        onSubmit={handleSubmit}
      >
        {submitted ? (
          <div className="form-success">
            <Check />

            <h3>
              Appointment request received
            </h3>

            <p>
              Our care team will contact you shortly to
              confirm your visit.
            </p>
          </div>
        ) : (
          <>
            <div className="form-row">
              <label>
                Full Name
                <input
                  required
                  placeholder="Your full name"
                />
              </label>

              <label>
                Phone Number
                <input
                  required
                  placeholder="+91 00000 00000"
                />
              </label>
            </div>

            <div className="form-row">
              <label>
                Email Address
                <input
                  required
                  type="email"
                  placeholder="you@example.com"
                />
              </label>

              <label>
                Department

                <select
                  defaultValue=""
                  required
                >
                  <option value="" disabled>
                    Select department
                  </option>

                  <option>Cardiology</option>
                  <option>Neurology</option>
                </select>
              </label>
            </div>

            <div className="form-row">
              <label>
                Preferred Date
                <input required type="date" />
              </label>

              <label>
                Preferred Time

                <select
                  defaultValue=""
                  required
                >
                  <option value="" disabled>
                    Select time
                  </option>

                  <option>09:00 AM</option>
                  <option>11:30 AM</option>
                </select>
              </label>
            </div>

            <label>
              Message

              <textarea
                placeholder="Tell us how we can help"
                rows={4}
              />
            </label>

            <button
              className="button button-teal"
              type="submit"
            >
              Confirm Appointment
              <ArrowRight />
            </button>
          </>
        )}
      </form>
    </section>
  )
}