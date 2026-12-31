
const doctor = {
  name: 'Dr. Komal R Gosavi',
  qualification: 'BDS, MDS',
  specialty: 'Orthodontist',
  designation: 'Invisalign Provider',
  description:
    'Personalized orthodontic care focused on comprehensive treatment planning, healthy smiles, and confident results.',
  image: '/images/dr-komal-gosavi.jpeg',
  imageAlt:
    'Dr. Komal R Gosavi, BDS, MDS Orthodontist and Invisalign Provider at Shrihan Orthodontics & Dental Clinic, Bhugaon, Pune',
}

const WHATSAPP_NUMBER = '919545658572'

const WHATSAPP_MESSAGE =
  'Hello, I would like to enquire about a consultation at Shrihan Orthodontics & Dental Clinic. Please share the available appointment timings.'

const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE,
)}`

function Doctors() {
  return (
    <section id="doctors" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-700">
            Meet Our Doctor
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Care You Can Feel Confident About
          </h2>

          <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg">
            Receive personalized orthodontic care and discuss your treatment
            options directly with our doctor.
          </p>
        </div>

        {/* Single horizontal doctor card */}
        <div className="mx-auto mt-12 max-w-4xl lg:mt-16">
          <article className="group grid overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm transition duration-300 hover:shadow-xl md:grid-cols-2">
            {/* Doctor photo */}
            <div className="min-h-72 overflow-hidden bg-teal-50 sm:min-h-96">
              <img
                src={doctor.image}
                alt={doctor.imageAlt}
                loading="lazy"
                onError={(event) => {
                  event.currentTarget.src =
                    'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=800&q=85'
                }}
                className="block h-full min-h-72 w-full object-cover object-center transition duration-500 group-hover:scale-105 sm:min-h-96"
              />
            </div>

            {/* Doctor information */}
            <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
              <span className="text-xs font-bold uppercase tracking-widest text-teal-700">
                {doctor.specialty}
              </span>

              <h3 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">
                {doctor.name}
              </h3>

              <p className="mt-3 text-sm font-medium text-slate-500">
                {doctor.qualification}
              </p>

              <p className="mt-2 text-sm font-semibold text-teal-700">
                {doctor.designation}
              </p>

              <div className="my-5 h-1 w-16 rounded-full bg-teal-600" />

              <p className="text-sm leading-7 text-slate-600 sm:text-base">
                {doctor.description}
              </p>

              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex w-fit items-center gap-2 rounded-lg bg-teal-700 px-5 py-3 font-semibold text-white transition hover:bg-teal-800 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-4"
              >
                Request an appointment
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}

export default Doctors
