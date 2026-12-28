
import { useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const treatments = [
  {
    id: 'orthodontics',
    number: '01',
    title: 'Orthodontic Treatment',
    subtitle: 'Understand tooth alignment and bite correction.',
    overview:
      'Orthodontic treatment uses appliances to gradually move teeth and, where appropriate, improve the way the upper and lower teeth meet. The recommended approach depends on an individual dental assessment.',
    reasons: [
      'Crowded or overlapping teeth',
      'Gaps between teeth',
      'Certain bite alignment concerns',
    ],
    process: [
      'Dental examination and discussion of concerns',
      'Assessment and treatment planning, with records if needed',
      'Fitting a suitable appliance and attending follow-up visits',
    ],
    aftercare: [
      'Follow the orthodontist’s cleaning and appliance-care instructions.',
      'Attend scheduled adjustment and monitoring appointments.',
      'Wear retainers as prescribed after active treatment, if recommended.',
    ],
    image:
      'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1000&q=85',
    alt: 'Dental professional providing care in a clinic',
    imageLabel: 'Illustrative dental-care photograph',
  },
  {
    id: 'braces',
    number: '02',
    title: 'Braces',
    subtitle: 'Explore fixed orthodontic appliance options.',
    overview:
      'Braces use brackets and wires, or other components, to guide tooth movement over time. Your orthodontist can explain the available options and which may be appropriate for your situation.',
    reasons: [
      'Crowded or misaligned teeth',
      'Spacing concerns',
      'Selected bite problems',
    ],
    process: [
      'Orthodontic examination and planning',
      'Placement of braces when suitable',
      'Regular reviews and adjustments throughout treatment',
    ],
    aftercare: [
      'Brush carefully around brackets and wires.',
      'Follow advice about foods that may damage the appliance.',
      'Contact the clinic if a wire or bracket becomes loose or causes injury.',
    ],
    image:
      'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1000&q=85',
    alt: 'Dental equipment and oral-care setting',
    imageLabel: 'Illustrative dental-care photograph',
  },
  {
    id: 'clear-aligners',
    number: '03',
    title: 'Clear Aligners',
    subtitle: 'Learn about transparent, removable trays.',
    overview:
      'Clear aligners are custom-made trays designed to move teeth in planned stages. They are removable, but successful treatment usually depends on wearing them for the duration recommended by the treating dentist or orthodontist.',
    reasons: [
      'Some mild to moderate alignment concerns',
      'People who prefer a removable appliance',
      'Patients suitable for aligner treatment after assessment',
    ],
    process: [
      'Assessment to determine whether aligners are suitable',
      'Digital scans or impressions and a treatment plan, if indicated',
      'Use of a series of trays with professional monitoring',
    ],
    aftercare: [
      'Wear the trays according to your clinician’s instructions.',
      'Remove them for meals unless instructed otherwise.',
      'Clean the trays as directed and store them safely when removed.',
    ],
    image:
      'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1000&q=85',
    alt: 'Dental consultation in a clinical setting',
    imageLabel: 'Illustrative dental-care photograph',
  },
  {
    id: 'general-dentistry',
    number: '04',
    title: 'General Dentistry',
    subtitle: 'Care for common oral health concerns.',
    overview:
      'General dentistry includes examinations and the assessment and management of common dental problems. The care offered depends on the patient’s needs and the services available at the clinic.',
    reasons: [
      'Routine dental check-ups',
      'Tooth pain or sensitivity that needs assessment',
      'Concerns about teeth, gums, or oral hygiene',
    ],
    process: [
      'Discussion of symptoms and dental history',
      'Examination and investigations if required',
      'Explanation of findings and suitable treatment options',
    ],
    aftercare: [
      'Follow the specific instructions provided after your procedure.',
      'Maintain daily brushing and interdental cleaning.',
      'Seek dental advice promptly for persistent pain or swelling.',
    ],
    image:
      'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1000&q=85',
    alt: 'Dental professional working in a treatment room',
    imageLabel: 'Illustrative dental-care photograph',
  },
  {
    id: 'teeth-whitening',
    number: '05',
    title: 'Teeth Whitening',
    subtitle: 'Discuss options for tooth discoloration.',
    overview:
      'Professional teeth whitening uses suitable whitening products to lighten the colour of natural teeth. Results vary, and whitening does not change the colour of crowns, veneers, or fillings.',
    reasons: [
      'Certain types of surface or age-related staining',
      'Desire to discuss tooth shade and appearance',
      'A wish to understand professional whitening options',
    ],
    process: [
      'Dental assessment to identify possible causes of discoloration',
      'Discussion of suitability, benefits, limitations, and risks',
      'Whitening treatment if appropriate, following professional guidance',
    ],
    aftercare: [
      'Follow the clinician’s instructions for any prescribed products.',
      'Report significant or persistent sensitivity or gum irritation.',
      'Maintain oral hygiene and ask about ways to reduce new staining.',
    ],
    image:
      'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1000&q=85',
    alt: 'Dental clinic equipment',
    imageLabel: 'Illustrative dental-care photograph',
  },
  {
    id: 'preventive-care',
    number: '06',
    title: 'Preventive Dental Care',
    subtitle: 'Help maintain oral health over time.',
    overview:
      'Preventive dental care focuses on reducing the risk of oral health problems through good daily hygiene, appropriate check-ups, and professional preventive services when indicated.',
    reasons: [
      'Routine oral health monitoring',
      'Personalised brushing and flossing guidance',
      'Assessment of risk factors for tooth decay and gum disease',
    ],
    process: [
      'Review of oral health and relevant history',
      'Examination and advice tailored to individual needs',
      'Cleaning or other preventive services when appropriate',
    ],
    aftercare: [
      'Brush twice daily with fluoride toothpaste.',
      'Clean between teeth regularly using a suitable method.',
      'Follow the recommended recall schedule for dental reviews.',
    ],
    image:
      'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1000&q=85',
    alt: 'Oral health consultation',
    imageLabel: 'Illustrative dental-care photograph',
  },
]

function TreatmentsPage() {
  const [expandedTreatment, setExpandedTreatment] = useState(null)

  const toggleTreatment = (id) => {
    setExpandedTreatment((current) => (current === id ? null : id))
  }

  return (
    <>
      <Navbar />

      <main>
        {/* Page introduction */}
        <section className="bg-gradient-to-r from-teal-950 via-teal-900 to-teal-800">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-200">
              Shrihan Orthodontics & Dental Clinic
            </p>

            <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Explore Our Dental Treatments
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-8 text-teal-50 sm:text-lg">
              Learn about available dental care options, what treatment
              may involve, and general aftercare. Your dentist can help
              determine what is suitable for you.
            </p>

            <a
              href="/#appointment"
              className="mt-8 inline-flex items-center justify-center rounded-xl bg-white px-6 py-3.5 font-bold text-teal-950 transition hover:bg-teal-50 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-teal-900"
            >
              Book an Appointment
              <span className="ml-2" aria-hidden="true">→</span>
            </a>
          </div>
        </section>

        {/* Expandable treatment information */}
        <section className="bg-slate-50 px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-5xl">
            <div className="mb-10 text-center sm:mb-14">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-700">
                Our Services
              </p>

              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Find Out More About Each Treatment
              </h2>

              <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
                Select a treatment to explore an overview, the usual
                process, and general care guidance.
              </p>
            </div>

            <div className="space-y-5">
              {treatments.map((treatment) => {
                const isExpanded = expandedTreatment === treatment.id
                const panelId = `details-${treatment.id}`

                return (
                  <article
                    key={treatment.id}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
                  >
                    <div className="flex flex-col sm:flex-row">
                      <div className="flex min-w-0 flex-1 items-start gap-4 p-5 sm:items-center sm:p-6">
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-sm font-bold text-teal-800">
                          {treatment.number}
                        </span>

                        <div className="min-w-0 flex-1">
                          <h3 className="text-lg font-bold text-slate-900 sm:text-xl">
                            {treatment.title}
                          </h3>
                          <p className="mt-1 text-sm leading-6 text-slate-600">
                            {treatment.subtitle}
                          </p>
                        </div>
                      </div>

                      <div className="px-5 pb-5 sm:flex sm:items-center sm:px-6 sm:pb-0">
                        <button
                          type="button"
                          onClick={() => toggleTreatment(treatment.id)}
                          aria-expanded={isExpanded}
                          aria-controls={panelId}
                          className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-teal-200 px-4 py-3 text-sm font-semibold text-teal-800 transition hover:bg-teal-50 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:ring-offset-2 sm:w-auto"
                        >
                          {isExpanded ? 'Show Less' : 'Learn More'}
                          <span aria-hidden="true">
                            {isExpanded ? '−' : '+'}
                          </span>
                        </button>
                      </div>
                    </div>

                    {isExpanded && (
                      <div
                        id={panelId}
                        className="border-t border-slate-100 p-5 sm:p-7"
                      >
                        <div className="grid gap-7 md:grid-cols-2 md:gap-9">
                          <div>
                            <div className="overflow-hidden rounded-2xl bg-teal-50">
                              <img
                                src={treatment.image}
                                alt={treatment.alt}
                                loading="lazy"
                                className="h-64 w-full object-cover sm:h-80"
                              />
                            </div>
                            <p className="mt-2 text-xs text-slate-500">
                              {treatment.imageLabel}. Image is illustrative
                              and does not represent a specific patient outcome.
                            </p>
                          </div>

                          <div>
                            <h4 className="text-base font-bold text-slate-900">
                              About this treatment
                            </h4>
                            <p className="mt-2 text-sm leading-7 text-slate-600">
                              {treatment.overview}
                            </p>

                            <h4 className="mt-6 text-base font-bold text-slate-900">
                              Common reasons to seek advice
                            </h4>
                            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-600">
                              {treatment.reasons.map((reason) => (
                                <li key={reason}>{reason}</li>
                              ))}
                            </ul>

                            <h4 className="mt-6 text-base font-bold text-slate-900">
                              What to expect
                            </h4>
                            <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-6 text-slate-600">
                              {treatment.process.map((step) => (
                                <li key={step}>{step}</li>
                              ))}
                            </ol>
                          </div>
                        </div>

                        <div className="mt-8 rounded-xl bg-teal-50 p-5 sm:p-6">
                          <h4 className="font-bold text-teal-950">
                            General aftercare guidance
                          </h4>

                          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-700">
                            {treatment.aftercare.map((tip) => (
                              <li key={tip}>{tip}</li>
                            ))}
                          </ul>

                          <a
                            href="/#appointment"
                            className="mt-6 inline-flex items-center justify-center rounded-lg bg-teal-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-900 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2"
                          >
                            Request a Consultation
                            <span className="ml-2" aria-hidden="true">→</span>
                          </a>
                        </div>
                      </div>
                    )}
                  </article>
                )
              })}
            </div>

            <p className="mt-8 text-center text-xs leading-6 text-slate-500">
              This information is for general education only and is not a
              diagnosis or a substitute for advice from a qualified dental
              professional. Treatment suitability, risks, recovery, and
              results vary by individual.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}

export default TreatmentsPage
