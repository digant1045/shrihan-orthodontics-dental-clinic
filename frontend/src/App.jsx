import { Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Treatments from './components/Treatments'
import Doctors from './components/Doctors'
import Appointment from './components/Appointment'
import Contact from './components/Contact'
import Footer from './components/Footer'

import TreatmentsPage from './pages/TreatmentsPage'

function HomePage() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Treatments />
        <Doctors />
        <Appointment />
        <Contact />
      </main>

      <Footer />
    </>
  )
}

function App() {
  return (
    <Routes>
      {/* Public website */}
      <Route path="/" element={<HomePage />} />
      <Route path="/treatments" element={<TreatmentsPage />} />
    </Routes>
  )
}

export default App