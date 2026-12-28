import { Link } from 'react-router-dom'

const stats = [
  {
    title: 'Total Appointments',
    value: '24',
    description: 'All appointment requests',
    color: 'text-slate-900',
  },
  {
    title: 'Pending Requests',
    value: '08',
    description: 'Awaiting approval',
    color: 'text-amber-700',
  },
  {
    title: 'Confirmed',
    value: '12',
    description: 'Approved appointments',
    color: 'text-green-700',
  },
  {
    title: 'Cancelled',
    value: '04',
    description: 'Cancelled appointments',
    color: 'text-red-700',
  },
]

const appointments = [
  {
    id: 1,
    patient: 'Sample Patient 1',
    treatment: 'Braces Consultation',
    doctor: 'Dr. Shrihan',
    date: '20 Oct 2026',
    time: '10:00 AM',
    status: 'Pending',
  },
  {
    id: 2,
    patient: 'Sample Patient 2',
    treatment: 'Teeth Cleaning',
    doctor: 'Dr. Shrihan',
    date: '20 Oct 2026',
    time: '11:30 AM',
    status: 'Confirmed',
  },
  {
    id: 3,
    patient: 'Sample Patient 3',
    treatment: 'Root Canal',
    doctor: 'Dr. Shrihan',
    date: '21 Oct 2026',
    time: '12:00 PM',
    status: 'Pending',
  },
  {
    id: 4,
    patient: 'Sample Patient 4',
    treatment: 'Dental Checkup',
    doctor: 'Dr. Shrihan',
    date: '22 Oct 2026',
    time: '02:00 PM',
    status: 'Confirmed',
  },
  {
    id: 5,
    patient: 'Sample Patient 5',
    treatment: 'Orthodontic Consultation',
    doctor: 'Dr. Shrihan',
    date: '23 Oct 2026',
    time: '09:30 AM',
    status: 'Pending',
  },
  {
    id: 6,
    patient: 'Sample Patient 6',
    treatment: 'Teeth Whitening',
    doctor: 'Dr. Shrihan',
    date: '23 Oct 2026',
    time: '01:00 PM',
    status: 'Confirmed',
  },
]

