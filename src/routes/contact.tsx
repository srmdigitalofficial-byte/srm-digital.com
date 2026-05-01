import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  MessageSquare,
  BarChart2,
  Search,
  Share2,
} from 'lucide-react'

export const Route = createFileRoute('/contact')({
  component: ContactPage,
})

const services = [
  'SEO Optimization',
  'Social Media Marketing',
  'PPC & Google Ads',
  'Content Marketing',
  'Email Marketing',
  'Web Design & Development',
  'Full Digital Strategy',
  'Not sure — need advice',
]

const budgets = [
  'Under ₹25,000/mo',
  '₹25,000 – ₹50,000/mo',
  '₹50,000 – ₹1 Lakh/mo',
  '₹1 Lakh – ₹2.5 Lakh/mo',
  'Above ₹2.5 Lakh/mo',
]

const contactInfo = [
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 98765 43210',
    sub: 'Mon–Sat, 9am–7pm IST',
    href: 'tel:+919876543210',
    color: '#f5a623',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'hello@srmdigital.in',
    sub: 'Replies within 4 business hours',
    href: 'mailto:hello@srmdigital.in',
    color: '#3b82f6',
  },
  {
    icon: MapPin,
    label: 'Office',
    value: '42 Digital Hub, Sector 18',
    sub: 'Noida, UP — 201301, India',
    href: '#',
    color: '#10b981',
  },
  {
    icon: Clock,
    label: 'Business Hours',
    value: 'Mon–Sat: 9am – 7pm',
    sub: 'Sunday: Closed',
    href: '#',
    color: '#8b5cf6',
  },
]

