import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRight, Award, Users, TrendingUp, Heart, Target, Lightbulb, Shield, Globe } from 'lucide-react'

export const Route = createFileRoute('/about')({
  component: AboutPage,
})

const team = [
  {
    name: 'Sanjay R. Mehrotra',
    role: 'Founder & CEO',
    bio: 'With 14 years in digital marketing, Sanjay founded SRM Digital after running growth for two of India\'s fastest-scaling D2C brands. He leads strategy and client relationships with a relentless focus on measurable outcomes.',
    initials: 'SM',
    color: '#f5a623',
    expertise: ['Brand Strategy', 'Growth Marketing', 'Business Development'],
  },
  {
    name: 'Ritika Sharma',
    role: 'Head of Strategy & SEO',
    bio: 'Ritika has spent 10 years mastering organic growth. She has helped over 80 brands move from digital obscurity to first-page dominance. Her content-first SEO methodology has become the foundation of SRM\'s organic practice.',
    initials: 'RS',
    color: '#3b82f6',
    expertise: ['Technical SEO', 'Content Strategy', 'Analytics'],
  },
  {
    name: 'Manav Kapoor',
    role: 'Creative Director',
    bio: "Manav leads SRM's creative team with a philosophy that great design and great strategy are inseparable. Before joining SRM, he ran the creative department at a Mumbai-based award-winning ad agency for 7 years.",
    initials: 'MK',
    color: '#8b5cf6',
    expertise: ['Brand Identity', 'UI/UX Design', 'Video Production'],
  },
  {
    name: 'Ayesha Nair',
    role: 'Head of Paid Media',
    bio: 'A Google and Meta certified specialist, Ayesha manages over ₹4 crore in monthly ad spend across the agency\'s client portfolio. Her systematic approach to audience targeting and bid optimization consistently delivers above-benchmark ROAS.',
    initials: 'AN',
    color: '#ef4444',
    expertise: ['Google Ads', 'Meta Advertising', 'Campaign Analytics'],
  },
  {
    name: 'Vikram Singh',
    role: 'Social Media Lead',
    bio: 'Vikram has grown Instagram audiences from zero to hundreds of thousands across fashion, food, and lifestyle verticals. His content frameworks have become internal playbooks that the entire social team uses to deliver consistent results.',
    initials: 'VS',
    color: '#10b981',
    expertise: ['Content Creation', 'Community Building', 'Influencer Marketing'],
  },
  {
    name: 'Deepa Krishnaswamy',
    role: 'Email & Automation Specialist',
    bio: 'Deepa\'s background in consumer psychology makes her email campaigns exceptionally effective. She architects complex automation journeys that feel personal and consistently deliver open and click rates far above industry averages.',
    initials: 'DK',
    color: '#06b6d4',
    expertise: ['Email Automation', 'CRM Integration', 'Conversion Optimization'],
  },
]

const timeline = [
  { year: '2018', title: 'SRM Digital Founded', desc: 'Sanjay launched SRM Digital from a co-working space in Noida with 3 team members and a vision to build the most results-focused marketing agency in North India.' },
  { year: '2019', title: 'First 50 Clients', desc: "Grew to a team of 12 and crossed 50 active clients. Developed our proprietary 'Digital Growth Framework' that would become the backbone of every client engagement." },
  { year: '2020', title: 'National Expansion', desc: 'Despite global disruptions, SRM thrived by helping brands pivot to digital-first. Expanded to serve clients across Mumbai, Bengaluru, Hyderabad, and Pune.' },
  { year: '2021', title: '₹10 Crore Milestone', desc: 'Crossed ₹10 crore in cumulative revenue generated for clients. Launched our dedicated Content Studio with in-house videographers and designers.' },
  { year: '2022', title: 'Team of 25+', desc: 'Expanded to a full team of 28 specialists. Launched our Performance Marketing practice, bringing enterprise-grade PPC management to mid-market brands.' },
  { year: '2023', title: '300+ Clients Served', desc: 'Passed 300 total clients across 18 industries. Recognized by Digital Agency India as one of the top 10 boutique digital marketing agencies in the country.' },
  { year: '2024', title: 'SRM 2.0', desc: 'Launched full-stack web development capability and enterprise SEO practice. Now managing ₹4Cr+ monthly ad spend and generating ₹47Cr+ in client revenue.' },
]

