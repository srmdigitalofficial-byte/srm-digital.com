import { createFileRoute, Link } from '@tanstack/react-router'
import {
  Search,
  Share2,
  BarChart2,
  Mail,
  PenTool,
  Monitor,
  ArrowRight,
  CheckCircle,
  TrendingUp,
  Users,
  Target,
  BarChart,
} from 'lucide-react'

export const Route = createFileRoute('/services')({
  component: ServicesPage,
})

const services = [
  {
    icon: Search,
    title: 'Search Engine Optimization (SEO)',
    tagline: 'Rank Higher. Get Found. Grow Faster.',
    color: '#3b82f6',
    description:
      "SEO is the foundation of sustainable digital growth. Our data-driven SEO process is built around understanding your customers' search intent and creating content that answers their questions better than anyone else — while ensuring Google's technical requirements are fully met.",
    features: [
      'Technical SEO Audit & Fixes',
      'Keyword Research & Strategy',
      'On-Page Optimization',
      'Link Building & Authority Growth',
      'Local SEO & Google Business Profile',
      'Monthly Analytics & Reporting',
    ],
    result: '312% avg. organic traffic increase in 12 months',
    resultColor: '#3b82f6',
  },
  {
    icon: Share2,
    title: 'Social Media Marketing',
    tagline: 'Build Community. Drive Engagement. Convert Fans.',
    color: '#8b5cf6',
    description:
      "Social media is where your audience lives — and where your brand story gets told. We create platform-specific content strategies for Instagram, Facebook, LinkedIn, YouTube, and X that build genuine communities and turn followers into loyal customers through consistent, authentic engagement.",
    features: [
      'Social Media Strategy & Calendar',
      'Content Creation (Graphics, Reels, Carousels)',
      'Community Management & Engagement',
      'Influencer Collaboration',
      'Paid Social Advertising',
      'Analytics & Competitor Benchmarking',
    ],
    result: '87K followers gained and 240% engagement increase',
    resultColor: '#8b5cf6',
  },
  {
    icon: BarChart2,
    title: 'PPC & Google Ads',
    tagline: 'Pay for Results. Not Just Clicks.',
    color: '#f5a623',
    description:
      'Pay-per-click advertising gives you immediate, measurable visibility in front of people actively searching for your product or service. Our certified PPC specialists manage your Google, Meta, and LinkedIn ad accounts with one goal: maximum return on every rupee you spend.',
    features: [
      'Google Search & Display Ads',
      'Meta (Facebook & Instagram) Ads',
      'LinkedIn B2B Advertising',
      'Shopping Campaigns for E-Commerce',
      'Remarketing & Retargeting',
      'Conversion Rate Optimization',
    ],
    result: '8.4x average ROAS across managed accounts',
    resultColor: '#f5a623',
  },
  {
    icon: PenTool,
    title: 'Content Marketing',
    tagline: 'Educate. Engage. Convert.',
    color: '#10b981',
    description:
      "Content is the currency of the internet. Our content marketing service creates high-value assets — blogs, guides, case studies, videos, and infographics — that rank on search engines, get shared on social media, and nurture prospects through every stage of the buying journey.",
    features: [
      'Content Strategy & Roadmap',
      'Blog Writing & SEO Content',
      'Long-form Guides & Whitepapers',
      'Video Scripts & Storyboards',
      'Infographic & Visual Content',
      'Content Distribution & Promotion',
    ],
    result: '67% of leads influenced by content assets',
    resultColor: '#10b981',
  },
  {
    icon: Mail,
    title: 'Email Marketing',
    tagline: 'The Highest ROI Channel in Digital Marketing.',
    color: '#ef4444',
    description:
      "Email marketing consistently delivers the highest ROI of any digital channel — but only when done right. We design, write, and automate email campaigns that feel personal and timely, not spammy. From welcome sequences to re-engagement campaigns, every email has a purpose and a measurable outcome.",
    features: [
      'Email Strategy & Audience Segmentation',
      'Campaign Design & Copywriting',
      'Automated Welcome & Nurture Flows',
      'Abandoned Cart & Re-engagement Sequences',
      'A/B Testing & Deliverability Optimization',
      'Monthly Performance Reports',
    ],
    result: '67.4% average open rate, 4.2x industry benchmark',
    resultColor: '#ef4444',
  },
  {
    icon: Monitor,
    title: 'Web Design & Development',
    tagline: 'Your Website Should Work as Hard as You Do.',
    color: '#06b6d4',
    description:
      "A great website is more than beautiful design — it's a conversion machine. We build fast, mobile-optimized, and strategically designed websites that guide visitors toward taking action. Every element is intentional: the copy, the layout, the CTAs, and the technical performance.",
    features: [
      'UI/UX Design & Wireframing',
      'Responsive Web Development',
      'Landing Page Design & CRO',
      'E-Commerce Development (Shopify, WooCommerce)',
      'Website Speed & Performance Optimization',
      'Ongoing Maintenance & Support',
    ],
    result: '190% avg. increase in website leads post-redesign',
    resultColor: '#06b6d4',
  },
]

