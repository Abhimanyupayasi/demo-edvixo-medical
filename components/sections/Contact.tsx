import {
  ArrowUpRight,
  Clock3,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react'

export default function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-container pt-4">

        {/* Left Content */}
        <div className="contact-content">
          <p className="contact-kicker">
            VISIT OUR HOSPITAL
          </p>
          <h2 className="contact-title">
            We&apos;re here
            <br />
            <em>to help.</em>
          </h2>
          <p className="contact-description">
            Whether you need medical guidance, want to schedule an appointment,
            or simply have a question, our team is here to support you with
            compassionate and professional care.
          </p>

          {/* Contact Information */}
          <div className="contact-details">

            <div className="contact-detail">
              <div className="contact-icon">
                <MapPin />
              </div>

              <div>
                <span className="contact-label">Visit Us</span>
                <p>
                  123 Healthcare Avenue,
                  <br />
                  New Delhi, India
                </p>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-icon">
                <Phone />
              </div>

              <div>
                <span className="contact-label">Call Us</span>
                <a href="tel:+911234567890">
                  +91 12345 67890
                </a>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-icon">
                <Mail />
              </div>

              <div>
                <span className="contact-label">Email Us</span>
                <a href="mailto:care@medicareplus.com">
                  care@medicareplus.com
                </a>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-icon">
                <Clock3 />
              </div>

              <div>
                <span className="contact-label">Hospital Hours</span>
                <p>
                  Mon – Sun · Open 24 Hours
                </p>
              </div>
            </div>

          </div>

          {/* Emergency Notice */}
          <div className="emergency-card">
            <div className="emergency-icon">
              <ShieldCheck />
            </div>

            <div>
              <strong>24/7 Emergency Care</strong>
              <p>
                Immediate medical assistance is available around the clock.
              </p>
            </div>

            <a href="tel:+911234567890" aria-label="Call emergency care">
              <ArrowUpRight />
            </a>
          </div>

          {/* CTA Buttons */}
          <div className="contact-actions">
            <a href="/appointment" className="contact-primary-btn">
              Book an Appointment
              <ArrowUpRight />
            </a>

            <a
              href="https://www.google.com/maps"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-secondary-btn"
            >
              Get Directions
            </a>
          </div>
        </div>

        {/* Right Map */}
        <div className="contact-map-wrapper">

          <div className="map-card">

            {/* Decorative Map Background */}
            <div className="map-grid" />

            <div className="map-road map-road-one" />
            <div className="map-road map-road-two" />
            <div className="map-road map-road-three" />

            {/* Location Rings */}
            <div className="location-rings">
              <span />
              <span />
              <span />

              <div className="map-pin">
                <MapPin />
              </div>
            </div>

            {/* Location Card */}
            <div className="map-location-card">
              <div className="map-location-icon">
                <MapPin />
              </div>
              <div>
                <strong>MediCare+ Hospital</strong>
                <span>New Delhi, India</span>
              </div>
            </div>
            
            {/* Map Bottom Info */}
            <div className="map-info">
              <div>
                <span>OUR LOCATION</span>
                <strong>123 Healthcare Avenue</strong>
              </div>
              <a
                href="https://www.google.com/maps"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open location in Google Maps"
              >
                <ArrowUpRight />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}