const values = [
  { icon: Target, title: 'Results First', desc: 'We measure our success by the results we deliver for clients, not by the effort we put in. Outcomes over activity, always.' },
  { icon: Lightbulb, title: 'Radical Transparency', desc: "No spin, no fluff. We tell you what's working, what isn't, and what we're going to do about it — every single week." },
  { icon: Heart, title: 'Client Partnership', desc: "We don't see ourselves as vendors. We're partners who are as invested in your growth as you are. Your win is our win." },
  { icon: Shield, title: 'Ethical Practice', desc: "We only use white-hat, sustainable strategies. No shortcuts, no tricks — just methods that build lasting digital equity for your brand." },
]

export default function AboutPage() {
  return (
    <div style={{ fontFamily: "'Outfit', sans-serif" }}>
      {/* ── HERO ── */}
      <section
        style={{ backgroundColor: '#050d1a', padding: '80px 0 96px', position: 'relative', overflow: 'hidden' }}
        className="srm-hero-grid"
      >
        <div style={{ position: 'absolute', top: 0, left: '50%', width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(245,166,35,0.05) 0%, transparent 70%)', transform: 'translateX(-50%)', pointerEvents: 'none' }} />
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="srm-section-tag" style={{ marginBottom: '24px' }}>About SRM Digital</div>
              <h1
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 800,
                  fontSize: 'clamp(34px, 5vw, 56px)',
                  color: '#ffffff',
                  letterSpacing: '-0.02em',
                  lineHeight: '1.1',
                  marginBottom: '24px',
                }}
              >
                Built by Marketers.{' '}
                <span style={{ color: '#f5a623' }}>Obsessed</span>{' '}
                with Results.
              </h1>
              <p style={{ color: '#94a3b8', fontSize: '17px', lineHeight: '1.75', marginBottom: '32px' }}>
                SRM Digital was founded on a simple but powerful belief: digital marketing should be measured by one thing alone — the growth it creates for your business. Everything we do traces back to that principle.
              </p>
              <Link to="/contact" className="srm-btn-primary">
                Work With Us <ArrowRight size={16} />
              </Link>
            </div>

            {/* Stats column */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { v: '6+', l: 'Years in Business', c: '#f5a623' },
                { v: '340+', l: 'Clients Served', c: '#3b82f6' },
                { v: '25+', l: 'Team Members', c: '#10b981' },
                { v: '18', l: 'Industries Covered', c: '#8b5cf6' },
              ].map(({ v, l, c }) => (
                <div
                  key={l}
                  style={{
                    background: 'linear-gradient(135deg, #0d2847, #1a3352)',
                    border: `1px solid ${c}25`,
                    borderRadius: '16px',
                    padding: '28px 24px',
                    textAlign: 'center',
                  }}
                >
                  <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '40px', color: c, lineHeight: 1 }}>{v}</div>
                  <div style={{ color: '#94a3b8', fontSize: '13px', marginTop: '8px' }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── STORY ── */}
      <section style={{ padding: '96px 0', backgroundColor: '#ffffff' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Visual */}
            <div
              style={{
                background: 'linear-gradient(135deg, #050d1a 0%, #1a3352 100%)',
                borderRadius: '20px',
                padding: '48px 40px',
                border: '1px solid rgba(245,166,35,0.12)',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div style={{ position: 'absolute', top: '-40px', right: '-40px', width: '200px', height: '200px', background: 'radial-gradient(circle, rgba(245,166,35,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />
              <div style={{ color: '#f5a623', fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '14px', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '20px' }}>
                Our Mission
              </div>
              <p style={{ color: '#ffffff', fontSize: '20px', lineHeight: '1.65', fontStyle: 'italic', marginBottom: '32px' }}>
                "To be the growth partner that ambitious brands can rely on — delivering honest strategy, exceptional execution, and results that make a real difference to their business."
              </p>
              <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '24px' }}>
                <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, color: '#ffffff', fontSize: '16px' }}>Sanjay R. Mehrotra</div>
                <div style={{ color: '#64748b', fontSize: '13px', marginTop: '4px' }}>Founder & CEO, SRM Digital</div>
              </div>
            </div>

            {/* Text */}
            <div>
              <div className="srm-section-tag" style={{ marginBottom: '20px' }}>Our Story</div>
              <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 'clamp(26px, 4vw, 38px)', color: '#050d1a', letterSpacing: '-0.02em', marginBottom: '20px', lineHeight: '1.2' }}>
                From a Co-Working Desk to a 25-Person Powerhouse
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <p style={{ color: '#64748b', fontSize: '15px', lineHeight: '1.75' }}>
                  SRM Digital was born in 2018 out of frustration. Our founder, Sanjay, had watched too many talented businesses get burned by agencies that over-promised and under-delivered — agencies that hid behind buzzwords and vanity metrics while client revenue stagnated.
                </p>
                <p style={{ color: '#64748b', fontSize: '15px', lineHeight: '1.75' }}>
                  He started SRM Digital with a different promise: radical transparency, relentless focus on outcomes, and strategies built around each client's specific business goals. That promise attracted our first 10 clients. Word of mouth did the rest.
                </p>
                <p style={{ color: '#64748b', fontSize: '15px', lineHeight: '1.75' }}>
                  Today, SRM Digital is a team of 25+ specialists serving over 340 clients across 18 industries. We've collectively generated ₹47+ crore in measurable revenue for our clients and we're just getting started.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── VALUES ── */}
      <section style={{ padding: '96px 0', backgroundColor: '#f8f8f4' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <div className="text-center mb-16">
            <div className="srm-section-tag" style={{ marginBottom: '20px' }}>What We Stand For</div>
            <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 'clamp(28px, 4vw, 44px)', color: '#050d1a', letterSpacing: '-0.02em' }}>
              Our Core Values
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="srm-card-hover"
                style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #e8ecf0',
                  borderRadius: '16px',
                  padding: '32px 28px',
                  textAlign: 'center',
                }}
              >
                <div
                  style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '16px',
                    background: 'linear-gradient(135deg, #050d1a, #1a3352)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 20px',
                  }}
                >
                  <Icon size={24} style={{ color: '#f5a623' }} />
                </div>
                <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '17px', color: '#0f172a', marginBottom: '12px' }}>{title}</h3>
                <p style={{ color: '#64748b', fontSize: '14px', lineHeight: '1.7' }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TEAM ── */}
      <section style={{ padding: '96px 0', backgroundColor: '#ffffff' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <div className="text-center mb-16">
            <div className="srm-section-tag" style={{ marginBottom: '20px' }}>The Team</div>
            <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 'clamp(28px, 4vw, 44px)', color: '#050d1a', letterSpacing: '-0.02em', marginBottom: '16px' }}>
              Meet the People Behind Your Growth
            </h2>
            <p style={{ color: '#64748b', fontSize: '16px', maxWidth: '500px', margin: '0 auto', lineHeight: '1.7' }}>
              25+ specialists across SEO, paid media, creative, and strategy — all focused on one thing: your results.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.map(({ name, role, bio, initials, color, expertise }) => (
              <div
                key={name}
                className="srm-card-hover"
                style={{
                  border: '1px solid #e8ecf0',
                  borderRadius: '16px',
                  overflow: 'hidden',
                }}
              >
                {/* Header */}
                <div
                  style={{
                    background: `linear-gradient(135deg, #050d1a, #1a3352)`,
                    padding: '32px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    borderBottom: `3px solid ${color}`,
                  }}
                >
                  <div
                    style={{
                      width: '64px',
                      height: '64px',
                      borderRadius: '50%',
                      backgroundColor: `${color}25`,
                      border: `2px solid ${color}50`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: "'Syne', sans-serif",
                      fontWeight: 800,
                      color,
                      fontSize: '20px',
                      flexShrink: 0,
                    }}
                  >
                    {initials}
                  </div>
                  <div>
                    <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, color: '#ffffff', fontSize: '16px' }}>{name}</div>
                    <div style={{ color, fontSize: '13px', fontWeight: 600, marginTop: '3px' }}>{role}</div>
                  </div>
                </div>
                {/* Body */}
                <div style={{ padding: '24px' }}>
                  <p style={{ color: '#64748b', fontSize: '13px', lineHeight: '1.75', marginBottom: '20px' }}>{bio}</p>
                  <div className="flex flex-wrap gap-2">
                    {expertise.map((e) => (
                      <span
                        key={e}
                        style={{
                          padding: '4px 10px',
                          backgroundColor: `${color}10`,
                          color,
                          borderRadius: '4px',
                          fontSize: '11px',
                          fontWeight: 600,
                          border: `1px solid ${color}25`,
                        }}
                      >
                        {e}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TIMELINE ── */}
      <section style={{ padding: '96px 0', backgroundColor: '#050d1a' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', padding: '0 24px' }}>
          <div className="text-center mb-16">
            <div className="srm-section-tag" style={{ marginBottom: '20px' }}>Our Journey</div>
            <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 'clamp(28px, 4vw, 44px)', color: '#ffffff', letterSpacing: '-0.02em' }}>
              6 Years of Consistent Growth
            </h2>
          </div>
          <div style={{ position: 'relative' }}>
            {/* Line */}
            <div className="hidden md:block" style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: '2px', background: 'linear-gradient(180deg, #f5a623, rgba(245,166,35,0.1))', transform: 'translateX(-50%)' }} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
              {timeline.map(({ year, title, desc }, i) => (
                <div
                  key={year}
                  className={`grid grid-cols-1 md:grid-cols-2 gap-6 items-center ${i % 2 === 1 ? 'md:[direction:rtl]' : ''}`}
                >
                  <div style={{ direction: 'ltr' }}>
                    <div
                      style={{
                        background: 'linear-gradient(135deg, #0d2847, #1a3352)',
                        border: '1px solid rgba(245,166,35,0.12)',
                        borderRadius: '12px',
                        padding: '24px',
                      }}
                    >
                      <div style={{ color: '#f5a623', fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '13px', letterSpacing: '0.1em', marginBottom: '8px' }}>
                        {year}
                      </div>
                      <h4 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, color: '#ffffff', fontSize: '16px', marginBottom: '10px' }}>{title}</h4>
                      <p style={{ color: '#64748b', fontSize: '13px', lineHeight: '1.65' }}>{desc}</p>
                    </div>
                  </div>
                  {/* Center dot */}
                  <div className="hidden md:flex" style={{ direction: 'ltr', justifyContent: i % 2 === 0 ? 'flex-start' : 'flex-end', paddingLeft: i % 2 === 0 ? '0' : undefined }}>
                    <div style={{ width: '16px', height: '16px', borderRadius: '50%', background: 'linear-gradient(135deg, #f5a623, #fbbf24)', border: '3px solid #050d1a', margin: '0 auto' }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding: '80px 0', backgroundColor: '#f8f8f4' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto', padding: '0 24px', textAlign: 'center' }}>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 'clamp(26px, 4vw, 40px)', color: '#050d1a', letterSpacing: '-0.02em', marginBottom: '16px' }}>
            Ready to Join Our Growing Client Family?
          </h2>
          <p style={{ color: '#64748b', fontSize: '16px', lineHeight: '1.75', marginBottom: '36px' }}>
            Let's talk about your goals. Book a free 30-minute strategy session with our team and discover your digital growth roadmap.
          </p>
          <Link to="/contact" className="srm-btn-primary" style={{ fontSize: '14px', padding: '16px 32px' }}>
            Start a Conversation <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  )
}
