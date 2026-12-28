
import { useState } from "react";
import { Link } from "react-router-dom";

const initialAppointments = [
  {
    id: 1,
    patient: "Sample Patient 1",
    treatment: "Braces Consultation",
    doctor: "Dr. Shrihan",
    date: "20 Oct 2026",
    time: "10:00 AM",
    status: "Pending",
  },
  {
    id: 2,
    patient: "Sample Patient 2",
    treatment: "Teeth Cleaning",
    doctor: "Dr. Shrihan",
    date: "20 Oct 2026",
    time: "11:30 AM",
    status: "Confirmed",
  },
  {
    id: 3,
    patient: "Sample Patient 3",
    treatment: "Root Canal",
    doctor: "Dr. Shrihan",
    date: "21 Oct 2026",
    time: "12:00 PM",
    status: "Pending",
  },
  {
    id: 4,
    patient: "Sample Patient 4",
    treatment: "Dental Checkup",
    doctor: "Dr. Shrihan",
    date: "22 Oct 2026",
    time: "02:00 PM",
    status: "Confirmed",
  },
];

const statusStyles = {
  Pending: "bg-amber-100 text-amber-700",
  Confirmed: "bg-emerald-100 text-emerald-700",
  Cancelled: "bg-red-100 text-red-700",
};

