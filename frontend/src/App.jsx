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
import AdminLogin from './pages/admin/AdminLogin'
import AdminDashboard from './pages/admin/AdminDashboard'
import AppointmentsPage from './pages/admin/AppointmentsPage'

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

      {/* Admin portal */}
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin/dashboard" element={<AdminDashboard />} />
      <Route path="/admin/appointments" element={<AppointmentsPage />} />
    </Routes>
  )
}

export default App