import { createFileRoute, Link } from '@tanstack/react-router'
import {
  ArrowRight,
  Search,
  Share2,
  BarChart2,
  Mail,
  PenTool,
  Monitor,
  TrendingUp,
  Users,
  Award,
  CheckCircle,
  Star,
  Quote,
  Play,
  Globe,
  Zap,
  Target,
  Shield,
} from 'lucide-react'

export const Route = createFileRoute('/')({
  component: HomePage,
})

const services = [
  {
    icon: Search,
    title: 'SEO Optimization',
    desc: 'Rank higher on Google and drive qualified organic traffic that converts. We build long-term search visibility through technical SEO, content strategy, and authoritative backlinks.',
    color: '#3b82f6',
  },
  {
    icon: Share2,
    title: 'Social Media Marketing',
    desc: 'Build a loyal community and turn followers into customers. We manage your brand presence across Instagram, Facebook, LinkedIn, and more with content that resonates.',
    color: '#8b5cf6',
  },
  {
    icon: BarChart2,
    title: 'PPC & Google Ads',
    desc: 'Get immediate visibility and measurable ROI with precision-targeted ad campaigns. We manage every rupee of your budget to maximize conversions and minimize waste.',
    color: '#f5a623',
  },
  {
    icon: PenTool,
    title: 'Content Marketing',
    desc: 'Tell your brand story with content that educates, engages, and converts. From blogs to videos, we create assets that rank, share, and build lasting authority.',
    color: '#10b981',
  },
  {
    icon: Mail,
    title: 'Email Marketing',
    desc: 'Nurture leads and retain customers with campaigns that feel personal, not promotional. Our automated email flows deliver the right message at exactly the right moment.',
    color: '#ef4444',
  },
  {
    icon: Monitor,
    title: 'Web Design & Dev',
    desc: 'Your website is your hardest-working salesperson. We design conversion-optimized, fast-loading websites that make visitors trust your brand and take action.',
    color: '#06b6d4',
  },
]

const stats = [
  { value: '340+', label: 'Clients Served', sub: 'Across 18 industries' },
  { value: '₹47Cr+', label: 'Revenue Generated', sub: 'For our clients' },
  { value: '6.2x', label: 'Avg. ROI', sub: 'On ad spend' },
  { value: '98.3%', label: 'Retention Rate', sub: 'Client satisfaction' },
]

const testimonials = [
  {
    name: 'Arjun Sharma',
    role: 'Founder, FreshKart India',
    text: 'SRM Digital transformed our organic traffic completely. Within 8 months we went from page 4 to ranking #1 for our key terms. The results speak for themselves — our revenue grew 312%.',
    rating: 5,
    avatar: 'AS',
  },
  {
    name: 'Priya Nair',
    role: 'Marketing Head, TechNova Solutions',
    text: 'Their PPC management is exceptional. They took our Google Ads account from burning money to generating a consistent 8.4x ROAS. We scaled our budget 3x within 6 months because it just kept working.',
    rating: 5,
    avatar: 'PN',
  },
  {
    name: 'Rohit Kapoor',
    role: 'CEO, StyleCraft Boutique',
    text: 'The social media strategy SRM built for us completely changed our brand perception. Our Instagram went from 2,000 to 87,000 followers in a year, and more importantly, sales from social doubled.',
    rating: 5,
    avatar: 'RK',
  },
]

const whyUs = [
  {
    icon: Target,
    title: 'Data-Driven, Always',
    desc: 'Every strategy we build is backed by research, analytics, and proven frameworks — not guesswork.',
  },
  {
    icon: Zap,
    title: 'Fast, Transparent Execution',
    desc: 'Weekly reports, real-time dashboards, and direct access to your account manager. No black boxes.',
  },
  {
    icon: Shield,
    title: 'Proven Track Record',
    desc: '6+ years, 340+ clients, and over ₹47 crore in revenue generated across every major industry.',
  },
  {
    icon: Globe,
    title: 'Full-Stack Digital',
    desc: 'From SEO and ads to design and email, we handle everything under one roof for coherent growth.',
  },
]

const clients = [
  'FreshKart', 'TechNova', 'StyleCraft', 'MediCare Plus', 'BuildRight', 'CityEats',
  'ZenFit Studios', 'UrbanNest', 'CloudBase', 'EduSpark',
]

