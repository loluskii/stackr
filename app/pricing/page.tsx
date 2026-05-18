'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

export default function Pricing() {
  const [plan, setPlanState] = useState<'free' | 'pro'>('free')
  const [subs, setSubs] = useState(500)
  const [price, setPrice] = useState(2500)

  const fee = plan === 'free' ? 0.08 : 0.05
  const gross = subs * price
  const stackrFee = Math.round(gross * fee)
  const earn = gross - stackrFee
  const annual = earn * 12
  const fmt = (n: number) => '₦' + n.toLocaleString('en-NG')

  useEffect(() => {
    const init = async () => {
      const { gsap } = await import('gsap')
      const { ScrollTrigger } = await import('gsap/ScrollTrigger')
      gsap.registerPlugin(ScrollTrigger)

      gsap.utils.toArray<Element>('.reveal').forEach((el, i) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: 'power2.out',
            delay: (i % 3) * 0.08,
            scrollTrigger: { trigger: el, start: 'top 87%', toggleActions: 'play none none none' },
          }
        )
      })

      gsap
        .timeline({ delay: 0.3 })
        .from('.ph-eyebrow', { opacity: 0, y: 16, duration: 0.5, ease: 'power2.out' })
        .from('.page-hero h1', { opacity: 0, y: 28, duration: 0.75, ease: 'power3.out' }, '-=.2')
        .from('.page-hero p', { opacity: 0, y: 16, duration: 0.55, ease: 'power2.out' }, '-=.35')

      ScrollTrigger.create({
        start: 80,
        onEnter: () => {
          const nav = document.querySelector('nav')
          if (nav) nav.style.boxShadow = '0 2px 20px rgba(15,14,12,0.08)'
        },
        onLeaveBack: () => {
          const nav = document.querySelector('nav')
          if (nav) nav.style.boxShadow = 'none'
        },
      })
    }
    init()
  }, [])

  const toggleFaq = (e: React.MouseEvent<HTMLDivElement>) => {
    const item = (e.currentTarget as HTMLElement).parentElement
    if (!item) return
    const wasOpen = item.classList.contains('open')
    document.querySelectorAll('.faq-item').forEach((i) => i.classList.remove('open'))
    if (!wasOpen) item.classList.add('open')
  }

  return (
    <>
      <Nav />

      <section className="page-hero">
        <div className="ph-blob"></div>
        <div className="ph-inner">
          <div className="ph-eyebrow"><span className="eline"></span>Pricing<span className="eline"></span></div>
          <h1>We only win <em>when you do.</em></h1>
          <p>No monthly subscription until you&apos;re earning. We take a small percentage of your revenue — so our incentives are perfectly aligned with yours.</p>
        </div>
      </section>

      {/* PLANS */}
      <div className="pricing-section">
        <div className="pricing-inner-pg">
          <div className="pricing-grid">
            <div className="pcard-pg reveal">
              <div className="ptag">Free</div>
              <div className="pbig">₦0 <span>/ month</span></div>
              <div className="pfee">Stackr takes 8% of subscription revenue</div>
              <div className="pdesc">Start writing, build your audience, and earn your first subscriptions — completely free. Only pay Stackr when you earn.</div>
              <ul className="plist">
                <li>Unlimited free + paid issues</li>
                <li>Up to 500 subscribers</li>
                <li>Built-in email delivery</li>
                <li>Local payment collection (Naira, Cedis, USD)</li>
                <li>Basic analytics dashboard</li>
                <li>Same-day bank payouts</li>
                <li>Reader page at yourname.stackr.co</li>
              </ul>
              <Link href="/#cta" className="pcta pcta-out">Start writing free →</Link>
            </div>
            <div className="pcard-pg feat reveal">
              <div className="ptag">Pro</div>
              <div className="pbig">$12 <span>/ month</span></div>
              <div className="pfee">Stackr takes 5% of subscription revenue</div>
              <div className="pdesc">For writers turning their newsletter into a real income. Lower fee, unlimited scale, and everything you need to grow.</div>
              <ul className="plist">
                <li>Everything in Free</li>
                <li>Unlimited subscribers</li>
                <li>Custom domain (your-newsletter.com)</li>
                <li>Referral and affiliate program</li>
                <li>Advanced analytics and exports</li>
                <li>Subscriber segmentation</li>
                <li>Priority support — 4 hour response</li>
              </ul>
              <Link href="/#cta" className="pcta pcta-solid">Get Pro →</Link>
            </div>
          </div>
        </div>
      </div>

      {/* COMPARISON TABLE */}
      <div className="comparison-section">
        <div className="comparison-inner">
          <div className="slbl reveal">Everything side by side</div>
          <h2 className="sh2 reveal">Full feature <em>comparison.</em></h2>
          <table className="comp-table">
            <thead>
              <tr>
                <th style={{ width: '45%' }}>Feature</th>
                <th>Free</th>
                <th className="th-feat">Pro</th>
              </tr>
            </thead>
            <tbody>
              <tr className="section-divider"><td colSpan={3}>Pricing</td></tr>
              <tr><td className="td-lbl">Monthly fee</td><td className="td-val">₦0</td><td className="td-val">$12</td></tr>
              <tr><td className="td-lbl">Revenue share</td><td className="td-val">8%</td><td className="td-val">5%</td></tr>
              <tr className="section-divider"><td colSpan={3}>Publishing</td></tr>
              <tr><td className="td-lbl">Unlimited issues</td><td className="td-yes">✓</td><td className="td-yes">✓</td></tr>
              <tr><td className="td-lbl">Free + paid content tiers</td><td className="td-yes">✓</td><td className="td-yes">✓</td></tr>
              <tr><td className="td-lbl">Scheduling</td><td className="td-yes">✓</td><td className="td-yes">✓</td></tr>
              <tr><td className="td-lbl">Email delivery</td><td className="td-yes">✓</td><td className="td-yes">✓</td></tr>
              <tr><td className="td-lbl">Issue archive</td><td className="td-yes">✓</td><td className="td-yes">✓</td></tr>
              <tr className="section-divider"><td colSpan={3}>Subscribers &amp; payments</td></tr>
              <tr><td className="td-lbl">Subscriber limit</td><td className="td-val">500</td><td className="td-val">Unlimited</td></tr>
              <tr><td className="td-lbl">Naira subscriptions</td><td className="td-yes">✓</td><td className="td-yes">✓</td></tr>
              <tr><td className="td-lbl">Cedis subscriptions</td><td className="td-yes">✓</td><td className="td-yes">✓</td></tr>
              <tr><td className="td-lbl">USD subscriptions</td><td className="td-yes">✓</td><td className="td-yes">✓</td></tr>
              <tr><td className="td-lbl">Same-day bank payouts</td><td className="td-yes">✓</td><td className="td-yes">✓</td></tr>
              <tr className="section-divider"><td colSpan={3}>Growth tools</td></tr>
              <tr><td className="td-lbl">Referral program</td><td className="td-no">—</td><td className="td-yes">✓</td></tr>
              <tr><td className="td-lbl">Subscriber segmentation</td><td className="td-no">—</td><td className="td-yes">✓</td></tr>
              <tr><td className="td-lbl">Custom domain</td><td className="td-no">—</td><td className="td-yes">✓</td></tr>
              <tr><td className="td-lbl">Analytics export</td><td className="td-no">—</td><td className="td-yes">✓</td></tr>
              <tr className="section-divider"><td colSpan={3}>Support</td></tr>
              <tr><td className="td-lbl">Email support</td><td className="td-yes">✓</td><td className="td-yes">✓</td></tr>
              <tr><td className="td-lbl">Response time</td><td className="td-val">48 hours</td><td className="td-val">4 hours</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* REVENUE CALCULATOR */}
      <div className="calc-section">
        <div className="calc-inner">
          <div className="slbl reveal">Revenue calculator</div>
          <h2 className="sh2 reveal">See exactly what <em>you&apos;ll earn.</em></h2>
          <p className="sp reveal">Move the sliders to match your goals. The numbers update in real time so you can see exactly how much Stackr takes — and how much lands in your pocket.</p>
          <div className="calc-grid">
            <div className="calc-controls">
              <div className="reveal">
                <div className="calc-label">Paid subscribers <span>{subs.toLocaleString()}</span></div>
                <input type="range" className="calc-slider" min={10} max={5000} step={10} value={subs} onChange={(e) => setSubs(parseInt(e.target.value))} />
              </div>
              <div className="reveal">
                <div className="calc-label">Monthly price <span>₦{price.toLocaleString('en-NG')}</span></div>
                <input type="range" className="calc-slider" min={500} max={10000} step={100} value={price} onChange={(e) => setPrice(parseInt(e.target.value))} />
              </div>
              <div className="reveal">
                <div className="calc-label" style={{ marginBottom: '.75rem' }}>Your plan</div>
                <div className="calc-plan-toggle">
                  <div className={`calc-plan-opt${plan === 'free' ? ' active' : ''}`} onClick={() => setPlanState('free')}>Free (8% fee)</div>
                  <div className={`calc-plan-opt${plan === 'pro' ? ' active' : ''}`} onClick={() => setPlanState('pro')}>Pro (5% fee)</div>
                </div>
              </div>
              <div className="reveal" style={{ background: 'var(--white)', border: '1px solid var(--border)', borderRadius: 'var(--r)', padding: '1.25rem' }}>
                <div style={{ fontSize: '.78rem', color: 'var(--muted)', lineHeight: 1.65 }}>
                  <strong style={{ color: 'var(--ink)', display: 'block', marginBottom: '.35rem' }}>How the math works</strong>
                  Stackr charges a percentage of each subscription collected. If a reader subscribes at ₦2,500/month, we take our percentage and send the rest to your bank — same day.
                </div>
              </div>
            </div>
            <div className="calc-results reveal">
              <div className="cr-title">Your monthly earnings</div>
              <div className="cr-row">
                <div className="cr-lbl">Gross revenue</div>
                <div className="cr-val">{fmt(gross)}</div>
              </div>
              <div className="cr-row">
                <div>
                  <div className="cr-lbl">Stackr fee ({plan === 'free' ? '8' : '5'}%)</div>
                  <div className="cr-fee">{plan === 'free' ? 'Free plan' : 'Pro plan'}</div>
                </div>
                <div className="cr-val" style={{ color: 'var(--dim)' }}>−{fmt(stackrFee)}</div>
              </div>
              <div className="cr-row">
                <div className="cr-lbl" style={{ fontWeight: 600, color: 'var(--ink)' }}>You earn</div>
                <div className="cr-val big amber">{fmt(earn)}</div>
              </div>
              <div className="cr-annual">
                <div className="cr-annual-lbl">Annual projection</div>
                <div className="cr-annual-val">{fmt(annual)}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="faq-section">
        <div className="faq-inner">
          <div className="slbl reveal">FAQ</div>
          <h2 className="sh2 reveal">Common <em>questions.</em></h2>
          <div className="faq-list">
            {[
              {
                q: 'Is there a minimum earning before I can withdraw?',
                a: 'No minimum. As soon as a subscriber pays, those earnings are available for payout. You can withdraw same day, every day, or let it accumulate — your choice. Payouts go directly to your Nigerian or Ghanaian bank account.',
              },
              {
                q: 'How does the revenue share compare to Substack?',
                a: "Substack takes 10% plus Stripe's payment processing fee (which adds another 2–3% and often doesn't work for African readers anyway). Our Free plan takes 8% with local payment processing included. Pro is 5% all-in. And we actually pay your bank account.",
              },
              {
                q: 'What payment methods can my readers use?',
                a: 'Nigerian readers can pay via bank transfer, Paystack (card, bank, USSD), or direct debit. Ghanaian readers can pay via MTN Mobile Money, Vodafone Cash, or card. Readers elsewhere can pay via international card in USD. No Stripe required.',
              },
              {
                q: 'Can I migrate from Substack or another platform?',
                a: 'Yes. We have an import tool that pulls your subscriber list and past issues from Substack, Mailchimp, and ConvertKit. Migration typically takes under 10 minutes. Your existing free subscribers are imported; paid subscribers are prompted to resubscribe through Stackr.',
              },
              {
                q: 'What happens if I want to cancel?',
                a: "You can export all your subscriber data and issue content at any time. If you cancel Pro, you revert to Free — your newsletter stays active and your subscribers remain yours. We don't hold your audience hostage.",
              },
            ].map(({ q, a }) => (
              <div key={q} className="faq-item">
                <div className="faq-q" onClick={toggleFaq}>
                  <span className="faq-q-text">{q}</span>
                  <span className="faq-icon">+</span>
                </div>
                <div className="faq-a">
                  <div className="faq-a-inner">{a}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="cta-sec-dark">
        <div className="cta-inner-dark">
          <div className="cta-eyebrow"><span className="eline"></span>Start today<span className="eline"></span></div>
          <h2 className="reveal">Start free. <em>Upgrade when it makes sense.</em></h2>
          <p className="reveal">No credit card, no contracts, no risk. Set up your newsletter in 5 minutes and start earning from day one.</p>
          <Link href="/#cta" className="btn-amber reveal">Start writing for free →</Link>
          <div className="cta-note-dark reveal">Free plan forever · Pro from $12/month · Cancel anytime</div>
        </div>
      </div>

      <Footer variant="simple" />
    </>
  )
}
