// import Link from 'next/link'

// export default function Footer() {
//   return (
//     <footer>
//       {/* Footer Brand */}
//       <div className="footer-brand">
//         <Link
//           className="logo logo-light"
//           href="/"
//         >
//           <span className="logo-mark">M</span>

//           <span>
//             MediCare<span>+</span>
//           </span>
//         </Link>

//         <p>
//           Compassionate healthcare.
//           <br />
//           Advanced treatment. Better lives.
//         </p>
//       </div>

//       {/* Footer Columns */}
//       <div className="footer-columns">
//         {/* Quick Links */}
//         <div>
//           <h3>Quick Links</h3>

//           <Link href="/">Home</Link>

//           <Link href="/about">
//             About Us
//           </Link>

//           <Link href="/services">
//             Services
//           </Link>

//           <Link href="/doctors">
//             Doctors
//           </Link>

//           <Link href="/facilities">
//             Facilities
//           </Link>
//         </div>

//         {/* Departments */}
//         <div>
//           <h3>Departments</h3>

//           <Link href="/departments">
//             Cardiology
//           </Link>

//           <Link href="/departments">
//             Neurology
//           </Link>

//           <Link href="/departments">
//             Orthopedics
//           </Link>

//           <Link href="/departments">
//             Pediatrics
//           </Link>

//           <Link href="/departments">
//             Diagnostics
//           </Link>
//         </div>

//         {/* Contact */}
//         <div>
//           <h3>Contact</h3>

//           <a href="tel:+911234567890">
//             +91 12345 67890
//           </a>

//           <a href="mailto:care@medicareplus.com">
//             care@medicareplus.com
//           </a>

//           <Link href="/contact">
//             New Delhi, India
//           </Link>
//         </div>
//       </div>

//       {/* Footer Bottom */}
//       <div className="footer-bottom">
//         <span>
//           © 2026 MediCare+. All Rights Reserved.
//         </span>

//         <span>
//           <Link href="/privacy">
//             Privacy Policy
//           </Link>

//           &nbsp;|&nbsp;

//           <Link href="/terms">
//             Terms &amp; Conditions
//           </Link>
//         </span>
//       </div>
//     </footer>
//   )
// }


import Link from 'next/link'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Doctors', href: '/doctors' },
    { name: 'Facilities', href: '/facilities' },
  ]

  const departments = [
    'Cardiology',
    'Neurology',
    'Orthopedics',
    'Pediatrics',
    'Diagnostics',
  ]

  return (
    <footer className="footer text-emerald-100/70 pt-16 pb-8 border-t border-emerald-500/10" role="contentinfo">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        
        {/* Brand & Mission Section */}
        <div className="space-y-6">
          <Link href="/" passHref className="inline-flex items-center gap-2 text-2xl font-bold text-white tracking-tight">
            <span className="w-9 h-9 rounded-lg bg-emerald-500 text-slate-950 flex items-center justify-center text-lg font-black shadow-md shadow-emerald-500/20">
              M
            </span>
            <span>
              MediCare<span className="text-emerald-400">+</span>
            </span>
          </Link>

          <p className="text-sm text-emerald-100/60 leading-relaxed">
            Compassionate healthcare backed by expert specialists, advanced medical technology, and patient-first commitment.
          </p>

          {/* Accreditation / Trust Badge */}
          <div className="pt-2 flex items-center gap-3">
            <div className="px-1 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-medium text-emerald-200 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              JCI &amp; NABH Accredited
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className='ml-6'>
          <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Quick Links</h3>
          <div className="mt-4">
          <ul className="space-y-3 text-sm">
            {quickLinks.map((link) => (
              <li key={link.name}>
                <Link 
                  href={link.href} 
                  passHref 
                  className="text-emerald-100/70 hover:text-emerald-300 transition-colors duration-200 flex items-center gap-2"
                >
                  <span className="text-emerald-500 text-xs">›</span> {link.name}
                </Link>
              </li>
            ))}
          </ul>
          </div>
        </div>

        {/* Medical Departments (Text Only) */}
        <div>
          <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Specialties</h3>
          <div className="mt-4">
          <ul className="space-y-3 text-sm">
            {departments.map((dept) => (
              <li key={dept} className="text-emerald-100/70 flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/80"></span>
                {dept}
              </li>
            ))}
          </ul>
          </div>
        </div>

        {/* Contact Section */}
        <div>
          <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Get in Touch</h3>
          
          <div className="space-y-4 mt-4">
            {/* Emergency Card */}
            <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center gap-3.5">
              <div className="p-2.5 rounded-lg bg-rose-500/20 text-rose-300 shrink-0">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-[11px] font-bold text-rose-300 uppercase tracking-wider">24/7 Emergency Care</p>
                <a href="tel:+911234567890" className="text-base font-bold text-white hover:text-rose-200 transition-colors">
                  +91 12345 67890
                </a>
              </div>
            </div>

            <address className="not-italic space-y-2.5 text-sm">
              {/* Email Link */}
              <a 
                href="mailto:care@medicareplus.com" 
                className="flex items-center gap-3 p-2 rounded-lg hover:bg-emerald-500/10 transition-all group"
              >
                <div className="p-2 rounded-md bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500 group-hover:text-slate-950 transition-colors">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <span className="block text-[11px] text-emerald-200/50 font-medium">General Inquiries</span>
                  <span className="text-emerald-100 font-medium group-hover:text-white">care@medicareplus.com</span>
                </div>
              </a>

              {/* Location Link */}
              <Link 
                href="/contact" 
                passHref 
                className="flex items-start gap-3 p-2 rounded-lg hover:bg-emerald-500/10 transition-all group"
              >
                <div className="p-2 rounded-md bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500 group-hover:text-slate-950 transition-colors mt-0.5">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <span className="block text-[11px] text-emerald-200/50 font-medium">Main Hospital Unit</span>
                  <span className="text-emerald-100 font-medium group-hover:text-white">New Delhi, India</span>
                </div>
              </Link>
            </address>
          </div>
        </div>

      </div>

      {/* Footer Bottom Legal Bar */}
      <div className="max-w-7xl mx-auto px-6 mt-12 pt-6 border-t border-emerald-500/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-emerald-100/50">
        <p>© {currentYear} MediCare+ Hospitals. All Rights Reserved.</p>
        
        <nav aria-label="Legal Links" className="flex items-center gap-4">
          <Link href="/privacy" passHref className="hover:text-emerald-200 transition-colors">
            Privacy Policy
          </Link>
          <span>•</span>
          <Link href="/terms" passHref className="hover:text-emerald-200 transition-colors">
            Terms of Service
          </Link>
        </nav>
      </div>
    </footer>
  )
}