function StatCard({ value, label, sub }: { value: string; label: string; sub: string }) {
  return (
    <div
      style={{
        textAlign: 'center',
        padding: '32px 24px',
        borderRight: '1px solid rgba(255,255,255,0.07)',
      }}
      className="last:border-r-0"
    >
      <div className="srm-stat-number">{value}</div>
      <div style={{ color: '#ffffff', fontFamily: "'Syne', sans-serif", fontWeight: 600, fontSize: '15px', marginTop: '8px' }}>
        {label}
      </div>
      <div style={{ color: '#64748b', fontSize: '12px', marginTop: '4px' }}>{sub}</div>
    </div>
  )
}

export default function HomePage() {
  return (
    <div style={{ fontFamily: "'Outfit', sans-serif" }}>
      {/* ── HERO ── */}
      <section
        style={{
          backgroundColor: '#050d1a',
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
        className="srm-hero-grid"
      >
        {/* Background decorations */}
        <div
          style={{
            position: 'absolute',
            top: '15%',
            right: '-5%',
            width: '500px',
            height: '500px',
            background: 'radial-gradient(circle, rgba(245,166,35,0.06) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: '10%',
            left: '-8%',
            width: '400px',
            height: '400px',
            background: 'radial-gradient(circle, rgba(59,130,246,0.05) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />

        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '80px 24px', width: '100%' }}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left */}
            <div>
              <div className="srm-section-tag srm-fade-up srm-fade-up-1" style={{ marginBottom: '28px' }}>
                Digital Marketing Agency — India
              </div>

              <h1
                className="srm-fade-up srm-fade-up-2"
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 800,
                  fontSize: 'clamp(38px, 5vw, 64px)',
                  lineHeight: '1.08',
                  color: '#ffffff',
                  marginBottom: '24px',
                  letterSpacing: '-0.02em',
                }}
              >
                Grow Faster With{' '}
                <span style={{ color: '#f5a623', display: 'inline-block' }}>
                  Smarter
                </span>{' '}
                Digital Marketing
              </h1>

              <p
                className="srm-fade-up srm-fade-up-3"
                style={{
                  color: '#94a3b8',
                  fontSize: '17px',
                  lineHeight: '1.75',
                  marginBottom: '40px',
                  maxWidth: '520px',
                }}
              >
                SRM Digital helps ambitious brands build dominant online presences through SEO, performance ads, social media, and content strategies that deliver real, measurable growth.
              </p>

              <div className="srm-fade-up srm-fade-up-4 flex flex-wrap gap-4 items-center">
                <Link to="/contact" className="srm-btn-primary">
                  Get Free Audit <ArrowRight size={16} />
                </Link>
                <Link to="/portfolio" className="srm-btn-outline">
                  See Our Work
                </Link>
              </div>

              {/* Trust badges */}
              <div
                className="srm-fade-up srm-fade-up-4 flex flex-wrap gap-6 mt-12"
                style={{ borderTop: '1px solid rgba(255,255,255,0.07)', paddingTop: '28px' }}
              >
                {[
                  { v: '340+', l: 'Happy Clients' },
                  { v: '6+ Yrs', l: 'Experience' },
                  { v: '₹47Cr+', l: 'Revenue Generated' },
                ].map(({ v, l }) => (
                  <div key={l}>
                    <div style={{ color: '#f5a623', fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '22px' }}>{v}</div>
                    <div style={{ color: '#64748b', fontSize: '12px', marginTop: '2px' }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — floating cards */}
            <div className="hidden lg:block" style={{ position: 'relative', height: '520px' }}>
              {/* Main card */}
              <div
                style={{
                  position: 'absolute',
                  top: '40px',
                  right: '0',
                  width: '340px',
                  background: 'linear-gradient(135deg, #0d2847 0%, #1a3352 100%)',
                  border: '1px solid rgba(245,166,35,0.15)',
                  borderRadius: '16px',
                  padding: '28px',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                  <div>
                    <div style={{ color: '#64748b', fontSize: '12px', marginBottom: '4px' }}>Monthly Organic Traffic</div>
                    <div style={{ color: '#ffffff', fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '32px' }}>84,720</div>
                  </div>
                  <div style={{ backgroundColor: 'rgba(16,185,129,0.15)', color: '#10b981', borderRadius: '20px', padding: '4px 12px', fontSize: '12px', fontWeight: 600 }}>
                    +312%
                  </div>
                </div>
                {/* Mini bar chart */}
                <div className="flex items-end gap-2" style={{ height: '60px' }}>
                  {[30, 45, 35, 55, 48, 70, 62, 80, 75, 90, 85, 100].map((h, i) => (
                    <div
                      key={i}
                      style={{
                        flex: 1,
                        height: `${h}%`,
                        background: i === 11 ? 'linear-gradient(180deg, #f5a623, #fbbf24)' : 'rgba(245,166,35,0.25)',
                        borderRadius: '3px 3px 0 0',
                      }}
                    />
                  ))}
                </div>
                <div style={{ marginTop: '12px', color: '#64748b', fontSize: '11px' }}>Last 12 months — FreshKart India</div>
              </div>

              {/* Secondary card */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '60px',
                  left: '0',
                  width: '260px',
                  background: 'linear-gradient(135deg, #0d2847 0%, #1a3352 100%)',
                  border: '1px solid rgba(245,166,35,0.15)',
                  borderRadius: '16px',
                  padding: '22px',
                }}
              >
                <div style={{ color: '#64748b', fontSize: '11px', marginBottom: '8px' }}>Avg. ROAS This Quarter</div>
                <div style={{ color: '#f5a623', fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '36px' }}>8.4x</div>
                <div style={{ color: '#64748b', fontSize: '11px', marginTop: '4px' }}>Google Ads — TechNova Solutions</div>
              </div>

              {/* Service badge */}
              <div
                style={{
                  position: 'absolute',
                  top: '200px',
                  left: '40px',
                  background: 'rgba(245,166,35,0.1)',
                  border: '1px solid rgba(245,166,35,0.3)',
                  borderRadius: '12px',
                  padding: '14px 18px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                }}
              >
                <TrendingUp size={18} style={{ color: '#f5a623' }} />
                <div>
                  <div style={{ color: '#ffffff', fontWeight: 600, fontSize: '13px' }}>Campaign Live</div>
                  <div style={{ color: '#64748b', fontSize: '11px' }}>34 active campaigns</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CLIENT STRIP ── */}
      <section style={{ backgroundColor: '#f8f8f4', borderBottom: '1px solid #e8e8e0', padding: '28px 0' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <div className="flex flex-wrap items-center gap-x-10 gap-y-4 justify-center">
            <span style={{ color: '#94a3b8', fontSize: '12px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
              Trusted by:
            </span>
            {clients.map((c) => (
              <span
                key={c}
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 700,
                  fontSize: '14px',
                  color: '#94a3b8',
                  letterSpacing: '0.02em',
                }}
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section style={{ backgroundColor: '#050d1a' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {stats.map((s) => (
              <StatCard key={s.label} {...s} />
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section style={{ padding: '96px 0', backgroundColor: '#ffffff' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <div className="text-center mb-16">
            <div className="srm-section-tag" style={{ marginBottom: '20px' }}>What We Do</div>
            <h2
              style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 800,
                fontSize: 'clamp(28px, 4vw, 44px)',
                color: '#050d1a',
                letterSpacing: '-0.02em',
                marginBottom: '16px',
              }}
            >
              Full-Service Digital Marketing
            </h2>
            <p style={{ color: '#64748b', fontSize: '16px', maxWidth: '500px', margin: '0 auto', lineHeight: '1.7' }}>
              Everything your brand needs to grow online — strategy, execution, and reporting — all in one place.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map(({ icon: Icon, title, desc, color }) => (
              <div
                key={title}
                className="srm-card-hover"
                style={{
                  padding: '32px',
                  border: '1px solid #e8ecf0',
                  borderRadius: '12px',
                  cursor: 'default',
                  backgroundColor: '#ffffff',
                }}
              >
                <div
                  style={{
                    width: '52px',
                    height: '52px',
                    borderRadius: '12px',
                    backgroundColor: `${color}15`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '20px',
                  }}
                >
                  <Icon size={24} style={{ color }} />
                </div>
                <h3
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 700,
                    fontSize: '18px',
                    color: '#0f172a',
                    marginBottom: '12px',
                  }}
                >
                  {title}
                </h3>
                <p style={{ color: '#64748b', fontSize: '14px', lineHeight: '1.7' }}>{desc}</p>
                <Link
                  to="/services"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    marginTop: '20px',
                    color,
                    fontSize: '13px',
                    fontWeight: 600,
                    textDecoration: 'none',
                  }}
                >
                  Learn more <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '48px' }}>
            <Link to="/services" className="srm-btn-primary">
              View All Services <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section style={{ padding: '96px 0', backgroundColor: '#050d1a' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left text */}
            <div>
              <div className="srm-section-tag" style={{ marginBottom: '20px' }}>Why SRM Digital</div>
              <h2
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 800,
                  fontSize: 'clamp(28px, 4vw, 44px)',
                  color: '#ffffff',
                  letterSpacing: '-0.02em',
                  marginBottom: '20px',
                  lineHeight: '1.15',
                }}
              >
                We Don't Just Run Campaigns. We Drive Growth.
              </h2>
              <p style={{ color: '#94a3b8', fontSize: '16px', lineHeight: '1.75', marginBottom: '32px' }}>
                Most agencies focus on vanity metrics. We focus on revenue. Every strategy we build is tied directly to your business objectives — more leads, more sales, more growth.
              </p>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {[
                  'Dedicated account manager for every client',
                  'Weekly performance reports with real insights',
                  'No lock-in contracts — we earn your loyalty',
                  'In-house team of 25+ certified specialists',
                  'Strategies built around your specific goals',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle size={18} style={{ color: '#10b981', flexShrink: 0, marginTop: '2px' }} />
                    <span style={{ color: '#cbd5e1', fontSize: '15px' }}>{item}</span>
                  </li>
                ))}
              </ul>
              <div style={{ marginTop: '36px' }}>
                <Link to="/about" className="srm-btn-primary">
                  About Our Team <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            {/* Right pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {whyUs.map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  style={{
                    background: 'linear-gradient(135deg, #0d2847 0%, #1a3352 100%)',
                    border: '1px solid rgba(245,166,35,0.1)',
                    borderRadius: '12px',
                    padding: '28px 24px',
                  }}
                >
                  <div
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '10px',
                      backgroundColor: 'rgba(245,166,35,0.12)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '16px',
                    }}
                  >
                    <Icon size={22} style={{ color: '#f5a623' }} />
                  </div>
                  <h4 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, color: '#ffffff', fontSize: '15px', marginBottom: '8px' }}>
                    {title}
                  </h4>
                  <p style={{ color: '#64748b', fontSize: '13px', lineHeight: '1.6' }}>{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section style={{ padding: '96px 0', backgroundColor: '#f8f8f4' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <div className="text-center mb-16">
            <div className="srm-section-tag" style={{ marginBottom: '20px' }}>Client Stories</div>
            <h2
              style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 800,
                fontSize: 'clamp(28px, 4vw, 44px)',
                color: '#050d1a',
                letterSpacing: '-0.02em',
              }}
            >
              Results That Speak for Themselves
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map(({ name, role, text, rating, avatar }) => (
              <div
                key={name}
                style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #e8ecf0',
                  borderRadius: '16px',
                  padding: '32px',
                }}
                className="srm-card-hover"
              >
                <Quote size={28} style={{ color: '#f5a623', marginBottom: '20px', opacity: 0.6 }} />
                <p style={{ color: '#374151', fontSize: '15px', lineHeight: '1.75', marginBottom: '24px' }}>{text}</p>
                <div className="flex items-center gap-1 mb-20px">
                  {Array.from({ length: rating }).map((_, i) => (
                    <Star key={i} size={13} style={{ color: '#f5a623', fill: '#f5a623' }} />
                  ))}
                </div>
                <div style={{ marginTop: '20px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, #050d1a, #1e3a5f)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#f5a623',
                      fontFamily: "'Syne', sans-serif",
                      fontWeight: 700,
                      fontSize: '14px',
                      flexShrink: 0,
                    }}
                  >
                    {avatar}
                  </div>
                  <div>
                    <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '14px', color: '#0f172a' }}>{name}</div>
                    <div style={{ color: '#94a3b8', fontSize: '12px', marginTop: '2px' }}>{role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section
        style={{
          padding: '96px 0',
          background: 'linear-gradient(135deg, #050d1a 0%, #1a3352 50%, #050d1a 100%)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle at 60% 50%, rgba(245,166,35,0.07) 0%, transparent 60%)', pointerEvents: 'none' }} />
        <div style={{ maxWidth: '700px', margin: '0 auto', padding: '0 24px', textAlign: 'center', position: 'relative' }}>
          <div className="srm-section-tag" style={{ marginBottom: '24px' }}>Get Started Today</div>
          <h2
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
              fontSize: 'clamp(30px, 5vw, 52px)',
              color: '#ffffff',
              letterSpacing: '-0.02em',
              lineHeight: '1.1',
              marginBottom: '20px',
            }}
          >
            Let's Build Something{' '}
            <span style={{ color: '#f5a623' }}>Extraordinary</span>
          </h2>
          <p style={{ color: '#94a3b8', fontSize: '17px', lineHeight: '1.7', marginBottom: '40px' }}>
            Book a free 30-minute strategy call. We'll audit your current digital presence and show you exactly where the growth is hiding.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/contact" className="srm-btn-primary" style={{ fontSize: '14px', padding: '16px 32px' }}>
              Book Free Strategy Call <ArrowRight size={16} />
            </Link>
            <Link to="/portfolio" className="srm-btn-outline" style={{ fontSize: '14px', padding: '14px 32px' }}>
              View Our Results
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
