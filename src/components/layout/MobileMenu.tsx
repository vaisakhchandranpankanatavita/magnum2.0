import { useEffect } from 'react'
import { NavLink } from 'react-router-dom'

interface MobileMenuProps {
  open: boolean
  onClose: () => void
  links: Array<{ to: string; label: string }>
}

export function MobileMenu({ open, onClose, links }: MobileMenuProps) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [open])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 md:hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
        aria-hidden
      />

      {/* Drawer */}
      <div className="absolute top-0 right-0 h-full w-72 bg-white shadow-xl flex flex-col">
        <div className="flex items-center justify-between px-5 py-4 border-b border-neutral-100">
          <span className="font-display font-bold text-xl text-brand-600">Menu</span>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-neutral-500 hover:bg-neutral-50 min-h-[2.75rem] min-w-[2.75rem] flex items-center justify-center"
            aria-label="Close menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <nav className="flex-1 px-4 py-6">
          <ul className="flex flex-col gap-1">
            {links.map(link => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `block px-4 py-3 rounded-lg font-medium text-base min-h-[2.75rem] flex items-center transition-colors ${
                      isActive
                        ? 'text-brand-600 bg-brand-50'
                        : 'text-neutral-700 hover:text-brand-600 hover:bg-neutral-50'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="px-5 py-4 border-t border-neutral-100 text-sm text-neutral-500">
          <p>Magnum Innovations</p>
          <p>Kochi, Kerala</p>
        </div>
      </div>
    </div>
  )
}
