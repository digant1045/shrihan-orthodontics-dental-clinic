
import Navbar from './components/Navbar'

function App() {
  return (
    <>
      <Navbar />

      <main
        id="home"
        className="flex min-h-[70vh] items-center justify-center bg-teal-50 px-4 py-16"
      >
        <div className="max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-teal-700">
            Your Smile, Our Priority
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-teal-950 sm:text-5xl">
            Welcome to Shrihan Orthodontics and Dental Clinic
          </h1>

          <p className="mt-5 text-base leading-7 text-gray-600 sm:text-lg">
            Compassionate dental care and personalized treatment for healthier,
            more confident smiles.
          </p>

          <a
            href="#appointment"
            className="mt-8 inline-flex rounded-lg bg-teal-700 px-6 py-3 font-semibold text-white transition hover:bg-teal-800"
          >
            Book an Appointment
          </a>
        </div>
      </main>
    </>
  )
}

export default App
