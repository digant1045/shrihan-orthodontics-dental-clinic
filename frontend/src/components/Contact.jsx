
const WHATSAPP_NUMBER = '919545658572'

const WHATSAPP_MESSAGE =
  'Hello, I would like to enquire about a consultation at Shrihan Orthodontics & Dental Clinic. Please share the available appointment timings.'

const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE,
)}`

const GOOGLE_MAPS_LINK =
  'https://www.google.com/maps/search/?api=1&query=Shrihan+Orthodontics+%26+Dental+Clinic+Bhugaon+Maharashtra+412115'

const contactDetails = [
  {
    icon: '⌖',
    title: 'Clinic Address',
    lines: [
      'Shop No. 19, Pebbles Society,',
      'Forest Trails, Paranjape Schemes,',
      'Bhugaon, Maharashtra - 412115',
    ],
  },
  {
    icon: '☎',
    title: 'Phone Number',
    lines: ['+91 95456 58572'],
  },
  {
    icon: '✉',
    title: 'Email Address',
    lines: ['drkomalgosavi21@gmail.com'],
    email: true,
  },
  {
    icon: '◷',
    title: 'Opening Hours',
    lines: [
      'Monday - Saturday',
      '9:00 AM - 2:00 PM',
      '5:00 PM - 8:00 PM',
      'Sunday: Closed',
    ],
  },
]

function Contact() {
  return (
    <section
      id="contact"
      className="bg-slate-50 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-700">
            Contact Us
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Let's Talk About Your Smile
          </h2>

          <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg">
            Have a question or want to arrange a consultation?
            Contact our clinic team to learn about the next steps.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-2 lg:gap-12">
          {/* Contact information cards */}
          <div className="grid gap-5 sm:grid-cols-2">
            {contactDetails.map((detail) => (
              <article
                key={detail.title}
                className="group min-w-0 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-teal-200 hover:shadow-lg"
              >
                <span
                  aria-hidden="true"
                  className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-2xl text-teal-800 transition-colors duration-300 group-hover:bg-teal-800 group-hover:text-white"
                >
                  {detail.icon}
                </span>

                <h3 className="mt-5 font-bold text-slate-900 transition-colors duration-300 group-hover:text-teal-800">
                  {detail.title}
                </h3>

                <div className="mt-2 min-w-0 space-y-1 text-sm leading-6 text-slate-600">
                  {detail.lines.map((line, index) => (
                    <p
                      key={`${detail.title}-${index}`}
                      className={
                        detail.email
                          ? 'whitespace-nowrap text-xs sm:text-sm'
                          : 'break-words'
                      }
                    >
                      {line}
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>

          {/* Plan Your Visit panel */}
          <div className="flex flex-col overflow-hidden rounded-3xl border border-teal-100 bg-teal-50 shadow-sm transition-shadow duration-300 hover:shadow-lg">
            <div className="p-7 sm:p-9">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-700">
                Plan Your Visit
              </p>

              <h3 className="mt-4 text-2xl font-bold leading-tight text-teal-950 sm:text-3xl">
                Your next step starts here.
              </h3>

              <p className="mt-4 leading-7 text-slate-600">
                Contact our clinic to confirm availability, discuss your
                concerns, and arrange a suitable consultation.
              </p>

              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center justify-center rounded-full bg-teal-800 px-7 py-3.5 font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-teal-900 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2 active:scale-[0.98]"
              >
                Book on WhatsApp
                <span className="ml-2" aria-hidden="true">
                  →
                </span>
              </a>
            </div>

            {/* Clinic location */}
            <div className="mt-auto flex min-h-48 flex-1 flex-col items-center justify-center border-t border-teal-100 bg-emerald-100/70 p-6 text-center">
              <span
                className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-3xl text-teal-800 shadow-sm"
                aria-hidden="true"
              >
                ⌖
              </span>

              <p className="mt-3 font-semibold text-teal-950">
                Find Our Clinic
              </p>

              <p className="mt-2 max-w-xs text-sm leading-6 text-slate-600">
                Shop No. 19, Pebbles Society, Forest Trails,
                Paranjape Schemes, Bhugaon - 412115.
              </p>

              <a
                href={GOOGLE_MAPS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-teal-800 shadow-sm transition-colors duration-300 hover:bg-teal-800 hover:text-white"
              >
                Get Directions →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
