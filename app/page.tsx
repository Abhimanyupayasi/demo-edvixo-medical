
import Hero from '@/components/sections/Hero'
import AppointmentBar from '@/components/sections/AppointmentBar'
import Stats from '@/components/sections/Stats'
import About from '@/components/sections/About'
import Services from '@/components/sections/Services'
import WhyChooseUs from '@/components/sections/WhyChooseUs'
import Doctors from '@/components/sections/Doctors'
import Facilities from '@/components/sections/Facilities'
import Testimonials from '@/components/sections/Testimonials'
import Emergency from '@/components/sections/Emergency'

export default function HomePage() {
  return (
    <main>
      <Hero />

      <AppointmentBar />

      <Stats />

      <About />

      <Services />

      <WhyChooseUs />

      <Doctors />

      <Facilities />

      <Testimonials />

      <Emergency />
    </main>
  )
}