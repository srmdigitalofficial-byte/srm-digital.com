import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowRight, TrendingUp, Users, ExternalLink } from 'lucide-react'

export const Route = createFileRoute('/portfolio')({
  component: PortfolioPage,
})

const caseStudies = [
  {
    client: 'FreshKart India',
    industry: 'E-Commerce / Grocery',
    services: ['SEO', 'Content Marketing'],
    color: '#10b981',
    challenge:
      "FreshKart was struggling to compete against established online grocery giants. Their website was getting fewer than 5,000 organic visits per month, and their blog had no search strategy behind it. They were invisible on Google for every category keyword that mattered.",
    solution:
      'We performed a deep technical SEO audit, restructured their site architecture for crawlability, and built a content strategy around high-intent grocery and recipe keywords. Over 12 months, we published 180+ optimised articles and resolved 40+ technical issues.',
    results: [
      { metric: '312%', label: 'Organic Traffic Increase' },
      { metric: '#1', label: 'Rankings for 47 Keywords' },
      { metric: '₹2.4Cr', label: 'Attributed Revenue' },
      { metric: '12mo', label: 'Timeline' },
    ],
    quote: 'SRM Digital gave us the organic engine our business needed. We now get more traffic from Google than all our paid channels combined.',
    quoteName: 'Arjun Sharma, Founder',
    initials: 'FK',
  },
  {
    client: 'TechNova Solutions',
    industry: 'B2B SaaS',
    services: ['PPC', 'LinkedIn Ads', 'Landing Pages'],
    color: '#f5a623',
    challenge:
      "TechNova's Google Ads account had been managed in-house for 2 years and was burning through ₹80 lakh a year with a ROAS of 1.8x. Leadership knew there was a problem but didn't have the in-house expertise to fix it. Their LinkedIn presence was non-existent despite being a B2B product.",
    solution:
      'We audited their ad account and found massive inefficiencies in targeting, bidding strategy, and landing page alignment. We restructured the entire account, built intent-based ad groups, launched LinkedIn lead gen campaigns, and created 6 dedicated landing pages.',
    results: [
      { metric: '8.4x', label: 'Google Ads ROAS' },
      { metric: '85%', label: 'Lead Volume Increase' },
      { metric: '63%', label: 'Cost Per Lead Reduction' },
      { metric: '6mo', label: 'Timeline' },
    ],
    quote: "The transformation in our paid media performance was night and day. SRM's team understands B2B in a way most agencies simply don't.",
    quoteName: 'Priya Nair, Marketing Head',
    initials: 'TN',
  },
  {
    client: 'StyleCraft Boutique',
    industry: 'Fashion & Lifestyle',
    services: ['Social Media', 'Influencer Marketing', 'Reels'],
    color: '#8b5cf6',
    challenge:
      "StyleCraft was a premium boutique fashion brand with a beautiful product but a tiny social media presence — just 2,100 Instagram followers and almost no engagement. They had tried in-house social media management but couldn't create content consistently at the quality level their brand deserved.",
    solution:
      "We rebuilt their Instagram strategy from the ground up — new visual identity, content pillars, and a consistent shooting and editing process. We ran 3 targeted influencer collaborations per month and built a Reels production pipeline that delivered 12 Reels monthly.",
    results: [
      { metric: '87K', label: 'Instagram Followers' },
      { metric: '240%', label: 'Engagement Rate Growth' },
      { metric: '2.1x', label: 'Direct Social Sales' },
      { metric: '14mo', label: 'Timeline' },
    ],
    quote: "Our brand looks like a different company online now. The content quality and the community we've built on Instagram have genuinely surprised us.",
    quoteName: 'Rohit Kapoor, CEO',
    initials: 'SC',
  },
  {
    client: 'MediCare Plus',
    industry: 'Healthcare Services',
    services: ['Email Marketing', 'CRM Automation', 'SEO'],
    color: '#ef4444',
    challenge:
      "MediCare Plus had a large patient database of 45,000+ contacts but was sending generic, batch-and-blast emails that achieved open rates of 11% — well below the 25% healthcare industry average. Patient re-engagement and appointment reminders were almost entirely non-automated.",
    solution:
      "We migrated their email platform, built a full segmentation model based on treatment history and engagement, and created 8 automated journey sequences — including appointment reminders, post-care follow-ups, annual health checkup reminders, and win-back flows.",
    results: [
      { metric: '67.4%', label: 'Email Open Rate' },
      { metric: '8 flows', label: 'Automation Sequences' },
      { metric: '34%', label: 'Appointment Rebooking' },
      { metric: '5mo', label: 'Timeline' },
    ],
    quote: 'The email automation program SRM built has fundamentally changed how we communicate with our patients. The results have exceeded every expectation.',
    quoteName: 'Dr. Suresh Menon, Director',
    initials: 'MP',
  },
  {
    client: 'BuildRight Constructions',
    industry: 'Real Estate & Construction',
    services: ['Web Design', 'SEO', 'Google Ads'],
    color: '#06b6d4',
    challenge:
      'BuildRight had a 12-year-old website that was not mobile-friendly, had a 78% bounce rate, and ranked for almost no local search terms. They were losing qualified leads to competitors every single day and had no way to track where website visitors were coming from.',
    solution:
      'We completely redesigned their website with a conversion-first architecture, implemented full analytics and call tracking, launched local SEO targeting 3 city markets, and ran targeted Google Ads campaigns for their primary project types.',
    results: [
      { metric: '190%', label: 'Website Traffic Growth' },
      { metric: '41%', label: 'Bounce Rate Reduction' },
      { metric: '3.8x', label: 'Lead Form Submissions' },
      { metric: '9mo', label: 'Timeline' },
    ],
    quote: "We finally have a website we're proud of — and more importantly, one that actually generates leads. Our digital marketing was non-existent before SRM.",
    quoteName: 'Raj Malhotra, MD',
    initials: 'BR',
  },
  {
    client: 'CityEats Restaurant Chain',
    industry: 'Food & Beverage',
    services: ['Meta Ads', 'Google Ads', 'Social Media'],
    color: '#f59e0b',
    challenge:
      "CityEats had 14 restaurant locations across Delhi NCR but their online discoverability was weak. Their Meta ads were delivering a ROAS of 2.1x and their Google My Business listings were inconsistent and poorly optimised. They had very little social media engagement despite having a genuinely beloved product.",
    solution:
      "We optimised and standardised all 14 Google Business listings, launched location-specific Meta ad campaigns with geo-targeting, revamped their social content strategy, and introduced a loyalty-driving email program. Every campaign was tied to footfall and online order data.",
    results: [
      { metric: '420%', label: 'Google Ads ROI' },
      { metric: '67%', label: 'Online Order Increase' },
      { metric: '28K', label: 'New Social Followers' },
      { metric: '8mo', label: 'Timeline' },
    ],
    quote: 'The Google Ads ROI alone has paid for SRM\'s services many times over. But what really impresses us is how they understand the restaurant business.',
    quoteName: 'Kavita Bose, CMO',
    initials: 'CE',
  },
]

