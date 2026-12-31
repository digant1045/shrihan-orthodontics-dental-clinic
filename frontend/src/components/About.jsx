
const WHATSAPP_NUMBER = '919545658572'

const WHATSAPP_MESSAGE =
  'Hello, I would like to enquire about a consultation at Shrihan Orthodontics & Dental Clinic. Please share the available appointment timings.'

const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE,
)}`

function About() {
  return (
    <section id="about" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">

        {/* Clinic image */}
        <div className="relative">
          <img
            src="/images/about-orthodontic-consultation.jpg"
            alt="Orthodontic consultation and personalized dental care at Shrihan Orthodontics & Dental Clinic in Bhugaon, Pune"
            loading="lazy"
            className="h-72 w-full rounded-3xl object-cover shadow-lg sm:h-96 lg:h-[460px]"
          />

          <div className="absolute -bottom-5 right-4 rounded-2xl bg-teal-800 px-5 py-4 text-white shadow-xl sm:right-8 sm:px-7">
            <p className="text-lg font-bold sm:text-xl">
              Your Smile Matters
            </p>

            <p className="mt-1 text-sm text-teal-100">
              Care with comfort and confidence
            </p>
          </div>
        </div>

        {/* About content */}
        <div className="pt-4 lg:pt-0">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-700">
            About Our Clinic
          </p>

          <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Helping You Smile With Confidence
          </h2>

          <p className="mt-6 text-base leading-8 text-slate-600">
            At Shrihan Orthodontics and Dental Clinic, we believe that
            every smile deserves thoughtful care. Our goal is to help
            patients feel comfortable, informed, and confident throughout
            their dental care journey.
          </p>

          <p className="mt-4 text-base leading-8 text-slate-600">
            From routine dental check-ups to orthodontic consultations,
            we aim to provide a welcoming environment and personalized
            treatment guidance based on each patient's needs.
          </p>

          {/* Clinic values */}
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <div className="rounded-2xl bg-teal-50 p-5">
              <h3 className="font-bold text-teal-900">
                Patient-Focused Care
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                Clear communication and attention to individual needs.
              </p>
            </div>

            <div className="rounded-2xl bg-emerald-50 p-5">
              <h3 className="font-bold text-teal-900">
                A Welcoming Experience
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                A supportive approach to help patients feel at ease.
              </p>
            </div>
          </div>

          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-teal-800 px-7 py-3.5 font-semibold text-white transition hover:bg-teal-900 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2"
          >
            Book a Consultation

            <span className="ml-2" aria-hidden="true">
              →
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}

export default About
