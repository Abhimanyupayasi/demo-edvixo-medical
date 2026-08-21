import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function AppointmentBar() {
  return (
    <section className="appointment-bar">
      <div>
        <p className="kicker">
          FIND THE RIGHT CARE FOR YOU
        </p>

        <h2>Make an appointment</h2>
      </div>

      <div className="quick-fields">
        <label>
          Department

          <select defaultValue="">
            <option value="" disabled>
              Select department
            </option>

            <option>Cardiology</option>
            <option>Neurology</option>
            <option>General Medicine</option>
          </select>
        </label>

        <label>
          Doctor

          <select defaultValue="">
            <option value="" disabled>
              Select doctor
            </option>

            <option>Dr. Sarah Wilson</option>
            <option>Dr. Michael Anderson</option>
          </select>
        </label>

        <label>
          Date
          <input type="date" />
        </label>

        <label>
          Time

          <select defaultValue="">
            <option value="" disabled>
              Select time
            </option>

            <option>09:00 AM</option>
            <option>11:30 AM</option>
          </select>
        </label>

        <Link
          href="/appointment"
          className="button button-navy"
        >
          Book Now
          <ArrowRight />
        </Link>
      </div>
    </section>
  )
}