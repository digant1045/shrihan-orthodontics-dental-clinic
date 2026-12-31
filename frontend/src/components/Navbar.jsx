
import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

const navigationLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Treatments', href: '/treatments' },
  { label: 'Our Doctors', href: '#doctors' },
  { label: 'Contact', href: '#contact' },
]

const WHATSAPP_NUMBER = '919545658572'

const WHATSAPP_MESSAGE =
  'Hello, I would like to enquire about a consultation at Shrihan Orthodontics & Dental Clinic. Please share the available appointment timings.'

const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE,
)}`

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  const closeMenu = () => setIsMenuOpen(false)

  const handleNavigation = (event, href) => {
    if (href.startsWith('#') && location.pathname !== '/') {
      event.preventDefault()
      closeMenu()
      navigate('/' + href)
    } else {
      closeMenu()
    }
  }

  const desktopLinkClass =
    "group relative inline-flex py-2 text-sm font-medium text-gray-700 transition-colors duration-300 hover:text-teal-700 focus-visible:text-teal-700 focus-visible:outline-none after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:rounded-full after:bg-teal-700 after:transition-transform after:duration-300 hover:after:scale-x-100 focus-visible:after:scale-x-100"

  return (
    <header className="sticky top-0 z-50 border-b border-teal-100 bg-white/95 shadow-sm backdrop-blur">
      <nav
        className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-4 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        {/* Clinic Logo and Name */}
        <Link
          to="/"
          onClick={closeMenu}
          className="flex min-w-0 items-center gap-3"
          aria-label="Shrihan Orthodontics and Dental Clinic home"
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-700 text-2xl font-bold text-white shadow-sm">
            S
          </span>

          <span className="min-w-0">
            <span className="block text-lg font-extrabold leading-tight tracking-tight text-teal-950 sm:text-xl">
              Shrihan
            </span>

            <span className="block text-xs font-semibold leading-tight text-teal-800 sm:text-sm">
              Orthodontics & Dental Clinic
            </span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-6 lg:flex">
          {navigationLinks.map((link) =>
            link.href.startsWith('/') ? (
              <Link
                key={link.label}
                to={link.href}
                className={desktopLinkClass}
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={link.label}
                href={link.href}
                onClick={(event) => handleNavigation(event, link.href)}
                className={desktopLinkClass}
              >
                {link.label}
              </a>
            ),
          )}

          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-teal-700 px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:bg-teal-800 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2"
          >
            Book on WhatsApp
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-teal-100 text-teal-900 transition hover:bg-teal-50 focus:outline-none focus:ring-2 focus:ring-teal-500 lg:hidden"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-label={
            isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
          }
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
        >
          {isMenuOpen ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 6l12 12M18 6L6 18"
              />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile navigation */}
      {isMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-teal-100 bg-white px-4 py-4 shadow-lg lg:hidden"
        >
          <div className="mx-auto flex max-w-[1440px] flex-col gap-1">
            {navigationLinks.map((link) =>
              link.href.startsWith('/') ? (
                <Link
                  key={link.label}
                  to={link.href}
                  onClick={closeMenu}
                  className="rounded-lg px-4 py-3 text-sm font-medium text-gray-700 transition hover:bg-teal-50 hover:text-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(event) => handleNavigation(event, link.href)}
                  className="rounded-lg px-4 py-3 text-sm font-medium text-gray-700 transition hover:bg-teal-50 hover:text-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                >
                  {link.label}
                </a>
              ),
            )}

            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 rounded-lg bg-teal-700 px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-teal-800"
            >
              Book on WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
