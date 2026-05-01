import { useState, useEffect } from 'react'
import { Link, useLocation } from '@tanstack/react-router'
import { Menu, X, ChevronDown } from 'lucide-react'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Contact', to: '/contact' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const isActive = (to: string) => {
    if (to === '/') return location.pathname === '/'
    return location.pathname.startsWith(to)
  }

  return (
    <header
      style={{
        backgroundColor: scrolled ? 'rgba(5,13,26,0.98)' : '#050d1a',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        boxShadow: scrolled ? '0 2px 30px rgba(0,0,0,0.4)' : 'none',
        transition: 'all 0.3s ease',
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        borderBottom: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      <div
        style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}
        className="flex items-center justify-between"
        style2={{ height: '72px' }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px', width: '100%' }}
          className="flex items-center justify-between h-[72px]">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3" style={{ textDecoration: 'none' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                background: 'linear-gradient(135deg, #f5a623, #fbbf24)',
                borderRadius: '6px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <span style={{ color: '#050d1a', fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '14px' }}>
                SR
              </span>
            </div>
            <span
              style={{
                color: '#ffffff',
                fontFamily: "'Syne', sans-serif",
                fontWeight: 700,
                fontSize: '20px',
                letterSpacing: '-0.01em',
              }}
            >
              SRM<span style={{ color: '#f5a623' }}>Digital</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to as any}
                style={{
                  color: isActive(link.to) ? '#f5a623' : '#cbd5e1',
                  fontFamily: "'Outfit', sans-serif",
                  fontWeight: 500,
                  fontSize: '14px',
                  textDecoration: 'none',
                  transition: 'color 0.2s ease',
                  letterSpacing: '0.01em',
                }}
                onMouseEnter={(e) => {
                  if (!isActive(link.to)) (e.target as HTMLAnchorElement).style.color = '#ffffff'
                }}
                onMouseLeave={(e) => {
                  if (!isActive(link.to)) (e.target as HTMLAnchorElement).style.color = '#cbd5e1'
                }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Link to="/contact" className="srm-btn-primary" style={{ padding: '10px 22px', fontSize: '12px' }}>
              Get Free Audit
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden"
            style={{ color: '#ffffff', background: 'none', border: 'none', cursor: 'pointer', padding: '4px' }}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div
          style={{
            backgroundColor: '#0d1f36',
            borderTop: '1px solid rgba(255,255,255,0.08)',
            padding: '20px 24px 24px',
          }}
          className="md:hidden flex flex-col gap-1"
        >
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to as any}
              onClick={() => setOpen(false)}
              style={{
                color: isActive(link.to) ? '#f5a623' : '#cbd5e1',
                fontFamily: "'Outfit', sans-serif",
                fontWeight: 500,
                fontSize: '15px',
                padding: '12px 0',
                borderBottom: '1px solid rgba(255,255,255,0.05)',
                display: 'block',
                textDecoration: 'none',
              }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="srm-btn-primary"
            style={{ marginTop: '16px', justifyContent: 'center' }}
          >
            Get Free Audit
          </Link>
        </div>
      )}
    </header>
  )
}
