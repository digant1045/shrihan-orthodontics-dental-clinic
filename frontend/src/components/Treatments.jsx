
import { useState } from 'react'

const treatments = [
  {
    number: '01',
    title: 'Preventive & Interceptive Orthodontics',
    description:
      'Early orthodontic care focused on guiding dental development, managing habits, and addressing developing orthodontic concerns.',
    icon: '✦',
    image: '/images/treatments/preventive-interceptive-orthodontics.jpg',
    details: [
      'Space maintainers and space regainers',
      'Habit-breaking appliances',
      'Early correction of developing malocclusions',
      'Growth modification in pediatric patients',
    ],
    imageAlt:
      'Preventive and early interceptive orthodontic treatment for children at Shrihan Orthodontics and Dental Clinic, Bhugaon, Pune',
  },
  {
    number: '02',
    title: 'Fixed Orthodontic Treatment',
    description:
      'Comprehensive fixed orthodontic treatment using different bracket systems and prescription techniques based on individual needs.',
    icon: '◇',
    image:
      'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1200&q=85',
    details: [
      'Metal / conventional braces',
      'Ceramic / tooth-colored braces',
      'Self-ligating bracket systems',
      'MBT / Roth prescription techniques',
    ],
    imageAlt:
      'Fixed orthodontic braces treatment for teeth alignment at a dental clinic in Pune',
  },
  {
    number: '03',
    title: 'Diagnostic & Treatment Planning',
    description:
      'Detailed assessment and treatment planning using clinical, radiographic, growth, and digital analysis.',
    icon: '⌕',
    image:
      'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&q=85',
    details: [
      'Comprehensive orthodontic assessment',
      'Cephalometric analysis and growth assessment',
      'Digital smile design and treatment simulation',
      'Interdisciplinary treatment planning',
    ],
    imageAlt:
      'Dental examination and orthodontic diagnostic assessment for personalized treatment planning',
  },
  {
    number: '04',
    title: 'Functional & Orthopedic Appliances',
    description:
      'Orthodontic and orthopedic appliance-based approaches designed according to the patient’s growth and treatment requirements.',
    icon: '✚',
    image: '/images/treatments/functional-orthopedic-appliances.jpg',
    details: [
      'Myofunctional appliances',
      'Orthopedic expansion appliances',
      'Face mask therapy',
    ],
    imageAlt:
      'Functional orthodontic and orthopedic dental appliances used in jaw growth guidance',
  },
  {
    number: '05',
    title: 'Correction of Malocclusion',
    description:
      'Treatment approaches for different bite, alignment, and jaw-related orthodontic concerns.',
    icon: '◇',
    image: '/images/treatments/correction-of-malocclusion.png',
    details: [
      'Crowding and spacing correction',
      'Deep bite / open bite management',
      'Anterior and posterior crossbite correction',
      'Class I, II, and III malocclusion management',
    ],
    imageAlt:
      'Orthodontic correction of malocclusion, teeth alignment and bite problems at a Pune dental clinic',
  },
  {
    number: '06',
    title: 'Clear Aligner Therapy',
    description:
      'Discreet orthodontic treatment using clear aligners with digital planning and staged tooth movement.',
    icon: '▱',
    image: '/images/treatments/clear-aligner-therapy.jpg',
    details: [
      'Clear aligner treatment',
      'Digital planning and aligner staging',
      'Minor to moderate malocclusion correction',
    ],
    imageAlt:
      'Transparent clear dental aligners for discreet orthodontic teeth straightening treatment in Pune',
  },
  {
    number: '07',
    title: 'Retention & Relapse Management',
    description:
      'Post-treatment care focused on maintaining orthodontic results and managing relapse when required.',
    icon: '♡',
    image: '/images/treatments/retention-relapse-management.jpg',
    details: [
      'Fixed and removable retainers',
      'Long-term retention protocols',
      'Relapse correction and maintenance',
    ],
    imageAlt:
      'Orthodontic retainers used to maintain teeth alignment after braces treatment',
  },
  {
    number: '08',
    title: 'Aesthetic & Adult Orthodontics',
    description:
      'Orthodontic treatment options focused on smile enhancement and the specific needs of adult patients.',
    icon: '✧',
    image: '/images/treatments/aesthetic-adult-orthodontics.jpg',
    details: [
      'Smile enhancement and smile designing',
      'Adult orthodontic treatment planning',
      'Lingual orthodontics',
    ],
    imageAlt:
      'Aesthetic adult orthodontic treatment for improved teeth alignment and smile appearance',
  },
  {
    number: '09',
    title: 'Surgical Orthodontics',
    description:
      'Orthodontic treatment coordinated with surgical care for patients requiring comprehensive jaw correction.',
    icon: '⚕',
    image: '/images/treatments/surgical-orthodontics.png',
    details: [
      'Pre-surgical orthodontic preparation',
      'Post-orthognathic surgery finishing',
      'Coordination with oral and maxillofacial surgeons',
    ],
    imageAlt:
      'Surgical orthodontic treatment planning for patients requiring corrective jaw surgery',
  },
]