const process = [
  { step: '01', title: 'Discovery & Audit', desc: "We deep-dive into your business, competitors, and current digital presence to understand exactly where you stand and where the opportunities are." },
  { step: '02', title: 'Strategy Development', desc: "Based on our findings, we build a custom growth roadmap with clear goals, KPIs, timelines, and a prioritized action plan." },
  { step: '03', title: 'Execution & Launch', desc: "Our team of specialists implements every element of your strategy with precision — from content creation to campaign setup and technical fixes." },
  { step: '04', title: 'Monitor & Optimize', desc: "We track results daily, test constantly, and refine every element of your campaigns to maximize performance over time." },
  { step: '05', title: 'Scale & Grow', desc: "As results compound, we identify new opportunities to expand your presence, reach new audiences, and accelerate your growth trajectory." },
]

export default function ServicesPage() {
  return (
    <div style={{ fontFamily: "'Outfit', sans-serif" }}>
      {/* ── HERO ── */}
      <section
        style={{
          backgroundColor: '#050d1a',
          padding: '80px 0 96px',
          position: 'relative',
          overflow: 'hidden',
        }}
        className="srm-hero-grid"
      >
        <div style={{ position: 'absolute', top: '20%', right: '10%', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(245,166,35,0.06) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px', textAlign: 'center' }}>
          <div className="srm-section-tag" style={{ marginBottom: '24px' }}>Our Services</div>
          <h1
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
              fontSize: 'clamp(34px, 5vw, 58px)',
              color: '#ffffff',
              letterSpacing: '-0.02em',
              lineHeight: '1.1',
              marginBottom: '20px',
            }}
          >
            Every Service You Need to{' '}
            <span style={{ color: '#f5a623' }}>Win Online</span>
          </h1>
          <p style={{ color: '#94a3b8', fontSize: '17px', maxWidth: '560px', margin: '0 auto', lineHeight: '1.75' }}>
            From search engine visibility to social media dominance and high-converting websites — we handle every dimension of your digital presence.
          </p>
        </div>
      </section>

      {/* ── SERVICES LIST ── */}
      <section style={{ padding: '96px 0', backgroundColor: '#ffffff' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px', display: 'flex', flexDirection: 'column', gap: '64px' }}>
          {services.map(({ icon: Icon, title, tagline, color, description, features, result, resultColor }, i) => (
            <div
              key={title}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? 'lg:[direction:rtl]' : ''}`}
            >
              {/* Content */}
              <div style={{ direction: 'ltr' }}>
                <div
                  style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '14px',
                    backgroundColor: `${color}15`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '20px',
                  }}
                >
                  <Icon size={28} style={{ color }} />
                </div>
                <div style={{ color, fontSize: '12px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '10px', fontFamily: "'Syne', sans-serif" }}>
                  {tagline}
                </div>
                <h2
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 800,
                    fontSize: 'clamp(22px, 3vw, 32px)',
                    color: '#050d1a',
                    marginBottom: '16px',
                    lineHeight: '1.2',
                  }}
                >
                  {title}
                </h2>
                <p style={{ color: '#64748b', fontSize: '15px', lineHeight: '1.75', marginBottom: '28px' }}>{description}</p>
                <div
                  className="grid grid-cols-2 gap-3"
                  style={{ marginBottom: '28px' }}
                >
                  {features.map((f) => (
                    <div key={f} className="flex items-start gap-2">
                      <CheckCircle size={15} style={{ color: '#10b981', flexShrink: 0, marginTop: '2px' }} />
                      <span style={{ color: '#374151', fontSize: '13px', lineHeight: '1.5' }}>{f}</span>
                    </div>
                  ))}
                </div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '10px 18px',
                    backgroundColor: `${resultColor}10`,
                    border: `1px solid ${resultColor}30`,
                    borderRadius: '8px',
                    marginBottom: '24px',
                  }}
                >
                  <TrendingUp size={15} style={{ color: resultColor }} />
                  <span style={{ color: resultColor, fontSize: '13px', fontWeight: 600 }}>{result}</span>
                </div>
                <div>
                  <Link to="/contact" className="srm-btn-primary" style={{ fontSize: '13px' }}>
                    Get Started <ArrowRight size={14} />
                  </Link>
                </div>
              </div>

              {/* Visual card */}
              <div style={{ direction: 'ltr' }}>
                <div
                  style={{
                    background: 'linear-gradient(135deg, #050d1a 0%, #1a3352 100%)',
                    borderRadius: '20px',
                    padding: '40px',
                    border: `1px solid ${color}25`,
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '180px', height: '180px', background: `radial-gradient(circle, ${color}12 0%, transparent 70%)`, pointerEvents: 'none' }} />
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '32px' }}>
                    <div>
                      <div style={{ color: '#64748b', fontSize: '12px', marginBottom: '6px' }}>Service Highlight</div>
                      <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, color: '#ffffff', fontSize: '18px' }}>{title.split('(')[0].trim()}</div>
                    </div>
                    <div
                      style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: '12px',
                        backgroundColor: `${color}20`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Icon size={22} style={{ color }} />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { label: 'Strategy', val: 'Custom' },
                      { label: 'Reporting', val: 'Weekly' },
                      { label: 'Support', val: '24/5' },
                      { label: 'Contracts', val: 'Flexible' },
                    ].map(({ label, val }) => (
                      <div
                        key={label}
                        style={{
                          backgroundColor: 'rgba(255,255,255,0.04)',
                          borderRadius: '10px',
                          padding: '16px',
                          border: '1px solid rgba(255,255,255,0.06)',
                        }}
                      >
                        <div style={{ color: '#64748b', fontSize: '11px', marginBottom: '4px' }}>{label}</div>
                        <div style={{ color, fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '16px' }}>{val}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section style={{ padding: '96px 0', backgroundColor: '#050d1a' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <div className="text-center mb-16">
            <div className="srm-section-tag" style={{ marginBottom: '20px' }}>How We Work</div>
            <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 'clamp(28px, 4vw, 44px)', color: '#ffffff', letterSpacing: '-0.02em' }}>
              Our 5-Step Growth Process
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {process.map(({ step, title, desc }, i) => (
              <div key={step} style={{ position: 'relative', textAlign: 'center' }}>
                {i < process.length - 1 && (
                  <div className="hidden md:block" style={{ position: 'absolute', top: '22px', left: '60%', right: '-10%', height: '2px', background: 'linear-gradient(90deg, rgba(245,166,35,0.4), rgba(245,166,35,0.1))' }} />
                )}
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #f5a623, #fbbf24)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 16px',
                    fontFamily: "'Syne', sans-serif",
                    fontWeight: 800,
                    color: '#050d1a',
                    fontSize: '14px',
                    position: 'relative',
                    zIndex: 1,
                  }}
                >
                  {step}
                </div>
                <h4 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, color: '#ffffff', fontSize: '14px', marginBottom: '10px' }}>{title}</h4>
                <p style={{ color: '#64748b', fontSize: '12px', lineHeight: '1.6' }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding: '80px 0', backgroundColor: '#f8f8f4' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto', padding: '0 24px', textAlign: 'center' }}>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 'clamp(26px, 4vw, 40px)', color: '#050d1a', letterSpacing: '-0.02em', marginBottom: '16px' }}>
            Not Sure Which Service You Need?
          </h2>
          <p style={{ color: '#64748b', fontSize: '16px', lineHeight: '1.75', marginBottom: '36px' }}>
            Book a free consultation and we'll analyse your business and recommend the exact mix of services that will have the biggest impact on your growth.
          </p>
          <Link to="/contact" className="srm-btn-primary" style={{ fontSize: '14px', padding: '16px 32px' }}>
            Book Free Consultation <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  )
}
