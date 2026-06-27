import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useCart } from '@/context/CartContext'
import clsx from 'clsx'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Products' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { itemCount, openDrawer } = useCart()
  const location = useLocation()
  
  // Is it the homepage with the dark hero video at the top?
  const isHome = location.pathname === '/'
  // Should we force dark mode for the navbar? (Only on home page when NOT scrolled)
  const forceDark = isHome && !scrolled

  useEffect(() => {
    const onScroll = (e: any) => {
      const target = e?.target as HTMLElement
      const scrollPos = window.scrollY || document.documentElement.scrollTop || (target && target.scrollTop) || 0
      setScrolled(scrollPos > 40)
    }
    onScroll(null)
    window.addEventListener('scroll', onScroll, { passive: true, capture: true })
    return () => window.removeEventListener('scroll', onScroll, { capture: true })
  }, [])

  return (
    <>
      <header
        className={clsx(
          "sticky top-0 z-50 w-full transition-all duration-300 text-text-primary",
          forceDark && "theme-dark"
        )}
        style={{
          background: scrolled 
            ? 'color-mix(in srgb, var(--color-bg) 98%, transparent)' 
            : forceDark 
              ? 'transparent' 
              : 'color-mix(in srgb, var(--color-bg) 80%, transparent)',
          backdropFilter: (scrolled || !forceDark) ? 'blur(24px)' : 'none',
          WebkitBackdropFilter: (scrolled || !forceDark) ? 'blur(24px)' : 'none',
          borderBottom: scrolled ? '1px solid var(--color-border)' : '1px solid transparent',
        }}
      >
        <div
          className="flex items-center justify-between"
          style={{ padding: '0 var(--container-px)', height: '64px', width: '100%' }}
        >
          {/* Logo — LEFT (adapts by switching images and blend modes) */}
          <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', flexShrink: 0 }}>
            <img
              src={forceDark ? "/logo-transparent.png" : "/logo.png"}
              alt="Magnum Innovations"
              style={{ 
                height: '38px', 
                width: 'auto', 
                objectFit: 'contain',
                mixBlendMode: forceDark ? 'normal' : 'multiply',
                transition: 'all 0.3s ease'
              }}
            />
          </Link>

          {/* RIGHT: nav links + actions */}
          <div className="flex items-center gap-6">
            {/* Desktop nav links */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map(link => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    clsx('nav-link uppercase', isActive && 'active')
                  }
                  style={{ letterSpacing: '0.1em', fontSize: '0.75rem' }}
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            {/* Shop Now — desktop only */}
            <Link to="/products" className="btn-ghost hidden md:inline-flex">
              Shop now
            </Link>

            {/* Cart */}
            <button
              onClick={openDrawer}
              className="relative flex items-center justify-center min-h-[44px] min-w-[44px]"
              style={{ color: 'var(--color-text-secondary)', background: 'none', border: 'none', cursor: 'pointer' }}
              aria-label="Open cart"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
              </svg>
              {itemCount > 0 && (
                <span
                  className="absolute -top-1 -right-1 flex items-center justify-center text-xs font-medium"
                  style={{
                    background: 'var(--color-text-primary)',
                    color: '#0d0d0d',
                    width: '18px',
                    height: '18px',
                    fontSize: '0.6rem',
                    letterSpacing: 0,
                  }}
                >
                  {itemCount > 9 ? '9+' : itemCount}
                </span>
              )}
            </button>

            {/* Hamburger — mobile only */}
            <button
              onClick={() => setMenuOpen(true)}
              className="md:hidden flex flex-col justify-center gap-[5px] min-h-[44px] min-w-[44px] items-center"
              style={{ background: 'none', border: 'none', cursor: 'pointer' }}
              aria-label="Open menu"
            >
              {[0, 1, 2].map(i => (
                <span
                  key={i}
                  className="block w-6"
                  style={{ height: '1px', background: 'var(--color-text-primary)' }}
                />
              ))}
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen mobile overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col"
          style={{ background: '#0d0d0d' }}
        >
          <div className="flex justify-end" style={{ padding: '20px var(--container-px)' }}>
            <button
              onClick={() => setMenuOpen(false)}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center"
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-primary)' }}
              aria-label="Close menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <nav className="flex-1 flex flex-col justify-center items-center gap-8">
            {navLinks.map(link => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMenuOpen(false)}
                style={{ fontSize: '2rem', fontFamily: '\"Space Grotesk\", system-ui, sans-serif', fontWeight: 400, color: 'var(--color-text-primary)', textDecoration: 'none' }}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </>
  )
}
