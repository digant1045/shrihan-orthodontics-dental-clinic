const WHATSAPP_NUMBER = '919545658572'

const WHATSAPP_MESSAGE =
  'Hello, I would like to enquire about a consultation at Shrihan Orthodontics & Dental Clinic. Please share the available appointment timings.'

const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE,
)}`

function Appointment() {
  return (
    <section
      id="appointment"
      className="bg-slate-50 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-700">
            Book a Consultation
          </p>

          <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Start Your Smile Journey
          </h2>

          <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg">
            Have questions about your orthodontic treatment or want to
            schedule a consultation? Connect with our clinic directly
            on WhatsApp.
          </p>
        </div>

        {/* Main WhatsApp panel */}
        <div className="mt-12 overflow-hidden rounded-3xl border border-teal-100 bg-white shadow-sm lg:mt-16">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
            {/* Left content */}
            <div className="p-7 sm:p-10 lg:p-12">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-2xl text-teal-800">
                ✦
              </div>

              <p className="mt-6 text-sm font-bold uppercase tracking-[0.15em] text-teal-700">
                Speak With Our Clinic
              </p>

              <h3 className="mt-3 text-2xl font-bold leading-tight text-slate-900 sm:text-3xl">
                Conveniently connect with us on WhatsApp
              </h3>

              <p className="mt-5 max-w-xl leading-7 text-slate-600">
                Whether you are considering orthodontic treatment,
                looking for more information, or ready to schedule a
                consultation, our clinic team is just a message away.
              </p>

              {/* Benefits */}
              <div className="mt-7 space-y-4">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-50 text-sm font-bold text-teal-800">
                    ✓
                  </span>

                  <div>
                    <p className="font-semibold text-slate-900">
                      Easy appointment enquiries
                    </p>

                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      Ask about consultation availability and suitable timings.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-50 text-sm font-bold text-teal-800">
                    ✓
                  </span>

                  <div>
                    <p className="font-semibold text-slate-900">
                      Direct communication
                    </p>

                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      Connect directly with the clinic through WhatsApp.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-50 text-sm font-bold text-teal-800">
                    ✓
                  </span>

                  <div>
                    <p className="font-semibold text-slate-900">
                      Simple and convenient
                    </p>

                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      No lengthy appointment form is required.
                    </p>
                  </div>
                </div>
              </div>

              {/* WhatsApp button */}
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center justify-center gap-3 rounded-full bg-green-600 px-8 py-3.5 font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-green-700 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-green-600 focus:ring-offset-2 active:scale-[0.98]"
              >
                <span
                  className="text-lg"
                  aria-hidden="true"
                >
                  💬
                </span>

                Chat With Us on WhatsApp

                <span aria-hidden="true">
                  →
                </span>
              </a>

              <p className="mt-4 text-xs leading-5 text-slate-500">
                Clicking the button will open WhatsApp with a pre-filled
                enquiry message.
              </p>
            </div>

            {/* Right visual panel */}
            <div className="relative flex min-h-[360px] items-center justify-center overflow-hidden bg-teal-900 p-8 sm:p-10 lg:min-h-full lg:p-12">
              {/* Decorative circles */}
              <div
                className="absolute -right-20 -top-20 h-56 w-56 rounded-full border border-teal-700/60"
                aria-hidden="true"
              />

              <div
                className="absolute -bottom-24 -left-20 h-64 w-64 rounded-full border border-teal-700/60"
                aria-hidden="true"
              />

              <div
                className="absolute right-12 top-16 h-3 w-3 rounded-full bg-teal-300/70"
                aria-hidden="true"
              />

              <div
                className="absolute bottom-20 left-12 h-2 w-2 rounded-full bg-teal-300/60"
                aria-hidden="true"
              />

              {/* Main content */}
              <div className="relative z-10 max-w-sm text-center">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white/10 text-4xl ring-1 ring-white/20">
                  💬
                </div>

                <p className="mt-6 text-sm font-bold uppercase tracking-[0.2em] text-teal-200">
                  WhatsApp Business
                </p>

                <h3 className="mt-3 text-2xl font-bold leading-tight text-white sm:text-3xl">
                  Let&apos;s talk about your smile.
                </h3>

                <p className="mt-4 text-sm leading-6 text-teal-100">
                  Send us a message to begin your enquiry and take the
                  next step toward your orthodontic care.
                </p>

                <div className="mt-7 inline-flex items-center rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-medium text-white backdrop-blur-sm">
                  Available through WhatsApp
                </div>
              </div>
            </div>
          </div>

          {/* Bottom strip */}
          <div className="border-t border-slate-100 bg-slate-50 px-6 py-4 text-center">
            <p className="text-sm text-slate-500">
              <span className="font-semibold text-slate-700">
                Shrihan Orthodontics & Dental Clinic
              </span>
              {' '}— Your orthodontic care, one conversation away.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Appointment