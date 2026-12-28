
import { useState } from 'react'
import { Link } from 'react-router-dom'

function AdminLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()

    // Authentication will be connected to Spring Boot later.
    window.alert('Login is not connected yet. Backend authentication will be added later.')
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl md:grid-cols-2">
        <section className="hidden flex-col justify-between bg-teal-900 p-10 text-white md:flex">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-2xl">
              ✦
            </div>

            <p className="mt-8 text-sm font-semibold uppercase tracking-[0.2em] text-teal-200">
              Shrihan Orthodontics
            </p>

            <h1 className="mt-4 text-4xl font-bold leading-tight">
              Clinic Management Portal
            </h1>

            <p className="mt-5 leading-7 text-teal-100">
              Manage appointment requests and help your clinic team keep
              daily operations organized.
            </p>
          </div>

          <p className="text-sm text-teal-200">
            Staff access only
          </p>
        </section>

        <section className="p-6 sm:p-10 lg:p-12">
          <Link
            to="/"
            className="text-sm font-semibold text-teal-800 hover:text-teal-950"
          >
            ← Back to clinic website
          </Link>

          <div className="mt-10">
            <p className="text-sm font-bold uppercase tracking-widest text-teal-700">
              Admin Portal
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
              Welcome back
            </h2>

            <p className="mt-3 leading-6 text-slate-600">
              Sign in with your clinic staff account.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label
                htmlFor="admin-email"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Email address
              </label>

              <input
                id="admin-email"
                type="email"
                autoComplete="username"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="staff@clinic.com"
                required
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Password
              </label>

              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter your password"
                  required
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 pr-20 outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  className="absolute inset-y-0 right-3 text-sm font-semibold text-teal-800"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-teal-800 px-5 py-3.5 font-semibold text-white transition hover:bg-teal-900 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-2"
            >
              Sign in
            </button>

            <p className="text-center text-xs leading-5 text-slate-500">
              Authorized clinic staff only. Secure sign-in will be enabled
              when the backend is connected.
            </p>
          </form>
        </section>
      </div>
    </main>
  )
}

export default AdminLogin
