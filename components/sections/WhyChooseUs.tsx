import { HeartPulse } from 'lucide-react'
import { whyChooseUs } from '@/lib/data'

export default function WhyChooseUs() {
  return (
    <section className="why-section">
      <div className="why-copy">
        <p className="kicker">
          THE MEDICARE+ DIFFERENCE
        </p>

        <h2>
          Why Patients
          <br />
          <em>Choose Us</em>
        </h2>

        <p>
          Every detail of our hospital is designed around
          your comfort, clarity and recovery.
        </p>
      </div>

      <div className="why-circle">
        <div className="why-center">
          <HeartPulse />

          <strong>
            Patient-first
            <br />
            healthcare
          </strong>
        </div>

        {whyChooseUs.map((item, index) => (
          <span
            className={`why-pill pill-${index}`}
            key={item}
          >
            {item}
          </span>
        ))}
      </div>
    </section>
  )
}