const faqs = [
  {
    q: 'How soon will I see results?',
    a: 'For paid channels like PPC, results can start within 7–14 days. SEO typically shows measurable organic growth within 3–6 months. Social media engagement usually improves within 4–8 weeks of consistent strategy implementation.',
  },
  {
    q: 'Do you work with small businesses?',
    a: 'Absolutely. We work with businesses of all sizes, from solo founders to enterprise brands. We build strategies appropriate for your stage, budget, and goals — and scale with you as you grow.',
  },
  {
    q: 'Are there long-term contracts?',
    a: "We don't believe in lock-in contracts. Our standard engagement is month-to-month after an initial 3-month setup period. We prefer to earn your continued trust through results, not contracts.",
  },
  {
    q: 'What makes SRM Digital different?',
    a: "Three things: radical transparency (you always know what we're doing and why), performance accountability (your goals are our KPIs), and genuine expertise (every specialist on your account is senior, not a fresh hire).",
  },
]

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    budget: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [activeQ, setActiveQ] = useState<number | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div style={{ fontFamily: "'Outfit', sans-serif" }}>
      {/* ── HERO ── */}
      <section
        style={{ backgroundColor: '#050d1a', padding: '80px 0 96px', position: 'relative', overflow: 'hidden' }}
        className="srm-hero-grid"
      >
        <div style={{ position: 'absolute', bottom: '10%', right: '5%', width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(245,166,35,0.06) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px', textAlign: 'center' }}>
          <div className="srm-section-tag" style={{ marginBottom: '24px' }}>Get In Touch</div>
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
            Let's Talk About{' '}
            <span style={{ color: '#f5a623' }}>Your Growth</span>
          </h1>
          <p style={{ color: '#94a3b8', fontSize: '17px', maxWidth: '520px', margin: '0 auto', lineHeight: '1.75' }}>
            Book a free 30-minute strategy call. No commitment, no sales pitch — just an honest conversation about your goals and how we can help.
          </p>
        </div>
      </section>

      {/* ── MAIN CONTENT ── */}
      <section style={{ padding: '80px 0', backgroundColor: '#f8f8f4' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

            {/* Contact Info */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '24px', color: '#050d1a', marginBottom: '8px' }}>
                  Contact Information
                </h2>
                <p style={{ color: '#64748b', fontSize: '14px', lineHeight: '1.7' }}>
                  Reach out through any of these channels or fill out the form and we'll get back to you within 4 hours.
                </p>
              </div>

              {contactInfo.map(({ icon: Icon, label, value, sub, href, color }) => (
                <a
                  key={label}
                  href={href}
                  style={{ textDecoration: 'none' }}
                >
                  <div
                    className="srm-card-hover"
                    style={{
                      backgroundColor: '#ffffff',
                      border: '1px solid #e8ecf0',
                      borderRadius: '12px',
                      padding: '20px',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '16px',
                    }}
                  >
                    <div
                      style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: '10px',
                        backgroundColor: `${color}12`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Icon size={20} style={{ color }} />
                    </div>
                    <div>
                      <div style={{ color: '#94a3b8', fontSize: '11px', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '4px' }}>{label}</div>
                      <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, color: '#0f172a', fontSize: '14px' }}>{value}</div>
                      <div style={{ color: '#94a3b8', fontSize: '12px', marginTop: '2px' }}>{sub}</div>
                    </div>
                  </div>
                </a>
              ))}

              {/* Quick wins */}
              <div
                style={{
                  background: 'linear-gradient(135deg, #050d1a, #1a3352)',
                  borderRadius: '12px',
                  padding: '24px',
                  border: '1px solid rgba(245,166,35,0.12)',
                  marginTop: '8px',
                }}
              >
                <div style={{ color: '#f5a623', fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '13px', marginBottom: '16px' }}>
                  What happens next?
                </div>
                {[
                  'We review your submission within 4 hours',
                  'A senior strategist contacts you to schedule a call',
                  'We prepare a custom audit of your digital presence',
                  'You receive your growth roadmap — free, no strings attached',
                ].map((step, i) => (
                  <div key={i} className="flex items-start gap-3" style={{ marginBottom: '12px' }}>
                    <div
                      style={{
                        width: '22px',
                        height: '22px',
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #f5a623, #fbbf24)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontFamily: "'Syne', sans-serif",
                        fontWeight: 800,
                        color: '#050d1a',
                        fontSize: '10px',
                        flexShrink: 0,
                        marginTop: '1px',
                      }}
                    >
                      {i + 1}
                    </div>
                    <span style={{ color: '#94a3b8', fontSize: '13px', lineHeight: '1.6' }}>{step}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Form */}
            <div style={{ gridColumn: 'span 2 / span 2' }}>
              <div
                style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #e8ecf0',
                  borderRadius: '20px',
                  padding: '48px',
                  boxShadow: '0 4px 24px rgba(5,13,26,0.06)',
                }}
              >
                {submitted ? (
                  <div style={{ textAlign: 'center', padding: '48px 0' }}>
                    <div
                      style={{
                        width: '72px',
                        height: '72px',
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #10b981, #059669)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 24px',
                      }}
                    >
                      <CheckCircle size={36} style={{ color: '#ffffff' }} />
                    </div>
                    <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '26px', color: '#050d1a', marginBottom: '12px' }}>
                      Message Received!
                    </h3>
                    <p style={{ color: '#64748b', fontSize: '15px', lineHeight: '1.75', maxWidth: '400px', margin: '0 auto' }}>
                      Thank you for reaching out. A member of our team will contact you within 4 business hours to schedule your free strategy session.
                    </p>
                  </div>
                ) : (
                  <>
                    <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '26px', color: '#050d1a', marginBottom: '8px' }}>
                      Get Your Free Digital Audit
                    </h2>
                    <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '36px', lineHeight: '1.6' }}>
                      Fill in your details and we'll prepare a custom analysis of your digital presence before our first call.
                    </p>

                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {[
                          { name: 'name', label: 'Full Name', type: 'text', placeholder: 'Rahul Sharma', required: true },
                          { name: 'email', label: 'Email Address', type: 'email', placeholder: 'rahul@company.com', required: true },
                          { name: 'phone', label: 'Phone Number', type: 'tel', placeholder: '+91 98765 43210', required: false },
                          { name: 'company', label: 'Company / Brand Name', type: 'text', placeholder: 'Your Company', required: false },
                        ].map(({ name, label, type, placeholder, required }) => (
                          <div key={name}>
                            <label
                              htmlFor={name}
                              style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px', fontFamily: "'Syne', sans-serif" }}
                            >
                              {label} {required && <span style={{ color: '#ef4444' }}>*</span>}
                            </label>
                            <input
                              id={name}
                              name={name}
                              type={type}
                              placeholder={placeholder}
                              required={required}
                              value={(formState as any)[name]}
                              onChange={handleChange}
                              style={{
                                width: '100%',
                                padding: '12px 16px',
                                border: '1.5px solid #e2e8f0',
                                borderRadius: '8px',
                                fontSize: '14px',
                                color: '#0f172a',
                                outline: 'none',
                                transition: 'border-color 0.2s',
                                fontFamily: "'Outfit', sans-serif",
                              }}
                              onFocus={(e) => (e.target.style.borderColor = '#f5a623')}
                              onBlur={(e) => (e.target.style.borderColor = '#e2e8f0')}
                            />
                          </div>
                        ))}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                          <label
                            htmlFor="service"
                            style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px', fontFamily: "'Syne', sans-serif" }}
                          >
                            Service Interested In
                          </label>
                          <select
                            id="service"
                            name="service"
                            value={formState.service}
                            onChange={handleChange}
                            style={{
                              width: '100%',
                              padding: '12px 16px',
                              border: '1.5px solid #e2e8f0',
                              borderRadius: '8px',
                              fontSize: '14px',
                              color: formState.service ? '#0f172a' : '#94a3b8',
                              outline: 'none',
                              backgroundColor: '#ffffff',
                              fontFamily: "'Outfit', sans-serif",
                              cursor: 'pointer',
                            }}
                            onFocus={(e) => (e.target.style.borderColor = '#f5a623')}
                            onBlur={(e) => (e.target.style.borderColor = '#e2e8f0')}
                          >
                            <option value="">Select a service...</option>
                            {services.map((s) => <option key={s} value={s}>{s}</option>)}
                          </select>
                        </div>
                        <div>
                          <label
                            htmlFor="budget"
                            style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px', fontFamily: "'Syne', sans-serif" }}
                          >
                            Monthly Budget Range
                          </label>
                          <select
                            id="budget"
                            name="budget"
                            value={formState.budget}
                            onChange={handleChange}
                            style={{
                              width: '100%',
                              padding: '12px 16px',
                              border: '1.5px solid #e2e8f0',
                              borderRadius: '8px',
                              fontSize: '14px',
                              color: formState.budget ? '#0f172a' : '#94a3b8',
                              outline: 'none',
                              backgroundColor: '#ffffff',
                              fontFamily: "'Outfit', sans-serif",
                              cursor: 'pointer',
                            }}
                            onFocus={(e) => (e.target.style.borderColor = '#f5a623')}
                            onBlur={(e) => (e.target.style.borderColor = '#e2e8f0')}
                          >
                            <option value="">Select budget range...</option>
                            {budgets.map((b) => <option key={b} value={b}>{b}</option>)}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="message"
                          style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#374151', marginBottom: '6px', fontFamily: "'Syne', sans-serif" }}
                        >
                          Tell Us About Your Goals
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          rows={5}
                          placeholder="What are your main marketing challenges? What does success look like for your business in the next 12 months?"
                          value={formState.message}
                          onChange={handleChange}
                          style={{
                            width: '100%',
                            padding: '14px 16px',
                            border: '1.5px solid #e2e8f0',
                            borderRadius: '8px',
                            fontSize: '14px',
                            color: '#0f172a',
                            outline: 'none',
                            resize: 'vertical',
                            fontFamily: "'Outfit', sans-serif",
                            lineHeight: '1.6',
                          }}
                          onFocus={(e) => (e.target.style.borderColor = '#f5a623')}
                          onBlur={(e) => (e.target.style.borderColor = '#e2e8f0')}
                        />
                      </div>

                      <button
                        type="submit"
                        className="srm-btn-primary"
                        style={{ alignSelf: 'flex-start', fontSize: '14px', padding: '16px 36px' }}
                      >
                        Send Message & Request Audit <Send size={15} />
                      </button>

                      <p style={{ color: '#94a3b8', fontSize: '12px' }}>
                        By submitting this form you agree to our Privacy Policy. We never share your information with third parties.
                      </p>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section style={{ padding: '80px 0', backgroundColor: '#ffffff' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 24px' }}>
          <div className="text-center mb-12">
            <div className="srm-section-tag" style={{ marginBottom: '16px' }}>FAQ</div>
            <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 'clamp(24px, 4vw, 36px)', color: '#050d1a', letterSpacing: '-0.02em' }}>
              Frequently Asked Questions
            </h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {faqs.map(({ q, a }, i) => (
              <div
                key={i}
                style={{
                  border: '1px solid',
                  borderColor: activeQ === i ? 'rgba(245,166,35,0.3)' : '#e8ecf0',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  backgroundColor: activeQ === i ? 'rgba(245,166,35,0.02)' : '#ffffff',
                  transition: 'all 0.2s ease',
                }}
              >
                <button
                  onClick={() => setActiveQ(activeQ === i ? null : i)}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '20px 24px',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '16px',
                  }}
                >
                  <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, color: '#0f172a', fontSize: '15px' }}>{q}</span>
                  <span
                    style={{
                      color: '#f5a623',
                      fontSize: '20px',
                      flexShrink: 0,
                      transition: 'transform 0.2s',
                      transform: activeQ === i ? 'rotate(45deg)' : 'rotate(0)',
                      lineHeight: 1,
                    }}
                  >
                    +
                  </span>
                </button>
                {activeQ === i && (
                  <div style={{ padding: '0 24px 20px' }}>
                    <p style={{ color: '#64748b', fontSize: '14px', lineHeight: '1.75' }}>{a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
