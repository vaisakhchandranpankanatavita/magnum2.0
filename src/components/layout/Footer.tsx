import { Link } from 'react-router-dom'

const productLinks = [
  { to: '/products?category=egg-incubators', label: 'Incubators' },
  { to: '/products?category=food-dehydrators', label: 'Dehydrators' },
  { to: '/products?category=poultry-equipment', label: 'Poultry Equipment' },
]

const companyLinks = [
  { to: '/products', label: 'Products' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

const linkStyle: React.CSSProperties = {
  color: 'var(--color-text-muted)',
  textDecoration: 'none',
  fontSize: '0.8rem',
  fontWeight: 300,
  letterSpacing: '0.02em',
  transition: 'color 0.2s ease',
  display: 'block',
}

export function Footer() {
  return (
    <footer className="theme-dark text-text-primary" style={{ background: '#0d0d0d', borderTop: '1px solid var(--color-border)' }}>
      {/* Main grid */}
      <div
        style={{
          maxWidth: 'var(--container-max)',
          margin: '0 auto',
          padding: '64px var(--container-px) 32px',
        }}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" style={{ textDecoration: 'none', display: 'block', marginBottom: '16px' }}>
              <img
                src="/logo.png"
                alt="Magnum Innovations"
                style={{ height: '32px', width: 'auto', objectFit: 'contain' }}
              />
            </Link>
            <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', fontWeight: 300, lineHeight: '1.7', maxWidth: '220px' }}>
              Precision-built incubators and dehydrators, made in India.
            </p>
          </div>

          {/* Company */}
          <div>
            <p className="eyebrow mb-5">Company</p>
            <ul className="space-y-3">
              {companyLinks.map(l => (
                <li key={l.to}>
                  <Link to={l.to} style={linkStyle} className="hover:!text-[var(--color-text-secondary)]">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <p className="eyebrow mb-5">Products</p>
            <ul className="space-y-3">
              {productLinks.map(l => (
                <li key={l.to}>
                  <Link to={l.to} style={linkStyle} className="hover:!text-[var(--color-text-secondary)]">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="eyebrow mb-5">Contact</p>
            <ul className="space-y-3">
              <li style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', fontWeight: 300 }}>HMT Kalamassery, Ernakulam</li>
              <li style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', fontWeight: 300 }}>Kerala — 683 503</li>
              <li>
                <a
                  href="https://wa.me/918048270370"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ ...linkStyle, display: 'inline' }}
                  className="hover:!text-[var(--color-text-secondary)]"
                >
                  WhatsApp →
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom rule + copyright */}
        <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '24px' }}>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
            <p style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', fontWeight: 300 }}>
              © {new Date().getFullYear()} Magnum Innovations. All rights reserved.
            </p>
            <p style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', fontWeight: 300, letterSpacing: '0.05em' }}>
              HMT Kalamassery, Ernakulam, Kerala — 683 503
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