export default function PortfolioPage() {
  return (
    <div style={{ fontFamily: "'Outfit', sans-serif" }}>
      {/* ── HERO ── */}
      <section
        style={{ backgroundColor: '#050d1a', padding: '80px 0 96px', position: 'relative', overflow: 'hidden' }}
        className="srm-hero-grid"
      >
        <div style={{ position: 'absolute', top: '20%', left: '5%', width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(245,166,35,0.05) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px', textAlign: 'center' }}>
          <div className="srm-section-tag" style={{ marginBottom: '24px' }}>Our Work</div>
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
            Real Campaigns.{' '}
            <span style={{ color: '#f5a623' }}>Real Results.</span>
          </h1>
          <p style={{ color: '#94a3b8', fontSize: '17px', maxWidth: '540px', margin: '0 auto', lineHeight: '1.75' }}>
            Six detailed case studies showing exactly how we helped brands like yours grow faster with digital marketing.
          </p>
        </div>
      </section>

      {/* ── CASE STUDIES ── */}
      <section style={{ padding: '96px 0', backgroundColor: '#ffffff' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px', display: 'flex', flexDirection: 'column', gap: '80px' }}>
          {caseStudies.map(({ client, industry, services, color, challenge, solution, results, quote, quoteName, initials }, i) => (
            <div
              key={client}
              style={{
                border: '1px solid #e8ecf0',
                borderRadius: '20px',
                overflow: 'hidden',
                boxShadow: '0 4px 24px rgba(5,13,26,0.06)',
              }}
            >
              {/* Card header */}
              <div
                style={{
                  background: `linear-gradient(135deg, #050d1a, #1a3352)`,
                  padding: '36px 40px',
                  borderBottom: `3px solid ${color}`,
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '20px',
                }}
              >
                <div className="flex items-center gap-4">
                  <div
                    style={{
                      width: '60px',
                      height: '60px',
                      borderRadius: '14px',
                      backgroundColor: `${color}20`,
                      border: `2px solid ${color}40`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: "'Syne', sans-serif",
                      fontWeight: 800,
                      color,
                      fontSize: '16px',
                      flexShrink: 0,
                    }}
                  >
                    {initials}
                  </div>
                  <div>
                    <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, color: '#ffffff', fontSize: '22px', marginBottom: '4px' }}>{client}</h2>
                    <span style={{ color: '#64748b', fontSize: '13px' }}>{industry}</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {services.map((s) => (
                    <span
                      key={s}
                      style={{
                        padding: '5px 12px',
                        backgroundColor: `${color}15`,
                        color,
                        borderRadius: '4px',
                        fontSize: '12px',
                        fontWeight: 600,
                        border: `1px solid ${color}30`,
                      }}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Body */}
              <div style={{ padding: '40px' }}>
                {/* Results row */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                  {results.map(({ metric, label }) => (
                    <div
                      key={label}
                      style={{
                        textAlign: 'center',
                        padding: '20px 16px',
                        backgroundColor: `${color}08`,
                        border: `1px solid ${color}20`,
                        borderRadius: '12px',
                      }}
                    >
                      <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '28px', color, lineHeight: 1 }}>{metric}</div>
                      <div style={{ color: '#64748b', fontSize: '12px', marginTop: '6px', lineHeight: '1.3' }}>{label}</div>
                    </div>
                  ))}
                </div>

                {/* Challenge + Solution */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                  <div>
                    <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, color: '#0f172a', fontSize: '14px', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '12px' }}>
                      The Challenge
                    </div>
                    <p style={{ color: '#64748b', fontSize: '14px', lineHeight: '1.75' }}>{challenge}</p>
                  </div>
                  <div>
                    <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, color: '#0f172a', fontSize: '14px', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '12px' }}>
                      Our Solution
                    </div>
                    <p style={{ color: '#64748b', fontSize: '14px', lineHeight: '1.75' }}>{solution}</p>
                  </div>
                </div>

                {/* Quote */}
                <div
                  style={{
                    background: `linear-gradient(135deg, ${color}08, ${color}04)`,
                    border: `1px solid ${color}20`,
                    borderLeft: `4px solid ${color}`,
                    borderRadius: '0 10px 10px 0',
                    padding: '24px 28px',
                  }}
                >
                  <p style={{ color: '#374151', fontSize: '15px', lineHeight: '1.7', fontStyle: 'italic', marginBottom: '12px' }}>
                    "{quote}"
                  </p>
                  <div style={{ color, fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '13px' }}>— {quoteName}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section
        style={{
          padding: '96px 0',
          background: 'linear-gradient(135deg, #050d1a 0%, #1a3352 50%, #050d1a 100%)',
        }}
      >
        <div style={{ maxWidth: '700px', margin: '0 auto', padding: '0 24px', textAlign: 'center' }}>
          <div className="srm-section-tag" style={{ marginBottom: '24px' }}>Your Turn</div>
          <h2
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
              fontSize: 'clamp(28px, 5vw, 48px)',
              color: '#ffffff',
              letterSpacing: '-0.02em',
              lineHeight: '1.15',
              marginBottom: '20px',
            }}
          >
            Ready to Become Our Next{' '}
            <span style={{ color: '#f5a623' }}>Success Story?</span>
          </h2>
          <p style={{ color: '#94a3b8', fontSize: '17px', lineHeight: '1.7', marginBottom: '40px' }}>
            Get a free audit of your current digital presence. We'll show you the exact opportunities your competitors are exploiting — and how we'd fix them.
          </p>
          <Link to="/contact" className="srm-btn-primary" style={{ fontSize: '14px', padding: '16px 32px' }}>
            Get Your Free Audit <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  )
}
