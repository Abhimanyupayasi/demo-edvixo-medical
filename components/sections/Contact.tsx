import {
  Clock3,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react'

export default function Contact() {
  return (
    <section className="contact-section">
      <div>
        <p className="kicker">
          VISIT OUR HOSPITAL
        </p>

        <h2>
          We&apos;re here
          <br />
          <em>to help.</em>
        </h2>

        <div className="contact-list">
          <span>
            <MapPin />
            123 Healthcare Avenue, New Delhi, India
          </span>

          <span>
            <Phone />
            +91 12345 67890
          </span>

          <span>
            <Mail />
            care@medicareplus.com
          </span>

          <span>
            <Clock3 />
            Mon – Sun: 24 Hours
          </span>
        </div>
      </div>

      <div className="map-card">
        <div className="map-pin">
          <MapPin />
        </div>

        <span>MediCare+ Hospital</span>

        <small>New Delhi, India</small>
      </div>
    </section>
  )
}