function AppointmentsPage() {
  const [appointments, setAppointments] = useState(initialAppointments);
  const [statusFilter, setStatusFilter] = useState("All");
  const [treatmentFilter, setTreatmentFilter] = useState("All");

  const pendingCount = appointments.filter(
    (appointment) => appointment.status === "Pending"
  ).length;

  const confirmedCount = appointments.filter(
    (appointment) => appointment.status === "Confirmed"
  ).length;

  const cancelledCount = appointments.filter(
    (appointment) => appointment.status === "Cancelled"
  ).length;

  const filteredAppointments = appointments.filter((appointment) => {
    const matchesStatus =
      statusFilter === "All" || appointment.status === statusFilter;

    const matchesTreatment =
      treatmentFilter === "All" ||
      appointment.treatment === treatmentFilter;

    return matchesStatus && matchesTreatment;
  });

  function updateAppointmentStatus(id, newStatus) {
    const action = newStatus === "Confirmed" ? "confirm" : "cancel";

    const shouldUpdate = window.confirm(
      `Are you sure you want to ${action} this appointment?`
    );

    if (!shouldUpdate) return;

    setAppointments((currentAppointments) =>
      currentAppointments.map((appointment) =>
        appointment.id === id
          ? { ...appointment, status: newStatus }
          : appointment
      )
    );
  }

  function resetFilters() {
    setStatusFilter("All");
    setTreatmentFilter("All");
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className="w-full bg-slate-900 px-5 py-6 text-white md:fixed md:inset-y-0 md:left-0 md:flex md:w-64 md:flex-col">
        <Link to="/" className="block">
          <h1 className="text-xl font-bold">Shrihan Dental</h1>
          <p className="mt-1 text-sm text-slate-400">
            Admin Panel
          </p>
        </Link>

        <nav className="mt-8 flex flex-col gap-2">
          <Link
            to="/admin/dashboard"
            className="rounded-lg px-4 py-3 text-slate-300 transition hover:bg-slate-800 hover:text-white"
          >
            Dashboard
          </Link>

          <Link
            to="/admin/appointments"
            className="rounded-lg bg-teal-600 px-4 py-3 font-medium text-white"
          >
            Appointments
          </Link>

          <Link
            to="/"
            className="rounded-lg px-4 py-3 text-slate-300 transition hover:bg-slate-800 hover:text-white"
          >
            View Website
          </Link>
        </nav>

        <div className="mt-8 border-t border-slate-700 pt-5 md:mt-auto">
          <p className="text-sm text-slate-400">
            Admin Demo
          </p>
          <p className="mt-1 text-sm font-medium">
            Clinic Management
          </p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="min-w-0 px-4 py-6 sm:px-6 lg:px-10 md:ml-64 md:py-8">
        {/* Header */}
        <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-teal-700">
              Clinic Management
            </p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
              Appointments
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              View and manage patient appointment requests.
            </p>
          </div>

          <Link
            to="/admin/dashboard"
            className="inline-flex w-fit items-center justify-center rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            Back to Dashboard
          </Link>
        </header>

        {/* Demo Notice */}
        <div className="mb-6 rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-800">
          <p className="font-semibold">Demo appointment data</p>
          <p className="mt-1">
            These are sample records. Changes are temporary and will reset
            when the page is refreshed. The page is not connected to the
            database or a real appointment booking system yet.
          </p>
        </div>

        {/* Summary Cards */}
        <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <SummaryCard
            title="Total Appointments"
            count={appointments.length}
            color="slate"
          />
          <SummaryCard
            title="Pending"
            count={pendingCount}
            color="amber"
          />
          <SummaryCard
            title="Confirmed"
            count={confirmedCount}
            color="emerald"
          />
          <SummaryCard
            title="Cancelled"
            count={cancelledCount}
            color="red"
          />
        </section>

        {/* Filters */}
        <section className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4">
            <h3 className="text-lg font-bold text-slate-900">
              Filter Appointments
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Select a treatment and status to narrow down the list.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="treatmentFilter"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Treatment
              </label>

              <select
                id="treatmentFilter"
                value={treatmentFilter}
                onChange={(event) => setTreatmentFilter(event.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-3 text-sm text-slate-700 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
              >
                <option value="All">All Treatments</option>
                <option value="Braces Consultation">
                  Braces Consultation
                </option>
                <option value="Teeth Cleaning">Teeth Cleaning</option>
                <option value="Root Canal">Root Canal</option>
                <option value="Dental Checkup">Dental Checkup</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="statusFilter"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Appointment Status
              </label>

              <select
                id="statusFilter"
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-3 text-sm text-slate-700 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
              >
                <option value="All">All Statuses</option>
                <option value="Pending">Pending</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-slate-500">
              Showing{" "}
              <span className="font-semibold text-slate-800">
                {filteredAppointments.length}
              </span>{" "}
              of {appointments.length} appointments
            </p>

            <button
              type="button"
              onClick={resetFilters}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              Reset Filters
            </button>
          </div>
        </section>

        {/* Appointment List */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 px-5 py-5">
            <h3 className="text-lg font-bold text-slate-900">
              Appointment List
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Review appointment details and update pending requests.
            </p>
          </div>

          {filteredAppointments.length === 0 ? (
            <div className="px-5 py-12 text-center">
              <h4 className="font-semibold text-slate-800">
                No appointments found
              </h4>
              <p className="mt-2 text-sm text-slate-500">
                Try changing the treatment or status filter.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-teal-800"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <>
              {/* Desktop Table */}
              <div className="hidden overflow-x-auto lg:block">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                    <tr>
                      <th className="px-5 py-4 font-semibold">Patient</th>
                      <th className="px-5 py-4 font-semibold">Treatment</th>
                      <th className="px-5 py-4 font-semibold">Doctor</th>
                      <th className="px-5 py-4 font-semibold">Date & Time</th>
                      <th className="px-5 py-4 font-semibold">Status</th>
                      <th className="px-5 py-4 font-semibold">Actions</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {filteredAppointments.map((appointment) => (
                      <tr key={appointment.id} className="hover:bg-slate-50">
                        <td className="px-5 py-4 font-semibold text-slate-800">
                          {appointment.patient}
                        </td>
                        <td className="px-5 py-4 text-slate-600">
                          {appointment.treatment}
                        </td>
                        <td className="px-5 py-4 text-slate-600">
                          {appointment.doctor}
                        </td>
                        <td className="px-5 py-4 text-slate-600">
                          <p>{appointment.date}</p>
                          <p className="mt-1 text-xs text-slate-400">
                            {appointment.time}
                          </p>
                        </td>
                        <td className="px-5 py-4">
                          <StatusBadge status={appointment.status} />
                        </td>
                        <td className="px-5 py-4">
                          <AppointmentActions
                            appointment={appointment}
                            onUpdate={updateAppointmentStatus}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile and Tablet Cards */}
              <div className="grid grid-cols-1 gap-4 p-4 lg:hidden">
                {filteredAppointments.map((appointment) => (
                  <article
                    key={appointment.id}
                    className="rounded-xl border border-slate-200 p-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h4 className="font-bold text-slate-900">
                          {appointment.patient}
                        </h4>
                        <p className="mt-1 text-sm text-teal-700">
                          {appointment.treatment}
                        </p>
                      </div>

                      <StatusBadge status={appointment.status} />
                    </div>

                    <div className="mt-4 grid grid-cols-1 gap-3 border-t border-slate-100 pt-4 sm:grid-cols-2">
                      <Detail label="Doctor" value={appointment.doctor} />
                      <Detail label="Date" value={appointment.date} />
                      <Detail label="Time" value={appointment.time} />
                    </div>

                    <div className="mt-4">
                      <AppointmentActions
                        appointment={appointment}
                        onUpdate={updateAppointmentStatus}
                      />
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}
        </section>

        <footer className="py-6 text-center text-xs text-slate-400">
          Shrihan Orthodontics & Dental Clinic · Admin Demo
        </footer>
      </main>
    </div>
  );
}

function SummaryCard({ title, count, color }) {
  const colorStyles = {
    slate: "bg-slate-100 text-slate-700",
    amber: "bg-amber-100 text-amber-700",
    emerald: "bg-emerald-100 text-emerald-700",
    red: "bg-red-100 text-red-700",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div
        className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl text-lg font-bold ${colorStyles[color]}`}
      >
        {count}
      </div>
      <p className="text-sm text-slate-500">{title}</p>
      <p className="mt-1 text-2xl font-bold text-slate-900">{count}</p>
    </div>
  );
}

function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[status]}`}
    >
      {status}
    </span>
  );
}

function Detail({ label, value }) {
  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
        {label}
      </p>
      <p className="mt-1 text-sm font-medium text-slate-700">{value}</p>
    </div>
  );
}

function AppointmentActions({ appointment, onUpdate }) {
  if (appointment.status !== "Pending") {
    return (
      <span className="text-xs text-slate-400">
        No actions available
      </span>
    );
  }

  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        onClick={() => onUpdate(appointment.id, "Confirmed")}
        className="rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700"
      >
        Confirm
      </button>

      <button
        type="button"
        onClick={() => onUpdate(appointment.id, "Cancelled")}
        className="rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50"
      >
        Cancel
      </button>
    </div>
  );
}

export default AppointmentsPage;