function Treatments() {
  const [openTreatment, setOpenTreatment] = useState(null)

  const toggleTreatment = (number) => {
    setOpenTreatment(openTreatment === number ? null : number)
  }

  return (
    <section id="treatments" className="bg-slate-50 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-700">
            Our Treatments
          </p>

          <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Comprehensive Orthodontic Care
          </h2>

          <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg">
            Explore our orthodontic treatment options and specialized
            services designed around individual patient needs.
          </p>
        </div>

        {/* Treatment cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {treatments.map((treatment) => {
            const isOpen = openTreatment === treatment.number

            return (
              <article
                key={treatment.number}
                className="group overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-teal-100 hover:shadow-xl"
              >
                {/* Treatment image */}
                <div className="h-52 overflow-hidden bg-teal-50 sm:h-56">
                  <img
                    src={treatment.image}
                    alt={treatment.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Card content */}
                <div className="p-7 sm:p-8">
                  {/* Card top */}
                  <div className="flex items-center justify-between">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-3xl text-teal-800 transition group-hover:bg-teal-800 group-hover:text-white">
                      {treatment.icon}
                    </span>

                    <span className="text-sm font-semibold tracking-widest text-slate-300">
                      {treatment.number}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="mt-7 text-xl font-bold leading-snug text-slate-900">
                    {treatment.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
                    {treatment.description}
                  </p>

                  {/* Dropdown button */}
                  <button
                    type="button"
                    onClick={() => toggleTreatment(treatment.number)}
                    aria-expanded={isOpen}
                    className="mt-6 flex w-full items-center justify-between border-t border-slate-100 pt-5 text-left font-semibold text-teal-800 transition-colors duration-300 hover:text-teal-950 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-4"
                  >
                    <span>
                      {isOpen
                        ? 'Hide Treatment Details'
                        : 'View Treatment Details'}
                    </span>

                    <span
                      className={`text-xl transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    >
                      ↓
                    </span>
                  </button>

                  {/* Dropdown content */}
                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen
                        ? 'mt-5 grid-rows-[1fr] opacity-100'
                        : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="rounded-2xl bg-teal-50/70 p-4">
                        <p className="mb-3 text-xs font-bold uppercase tracking-[0.15em] text-teal-800">
                          Treatment Details
                        </p>

                        <ul className="space-y-2">
                          {treatment.details.map((detail) => (
                            <li
                              key={detail}
                              className="flex items-start gap-2 text-sm leading-6 text-slate-600"
                            >
                              <span
                                className="mt-1 text-teal-700"
                                aria-hidden="true"
                              >
                                •
                              </span>

                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Consultation link */}
                      <a
                        href="#contact"
                        className="mt-5 inline-flex items-center gap-2 font-semibold text-teal-800 transition hover:text-teal-950 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-4"
                      >
                        Book a consultation
                        <span
                          aria-hidden="true"
                          className="transition-transform group-hover:translate-x-1"
                        >
                          →
                        </span>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        {/* Disclaimer */}
        <p className="mt-8 text-center text-sm leading-6 text-slate-500">
          Treatment suitability is determined by a dental professional
          following an individual consultation.
        </p>
      </div>
    </section>
  )
}

export default Treatments