function StatusBadge({ status }) {
  const styles = {
    Pending: 'bg-amber-100 text-amber-800',
    Confirmed: 'bg-green-100 text-green-800',
    Cancelled: 'bg-red-100 text-red-800',
  }

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
        styles[status] || styles.Pending
      }`}
    >
      {status}
    </span>
  )
}

function AdminDashboard() {
  return (
    <div className="min-h-screen bg-slate-50 md:flex">
      {/* Fixed sidebar on desktop */}
      <aside className="bg-teal-950 px-5 py-6 text-white md:fixed md:inset-y-0 md:left-0 md:flex md:w-64 md:flex-col">
        <Link to="/" className="text-lg font-bold">
          Shrihan Dental Clinic
        </Link>

        <p className="mt-2 text-xs text-teal-200">
          Clinic Management
        </p>

        <nav className="mt-8 flex gap-2 overflow-x-auto md:flex-col">
          <Link
            to="/admin/dashboard"
            className="shrink-0 rounded-lg bg-teal-800 px-4 py-3 text-sm font-semibold text-white"
          >
            Dashboard
          </Link>

          <Link
            to="/admin/appointments"
            className="shrink-0 rounded-lg px-4 py-3 text-sm text-teal-100 transition hover:bg-teal-900"
          >
            Appointments
          </Link>

          <Link
            to="/admin/login"
            className="shrink-0 rounded-lg px-4 py-3 text-sm text-teal-100 transition hover:bg-teal-900"
          >
            Login Preview
          </Link>
        </nav>

        <div className="mt-8 border-t border-teal-800 pt-5 text-xs text-teal-300 md:mt-auto">
          Admin Portal
          <p className="mt-1">Demo version</p>
        </div>
      </aside>

      {/* Scrollable dashboard content */}
      <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8 md:ml-64">
        <header className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-teal-700">
              Clinic Administration
            </p>

            <h1 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
              Admin Dashboard
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Monitor clinic appointments and daily activity.
            </p>
          </div>

          <Link
            to="/admin/appointments"
            className="inline-flex w-fit items-center justify-center rounded-xl bg-teal-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-900"
          >
            View Appointments
          </Link>
        </header>

        <section className="mb-8 rounded-2xl bg-gradient-to-r from-teal-900 to-teal-700 p-6 text-white sm:p-8">
          <p className="text-sm font-medium text-teal-100">
            Welcome to your clinic portal
          </p>

          <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
            Manage your clinic efficiently
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-teal-100">
            Review appointment requests and keep track of their current status
            from one place.
          </p>

          <Link
            to="/admin/appointments"
            className="mt-6 inline-flex rounded-lg bg-white px-5 py-3 text-sm font-semibold text-teal-900 transition hover:bg-teal-50"
          >
            Manage Appointments →
          </Link>
        </section>

        <section className="mb-8">
          <div className="mb-4">
            <h2 className="text-lg font-bold text-slate-900">
              Appointment Overview
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Summary of sample appointment records.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <article
                key={stat.title}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <p className="text-sm font-medium text-slate-500">
                  {stat.title}
                </p>

                <p className={`mt-3 text-3xl font-bold ${stat.color}`}>
                  {stat.value}
                </p>

                <p className="mt-2 text-xs text-slate-500">
                  {stat.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mb-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-3 border-b border-slate-200 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Recent Appointments
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Latest sample appointment requests.
              </p>
            </div>

            <Link
              to="/admin/appointments"
              className="text-sm font-semibold text-teal-800 hover:text-teal-950"
            >
              View all →
            </Link>
          </div>

          {/* Desktop and tablet table */}
          <div className="hidden md:block">
            <table className="w-full table-fixed text-left">
              <thead className="bg-slate-50">
                <tr className="text-xs uppercase tracking-wide text-slate-500">
                  <th className="w-[22%] px-4 py-4 font-semibold">Patient</th>
                  <th className="w-[23%] px-4 py-4 font-semibold">Treatment</th>
                  <th className="w-[20%] px-4 py-4 font-semibold">Date & Time</th>
                  <th className="w-[17%] px-4 py-4 font-semibold">Status</th>
                  <th className="w-[18%] px-4 py-4 font-semibold">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {appointments.map((appointment) => (
                  <tr key={appointment.id} className="text-sm">
                    <td className="break-words px-4 py-4 font-medium text-slate-800">
                      {appointment.patient}
                    </td>

                    <td className="break-words px-4 py-4 text-slate-600">
                      {appointment.treatment}
                    </td>

                    <td className="break-words px-4 py-4 text-slate-600">
                      <p>{appointment.date}</p>
                      <p className="mt-1 text-xs text-slate-400">
                        {appointment.time}
                      </p>
                    </td>

                    <td className="px-4 py-4">
                      <StatusBadge status={appointment.status} />
                    </td>

                    <td className="px-4 py-4">
                      <Link
                        to="/admin/appointments"
                        className="font-semibold text-teal-800 hover:text-teal-950"
                      >
                        Manage
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile appointment cards */}
          <div className="divide-y divide-slate-100 md:hidden">
            {appointments.map((appointment) => (
              <article key={appointment.id} className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="break-words font-semibold text-slate-900">
                      {appointment.patient}
                    </h3>

                    <p className="mt-1 text-sm text-slate-600">
                      {appointment.treatment}
                    </p>
                  </div>

                  <StatusBadge status={appointment.status} />
                </div>

                <p className="mt-3 text-sm text-slate-600">
                  {appointment.date} · {appointment.time}
                </p>

                <Link
                  to="/admin/appointments"
                  className="mt-4 inline-block text-sm font-semibold text-teal-800"
                >
                  Manage appointment →
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="mb-8 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <article className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="font-bold text-slate-900">
              Quick Actions
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Open appointment management to review requests and change their
              status.
            </p>

            <Link
              to="/admin/appointments"
              className="mt-5 inline-flex rounded-lg bg-teal-800 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-900"
            >
              Open Appointments
            </Link>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="font-bold text-slate-900">
              System Status
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Frontend prototype is running. Spring Boot authentication and
              database integration are not connected yet.
            </p>

            <span className="mt-4 inline-flex rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
              Demo mode
            </span>
          </article>
        </section>

        <footer className="border-t border-slate-200 py-5 text-center text-xs text-slate-500">
          © 2026 Shrihan Orthodontics & Dental Clinic · Admin Portal
        </footer>
      </main>
    </div>
  )
}

export default AdminDashboard