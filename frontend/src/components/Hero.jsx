
const WHATSAPP_NUMBER = '919545658572'

const WHATSAPP_MESSAGE =
  'Hello, I would like to enquire about a consultation at Shrihan Orthodontics & Dental Clinic. Please share the available appointment timings.'

const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE,
)}`

function Hero() {
  return (
    <section
      id="home"
      className="overflow-hidden bg-gradient-to-br from-white via-teal-50 to-emerald-50"
    >
      <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-2 lg:gap-14 lg:px-8 lg:py-24">
        {/* Hero content */}
        <div className="max-w-2xl">
          <span className="inline-flex items-center rounded-full border border-teal-200 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-teal-800 shadow-sm sm:text-sm">
            Your Smile, Our Priority
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-teal-950 sm:text-5xl lg:text-6xl">
            Expert Dental Care for a{' '}
            <span className="text-teal-700">Brighter Smile</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">
            Discover comfortable, personalized dental care and orthodontic
            treatments designed to help you smile with confidence.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center rounded-xl bg-teal-700 px-6 py-3 text-center font-semibold text-white shadow-md shadow-teal-900/10 transition hover:bg-teal-800 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2"
            >
              Book on WhatsApp
              <svg
                className="ml-2 h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 12h14m-6-6 6 6-6 6"
                />
              </svg>
            </a>

            <a
              href="#treatments"
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-teal-200 bg-white px-6 py-3 text-center font-semibold text-teal-800 transition hover:border-teal-400 hover:bg-teal-50 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2"
            >
              Explore Treatments
            </a>
          </div>

          {/* Key benefits */}
          <div className="mt-10 grid grid-cols-1 gap-4 border-t border-teal-100 pt-6 sm:grid-cols-3">
            <div>
              <p className="font-semibold text-teal-950">Personalized</p>
              <p className="mt-1 text-sm text-gray-600">
                Patient-focused care
              </p>
            </div>

            <div>
              <p className="font-semibold text-teal-950">Modern care</p>
              <p className="mt-1 text-sm text-gray-600">
                Treatment options
              </p>
            </div>

            <div>
              <p className="font-semibold text-teal-950">All ages</p>
              <p className="mt-1 text-sm text-gray-600">
                Care for every smile
              </p>
            </div>
          </div>
        </div>

        {/* Hero orthodontic image */}
        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <div className="absolute -right-4 -top-4 h-32 w-32 rounded-full bg-teal-200/60 blur-2xl sm:h-48 sm:w-48" />
          <div className="absolute -bottom-4 -left-4 h-32 w-32 rounded-full bg-emerald-200/60 blur-2xl sm:h-48 sm:w-48" />

          <div className="relative overflow-hidden rounded-3xl border border-white bg-white p-2 shadow-2xl shadow-teal-950/10">
            <img
              src="/images/hero-orthodontic.jpg"
              alt="Orthodontic treatment and dental care at Shrihan Orthodontics & Dental Clinic in Bhugaon, Pune"
              width="1024"
              height="1024"
              fetchPriority="high"
              decoding="async"
              className="h-72 w-full rounded-2xl object-cover sm:h-96 lg:h-[520px]"
            />

            <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/60 bg-white/95 p-4 shadow-lg backdrop-blur sm:bottom-7 sm:left-7 sm:right-7 sm:p-5">
              <p className="text-base font-bold text-teal-950 sm:text-lg">
                Your journey to a healthier smile
              </p>

              <p className="mt-1 text-sm leading-6 text-gray-600">
                Talk to our clinic team about your dental care needs.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
