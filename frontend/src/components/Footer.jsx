const WHATSAPP_NUMBER = '919545658572'

const WHATSAPP_MESSAGE =
  'Hello, I would like to enquire about a consultation at Shrihan Orthodontics & Dental Clinic. Please share the available appointment timings.'

const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE,
)}`

const GOOGLE_MAPS_LINK =
  'https://www.google.com/maps/search/?api=1&query=Shrihan+Orthodontics+%26+Dental+Clinic+Bhugaon+Maharashtra+412115'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-teal-100 bg-white">
      <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        {/* Main footer content */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">

          {/* Clinic brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#home" className="inline-block">
              <span className="text-xl font-bold tracking-tight text-teal-900">
                Shrihan
              </span>

              <span className="mt-1 block text-sm font-medium text-teal-700">
                Orthodontics & Dental Clinic
              </span>
            </a>

            <p className="mt-4 max-w-xs text-sm leading-7 text-slate-600">
              Your smile matters. Connect with our clinic team to
              explore your dental care options.
            </p>

            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 font-semibold text-teal-800 transition-colors duration-300 hover:text-teal-950"
            >
              Book on WhatsApp
              <span aria-hidden="true">→</span>
            </a>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-bold text-slate-900">
              Quick Links
            </h3>

            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li>
                <a
                  href="#home"
                  className="transition-colors hover:text-teal-800"
                >
                  Home
                </a>
              </li>

              <li>
                <a
                  href="#about"
                  className="transition-colors hover:text-teal-800"
                >
                  About Us
                </a>
              </li>

              <li>
                <a
                  href="#treatments"
                  className="transition-colors hover:text-teal-800"
                >
                  Treatments
                </a>
              </li>

              <li>
                <a
                  href="#doctors"
                  className="transition-colors hover:text-teal-800"
                >
                  Our Doctor
                </a>
              </li>

              <li>
                <a
                  href="#contact"
                  className="transition-colors hover:text-teal-800"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Treatment links */}
          <div>
            <h3 className="font-bold text-slate-900">
              Dental Care
            </h3>

            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li>
                <a
                  href="#treatments"
                  className="transition-colors hover:text-teal-800"
                >
                  Orthodontic Treatment
                </a>
              </li>

              <li>
                <a
                  href="#treatments"
                  className="transition-colors hover:text-teal-800"
                >
                  Braces
                </a>
              </li>

              <li>
                <a
                  href="#treatments"
                  className="transition-colors hover:text-teal-800"
                >
                  Clear Aligners
                </a>
              </li>

              <li>
                <a
                  href="#treatments"
                  className="transition-colors hover:text-teal-800"
                >
                  General Dentistry
                </a>
              </li>
            </ul>
          </div>

          {/* Contact details */}
          <div>
            <h3 className="font-bold text-slate-900">
              Get in Touch
            </h3>

            <div className="mt-4 space-y-4 text-sm text-slate-600">

              {/* Address */}
              <div className="flex items-start gap-3">
                <span
                  className="text-lg text-teal-700"
                  aria-hidden="true"
                >
                  ⌖
                </span>

                <div className="leading-6">
                  <p>
                    Shop No. 19, Pebbles Society,
                    <br />
                    Forest Trails, Paranjape Schemes,
                    <br />
                    Bhugaon, Maharashtra - 412115.
                  </p>

                  <a
                    href={GOOGLE_MAPS_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block font-medium text-teal-700 transition-colors hover:text-teal-900"
                  >
                    View on Google Maps →
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-3">
                <span
                  className="text-lg text-teal-700"
                  aria-hidden="true"
                >
                  ☎
                </span>

                <a
                  href="tel:+919545658572"
                  className="transition-colors hover:text-teal-800"
                >
                  +91 95456 58572
                </a>
              </div>

              {/* Email */}
              <div className="flex items-start gap-3">
                <span
                  className="text-lg text-teal-700"
                  aria-hidden="true"
                >
                  ✉
                </span>

                <a
                  href="mailto:drkomalgosavi21@gmail.com"
                  className="break-all transition-colors hover:text-teal-800"
                >
                  drkomalgosavi21@gmail.com
                </a>
              </div>

              {/* Opening hours */}
              <div className="flex items-start gap-3">
                <span
                  className="text-lg text-teal-700"
                  aria-hidden="true"
                >
                  ◷
                </span>

                <p>
                  Monday - Saturday
                  <br />
                  9:00 AM - 2:00 PM
                  <br />
                  5:00 PM - 8:00 PM
                  <br />
                  Sunday: Closed
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom footer bar */}
        <div className="mt-10 flex flex-col gap-3 border-t border-slate-100 pt-6 text-center sm:mt-12 sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <p className="text-sm text-slate-500">
            © {currentYear} Shrihan Orthodontics and Dental Clinic.
            All rights reserved.
          </p>

          <a
            href="#home"
            className="inline-flex items-center justify-center gap-2 text-sm font-medium text-teal-800 transition-colors hover:text-teal-950 sm:justify-end"
          >
            Back to top
            <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer