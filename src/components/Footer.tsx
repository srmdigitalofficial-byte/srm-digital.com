import { Link } from '@tanstack/react-router'
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, ArrowRight } from 'lucide-react'

const services = ['SEO Optimization', 'Social Media Marketing', 'PPC Advertising', 'Content Marketing', 'Email Marketing', 'Web Design']
const company = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Contact', to: '/contact' },
]

export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#050d1a', fontFamily: "'Outfit', sans-serif" }}>
      {/* CTA Band */}
      <div
        style={{
          background: 'linear-gradient(135deg, #1a3352 0%, #0d2847 100%)',
          borderTop: '1px solid rgba(245,166,35,0.15)',
          borderBottom: '1px solid rgba(245,166,35,0.15)',
        }}
      >
        <div
          style={{ maxWidth: '1200px', margin: '0 auto', padding: '48px 24px' }}
          className="flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div>
            <h3
              style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 700,
                fontSize: '26px',
                color: '#ffffff',
                marginBottom: '8px',
              }}
            >
              Ready to grow your business?
            </h3>
            <p style={{ color: '#94a3b8', fontSize: '15px' }}>
              Get a free digital audit and discover your growth opportunities.
            </p>
          </div>
          <Link
            to="/contact"
            className="srm-btn-primary"
            style={{ whiteSpace: 'nowrap', flexShrink: 0 }}
          >
            Start Free Audit <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      {/* Main Footer */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '64px 24px 40px' }}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-5" style={{ textDecoration: 'none' }}>
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  background: 'linear-gradient(135deg, #f5a623, #fbbf24)',
                  borderRadius: '6px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <span style={{ color: '#050d1a', fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '14px' }}>SR</span>
              </div>
              <span style={{ color: '#ffffff', fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '18px' }}>
                SRM<span style={{ color: '#f5a623' }}>Digital</span>
              </span>
            </Link>
            <p style={{ color: '#64748b', fontSize: '14px', lineHeight: '1.7', marginBottom: '24px' }}>
              Helping brands dominate the digital landscape with data-driven strategies and creative excellence since 2018.
            </p>
            <div className="flex gap-3">
              {[
                { Icon: Facebook, label: 'Facebook' },
                { Icon: Twitter, label: 'Twitter' },
                { Icon: Instagram, label: 'Instagram' },
                { Icon: Linkedin, label: 'LinkedIn' },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    border: '1px solid rgba(255,255,255,0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#64748b',
                    transition: 'all 0.2s ease',
                    textDecoration: 'none',
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement
                    el.style.borderColor = '#f5a623'
                    el.style.color = '#f5a623'
                    el.style.backgroundColor = 'rgba(245,166,35,0.08)'
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLAnchorElement
                    el.style.borderColor = 'rgba(255,255,255,0.1)'
                    el.style.color = '#64748b'
                    el.style.backgroundColor = 'transparent'
                  }}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, color: '#ffffff', fontSize: '14px', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '20px' }}>
              Services
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {services.map((s) => (
                <li key={s}>
                  <Link
                    to="/services"
                    style={{ color: '#64748b', fontSize: '14px', textDecoration: 'none', transition: 'color 0.2s', display: 'flex', alignItems: 'center', gap: '6px' }}
                    onMouseEnter={(e) => ((e.target as HTMLElement).style.color = '#f5a623')}
                    onMouseLeave={(e) => ((e.target as HTMLElement).style.color = '#64748b')}
                  >
                    <span style={{ color: '#f5a623', fontSize: '10px' }}>▸</span>
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, color: '#ffffff', fontSize: '14px', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '20px' }}>
              Company
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {company.map(({ label, to }) => (
                <li key={to}>
                  <Link
                    to={to as any}
                    style={{ color: '#64748b', fontSize: '14px', textDecoration: 'none', transition: 'color 0.2s', display: 'flex', alignItems: 'center', gap: '6px' }}
                    onMouseEnter={(e) => ((e.target as HTMLElement).style.color = '#f5a623')}
                    onMouseLeave={(e) => ((e.target as HTMLElement).style.color = '#64748b')}
                  >
                    <span style={{ color: '#f5a623', fontSize: '10px' }}>▸</span>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, color: '#ffffff', fontSize: '14px', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '20px' }}>
              Contact Us
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <li className="flex items-start gap-3">
                <MapPin size={16} style={{ color: '#f5a623', flexShrink: 0, marginTop: '2px' }} />
                <span style={{ color: '#64748b', fontSize: '14px', lineHeight: '1.5' }}>
                  42 Digital Hub, Sector 18,<br />Noida, UP — 201301, India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} style={{ color: '#f5a623', flexShrink: 0 }} />
                <a href="tel:+919876543210" style={{ color: '#64748b', fontSize: '14px', textDecoration: 'none' }}>
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} style={{ color: '#f5a623', flexShrink: 0 }} />
                <a href="mailto:hello@srmdigital.in" style={{ color: '#64748b', fontSize: '14px', textDecoration: 'none' }}>
                  hello@srmdigital.in
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          style={{
            borderTop: '1px solid rgba(255,255,255,0.07)',
            paddingTop: '28px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}
          className="md:flex-row md:items-center md:justify-between"
        >
          <p style={{ color: '#374151', fontSize: '13px' }}>
            © {new Date().getFullYear()} SRM Digital. All rights reserved. Built with passion in India.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item) => (
              <a key={item} href="#" style={{ color: '#374151', fontSize: '13px', textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseEnter={(e) => ((e.target as HTMLElement).style.color = '#94a3b8')}
                onMouseLeave={(e) => ((e.target as HTMLElement).style.color = '#374151')}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
