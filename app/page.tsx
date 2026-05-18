'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

export default function Home() {
  useEffect(() => {
    const init = async () => {
      const { gsap } = await import('gsap')
      const { ScrollTrigger } = await import('gsap/ScrollTrigger')
      gsap.registerPlugin(ScrollTrigger)

      // HERO entrance
      const heroTl = gsap.timeline({ delay: 0.3 })
      heroTl
        .from('#heyebrow', { opacity: 0, x: -16, duration: 0.5, ease: 'power2.out' })
        .from('#hh1', { opacity: 0, y: 36, duration: 0.85, ease: 'power3.out' }, '-=.2')
        .from('#hsub', { opacity: 0, y: 20, duration: 0.6, ease: 'power2.out' }, '-=.45')
        .from('#hcta', { opacity: 0, y: 16, duration: 0.5, ease: 'power2.out' }, '-=.35')
        .from('#hproof', { opacity: 0, y: 12, duration: 0.4, ease: 'power2.out' }, '-=.25')
        .from('#hmock', { opacity: 0, y: 30, duration: 0.8, ease: 'power2.out' }, '-=.5')

      // Scroll reveals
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

      // Feature grid stagger
      gsap.utils.toArray<Element>('.feat-item').forEach((el, i) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: 'power2.out',
            delay: i * 0.06,
            scrollTrigger: { trigger: '.feat-grid', start: 'top 85%', once: true },
          }
        )
      })

      // Stats counters
      document.querySelectorAll<HTMLElement>('.sn[data-target]').forEach((el) => {
        const target = parseFloat(el.dataset.target || '0')
        const suffix = el.dataset.suffix || ''
        const prefix = el.dataset.prefix || ''
        const obj = { val: 0 }
        gsap.to(obj, {
          val: target,
          duration: 1.8,
          ease: 'power2.out',
          onUpdate: () => {
            const v = target > 100 ? Math.round(obj.val) : obj.val.toFixed(0)
            el.textContent = prefix + v + suffix
          },
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        })
      })

      // Newsletter mock subtle float
      gsap.to('#hmock', { y: -8, duration: 3, repeat: -1, yoyo: true, ease: 'sine.inOut' })

      // Nav shadow on scroll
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

  return (
    <>
      <Nav />

      {/* HERO */}
      <section className="hero">
        <div className="hero-blob"></div>
        <div className="hero-blob-2"></div>
        <div className="hero-inner">
          <div className="hero-text">
            <div className="hero-eyebrow" id="heyebrow">
              <span className="eyebrow-line"></span>For African writers
            </div>
            <h1 id="hh1">
              Get paid for your writing.<br /><em>By your African readers.</em>
            </h1>
            <p className="hero-sub" id="hsub">
              Stackr lets you publish a paid newsletter and collect subscriptions from readers in{' '}
              <strong>Naira, Cedis, or USD</strong> — with same-day payouts to your bank. No Stripe. No frozen accounts.
            </p>
            <div className="hero-cta-row" id="hcta">
              <Link href="#cta" className="btn-ink">Start your newsletter →</Link>
              <Link href="#creators" className="btn-outline">See who&apos;s earning</Link>
            </div>
            <div className="hero-proof" id="hproof">
              <div className="proof-avatars">
                <div className="proof-av">FA</div>
                <div className="proof-av">KO</div>
                <div className="proof-av">AN</div>
                <div className="proof-av">YA</div>
              </div>
              <div className="proof-text">
                <strong>2,400 African writers</strong>
                earning on Stackr right now
              </div>
            </div>
          </div>

          {/* NEWSLETTER MOCK */}
          <div className="nm-wrap reveal" id="hmock">
            <div className="nm-float">Live on Stackr ✓</div>
            <div className="newsletter-mock">
              <div className="nm-bar">
                <span className="nm-dot nm-dot-r"></span>
                <span className="nm-dot nm-dot-y"></span>
                <span className="nm-dot nm-dot-g"></span>
              </div>
              <div className="nm-content">
                <div className="nm-pub">
                  <div className="nm-pub-name">The Lagos Letter</div>
                  <div className="nm-issue">Issue #47 · Paid</div>
                </div>
                <div className="nm-headline">Nigeria&apos;s startup winter: who survives and why the survivors matter</div>
                <div className="nm-preview">
                  The correction was inevitable. Between 2020 and 2023, Nigerian startups raised over $3 billion. This year,
                  that number collapsed. But in the rubble, something interesting is happening to the companies that are still
                  standing...
                </div>
              </div>
              <div className="nm-fade" style={{ height: '30px', background: 'linear-gradient(to bottom,transparent,var(--white))', marginTop: '-15px' }}></div>
              <div className="nm-gate">
                <div className="nm-gate-lbl">This is a subscriber-only post</div>
                <Link href="#" className="nm-sub-btn">Subscribe for ₦2,500/month</Link>
              </div>
              <div className="nm-footer">
                <span className="nm-readers"><span className="nm-dot-live"></span>2,340 readers</span>
                <span>47 issues · ₦186k/month</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <div className="stats-bar">
        <div className="stats-inner">
          <div className="stat">
            <div className="sn" data-target="2400" data-suffix="+">0</div>
            <div className="sl">Active newsletters</div>
          </div>
          <div className="stat">
            <div className="sn" data-prefix="₦" data-target="48" data-suffix="M+">₦0</div>
            <div className="sl">Paid out to creators</div>
          </div>
          <div className="stat">
            <div className="sn" data-target="94" data-suffix="k+">0</div>
            <div className="sl">Paying subscribers</div>
          </div>
          <div className="stat">
            <div className="sn">Same day</div>
            <div className="sl">Payouts to your bank</div>
          </div>
        </div>
      </div>

      {/* PROBLEM */}
      <div className="problem-sec">
        <div className="prob-inner">
          <div className="sec-head">
            <div className="slbl reveal">The problem</div>
            <h2 className="reveal">The tools exist. <em>They just don&apos;t work for you.</em></h2>
            <p className="reveal">
              Substack, Patreon, Gumroad — they were built for writers with US bank accounts and readers with foreign
              cards. You have neither. Stackr was built for exactly this gap.
            </p>
          </div>
          <div className="prob-grid">
            <div className="pain-list">
              <div className="pain-item reveal">
                <div className="pain-num">01</div>
                <div className="pain-body">
                  <h3>Substack doesn&apos;t pay Nigerian banks</h3>
                  <p>
                    You can write on Substack. Your readers can even subscribe. But Substack pays via Stripe, which
                    doesn&apos;t support NGN payouts. Your money sits inaccessible.
                  </p>
                  <span className="pain-tag">Substack · Stripe issue</span>
                </div>
              </div>
              <div className="pain-item reveal">
                <div className="pain-num">02</div>
                <div className="pain-body">
                  <h3>Your African readers can&apos;t pay with foreign cards</h3>
                  <p>
                    Most of your audience doesn&apos;t have a Visa or Mastercard that works with international platforms.
                    Patreon and Gumroad lose you 60–80% of potential subscribers at checkout.
                  </p>
                  <span className="pain-tag">Patreon · Gumroad issue</span>
                </div>
              </div>
              <div className="pain-item reveal">
                <div className="pain-num">03</div>
                <div className="pain-body">
                  <h3>Selar handles products — not newsletters</h3>
                  <p>
                    Selar is excellent for selling digital products. But it has no native email delivery, no subscriber
                    management, and no editorial publishing workflow. It&apos;s a store, not a newsletter platform.
                  </p>
                  <span className="pain-tag">Selar · Mainstack issue</span>
                </div>
              </div>
            </div>
            <div className="reveal" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <div style={{ background: 'var(--cream-mid)', border: '1px solid var(--border)', borderRadius: 'var(--rl)', padding: '2rem' }}>
                <div className="slbl" style={{ marginBottom: '1.5rem' }}>What Stackr gives you instead</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {[
                    { title: 'Accept subscriptions in Naira, Cedis, or USD', desc: 'Your readers pay locally. You get paid locally. No currency gymnastics.' },
                    { title: 'Built-in email delivery — no MailChimp needed', desc: 'Write, schedule, and send your newsletter entirely inside Stackr.' },
                    { title: 'Same-day payouts to any Nigerian or Ghanaian bank', desc: 'Earnings hit your account the same day. No 14-day waiting periods.' },
                    { title: 'No frozen accounts, no payout denials', desc: "We don't use the same rails as Selar. Different infrastructure, different reliability." },
                  ].map((item) => (
                    <div key={item.title} style={{ display: 'flex', alignItems: 'flex-start', gap: '.75rem' }}>
                      <span style={{ color: 'var(--amber)', fontSize: '1.1rem', flexShrink: 0, marginTop: '.1rem' }}>✓</span>
                      <div>
                        <strong style={{ fontSize: '.9rem', color: 'var(--ink)', display: 'block', marginBottom: '.2rem' }}>{item.title}</strong>
                        <span style={{ fontSize: '.82rem', color: 'var(--muted)' }}>{item.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* HOW IT WORKS */}
      <div className="how-sec" id="how">
        <div className="how-inner">
          <div className="sec-head">
            <div className="slbl reveal">How it works</div>
            <h2 className="reveal">From first draft to <em>first payment.</em></h2>
            <p className="reveal">Stackr handles everything between your writing and your bank account. You focus on the words.</p>
          </div>
          <div className="how-steps">
            <div className="how-step reveal">
              <div className="how-step-num">1</div>
              <h3>Create your newsletter</h3>
              <p>Pick a name, write a short description, set your subscription price in Naira, Cedis, or USD.</p>
              <span className="how-step-time">⚡ Under 5 minutes</span>
            </div>
            <div className="how-step active reveal">
              <div className="how-step-num">2</div>
              <h3>Write and publish</h3>
              <p>Use our clean editor to write issues. Decide what&apos;s free and what&apos;s paid. Send to your list.</p>
              <span className="how-step-time">Your pace, your schedule</span>
            </div>
            <div className="how-step reveal">
              <div className="how-step-num">3</div>
              <h3>Get paid same day</h3>
              <p>Readers subscribe, you get notified. Payouts land in your bank account the same day — every time.</p>
              <span className="how-step-time">Same-day payouts</span>
            </div>
          </div>
        </div>
      </div>

      {/* FEATURES */}
      <div className="features-sec" id="features">
        <div className="feat-inner">
          <div className="sec-head">
            <div className="slbl reveal">Features</div>
            <h2 className="reveal">Everything a serious writer needs. <em>Nothing they don&apos;t.</em></h2>
            <p className="reveal">
              We built Stackr around one question: what does an African newsletter writer actually need to grow a
              sustainable income?
            </p>
          </div>
          <div className="feat-grid reveal">
            <div className="feat-item">
              <span className="feat-icon">✍️</span>
              <h3>Clean writing editor</h3>
              <p>A distraction-free editor built for long-form writing. Rich text, embeds, images — everything you need, nothing you don&apos;t.</p>
            </div>
            <div className="feat-item">
              <span className="feat-icon">💳</span>
              <h3>Local payment collection</h3>
              <p>Accept subscriptions via Paystack, Flutterwave, or direct bank transfer. Readers pay in Naira or Cedis — no foreign card required.</p>
            </div>
            <div className="feat-item">
              <span className="feat-icon">📨</span>
              <h3>Built-in email delivery</h3>
              <p>Write your issue, hit send. Stackr handles email delivery, bounce management, and open tracking. No MailChimp account needed.</p>
            </div>
            <div className="feat-item">
              <span className="feat-icon">👥</span>
              <h3>Subscriber management</h3>
              <p>See your full subscriber list, filter by free vs. paid, track churn, and manage access — all from one clean dashboard.</p>
            </div>
            <div className="feat-item">
              <span className="feat-icon">📊</span>
              <h3>Revenue analytics</h3>
              <p>Track your MRR, open rates, subscriber growth, and payout history. Know exactly what&apos;s working and where you&apos;re losing readers.</p>
            </div>
            <div className="feat-item">
              <span className="feat-icon">🔗</span>
              <h3>Referral program</h3>
              <p>Let your readers grow your list for you. Built-in referral tracking with automatic reward delivery for writers who go viral.</p>
            </div>
          </div>
        </div>
      </div>

      {/* CREATOR SPOTLIGHTS */}
      <div className="creators-sec" id="creators">
        <div className="creators-inner">
          <div className="sec-head">
            <div className="slbl reveal">Creator spotlights</div>
            <h2 className="reveal">Writers earning on <em>their own terms.</em></h2>
            <p className="reveal">
              Real newsletters, real payouts, real African readers. These are writers who stopped waiting for Stripe to fix
              their payouts.
            </p>
          </div>
          <div className="creators-grid">
            <div className="creator-card reveal">
              <div className="cc-header">
                <div className="cc-avatar cc-av-1">FA</div>
                <div>
                  <div className="cc-name">Funmi Adeyemi</div>
                  <div className="cc-nl">The Lagos Letter · Business &amp; Finance</div>
                </div>
              </div>
              <div className="cc-stats">
                <div className="cc-stat"><div className="cc-stat-num">2,340</div><div className="cc-stat-lbl">subscribers</div></div>
                <div className="cc-stat"><div className="cc-stat-num">₦186k</div><div className="cc-stat-lbl">per month</div></div>
                <div className="cc-stat"><div className="cc-stat-num">₦2,500</div><div className="cc-stat-lbl">sub price</div></div>
              </div>
              <div className="cc-quote">
                Stackr was the first tool that let me collect from my Lagos readers without them needing a foreign card. My
                revenue tripled in 60 days and I finally understand exactly where every naira comes from.
              </div>
              <div className="cc-niche">Lagos, Nigeria · Since January 2024</div>
            </div>
            <div className="creator-card reveal">
              <div className="cc-header">
                <div className="cc-avatar cc-av-2">KO</div>
                <div>
                  <div className="cc-name">Kofi Osei-Bonsu</div>
                  <div className="cc-nl">The Accra Dispatch · Tech &amp; Culture</div>
                </div>
              </div>
              <div className="cc-stats">
                <div className="cc-stat"><div className="cc-stat-num">1,820</div><div className="cc-stat-lbl">subscribers</div></div>
                <div className="cc-stat"><div className="cc-stat-num">GHS 8,400</div><div className="cc-stat-lbl">per month</div></div>
                <div className="cc-stat"><div className="cc-stat-num">GHS 25</div><div className="cc-stat-lbl">sub price</div></div>
              </div>
              <div className="cc-quote">
                I spent six months trying to make Substack work in Ghana. Stackr took six minutes to set up and my first
                payout hit my GTBank account the next morning. That was eight months ago. I haven&apos;t looked back.
              </div>
              <div className="cc-niche">Accra, Ghana · Since March 2024</div>
            </div>
          </div>
        </div>
      </div>

      {/* PRICING */}
      <div className="pricing-sec" id="pricing">
        <div className="pricing-inner">
          <div className="slbl reveal">Pricing</div>
          <h2 className="sec-head reveal" style={{ fontSize: 'clamp(2rem,4vw,3.5rem)', fontWeight: 400, letterSpacing: '-1.5px', lineHeight: 1.1, color: 'var(--ink)', marginBottom: '.75rem' }}>
            Simple pricing. <em>We only win when you do.</em>
          </h2>
          <p style={{ color: 'var(--muted)', fontSize: '1.05rem', maxWidth: '48ch', margin: '0 auto', lineHeight: 1.7 }} className="reveal">
            No monthly fees until you&apos;re earning. We take a small cut of your subscription revenue — that&apos;s it. No hidden charges.
          </p>
          <div className="pricing-cards">
            <div className="pcard reveal">
              <div className="ptag">Free</div>
              <div className="pbig">₦0 <span>/ month</span></div>
              <div className="pfee">We take 8% of subscription revenue</div>
              <div className="pdesc">Start writing, build your audience, and collect your first subscribers — completely free. Pay only when you earn.</div>
              <ul className="plist">
                <li>Unlimited free + paid issues</li>
                <li>Up to 500 subscribers</li>
                <li>Built-in email delivery</li>
                <li>Local payment collection</li>
                <li>Basic analytics</li>
                <li>Same-day payouts</li>
              </ul>
              <Link href="#" className="pcard-btn pb-outline">Start writing free →</Link>
            </div>
            <div className="pcard feat reveal">
              <div className="ptag">Pro</div>
              <div className="pbig">$12 <span>/ month</span></div>
              <div className="pfee">We take 5% of subscription revenue</div>
              <div className="pdesc">For writers serious about turning their newsletter into a sustainable income. Lower fees, unlimited growth.</div>
              <ul className="plist">
                <li>Everything in Free</li>
                <li>Unlimited subscribers</li>
                <li>Referral &amp; affiliate program</li>
                <li>Advanced analytics + exports</li>
                <li>Custom domain support</li>
                <li>Priority support (4h response)</li>
              </ul>
              <Link href="#" className="pcard-btn pb-solid">Get Pro →</Link>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="cta-sec" id="cta">
        <div className="cta-blob"></div>
        <div className="cta-inner">
          <div className="cta-eyebrow"><span className="eyebrow-line"></span>Start today<span className="eyebrow-line"></span></div>
          <h2 className="reveal">Your readers are ready to pay you.<br /><em>Are you ready to let them?</em></h2>
          <p className="cta-sub reveal">Join 2,400 African writers already earning on Stackr. Set up in 5 minutes. First payout same day you earn it.</p>
          <Link href="#" className="btn-ink reveal" style={{ fontSize: '1.1rem', padding: '1rem 2.5rem' }}>
            Start your newsletter — it&apos;s free →
          </Link>
          <div className="cta-note reveal">No credit card required · Free plan forever · Pro from $12/month</div>
        </div>
      </div>

      <Footer variant="full" />
    </>
  )
}
