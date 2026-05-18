'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

export default function Product() {
  useEffect(() => {
    const init = async () => {
      const { gsap } = await import('gsap')
      const { ScrollTrigger } = await import('gsap/ScrollTrigger')
      gsap.registerPlugin(ScrollTrigger)

      // Hero entrance
      gsap
        .timeline({ delay: 0.3 })
        .from('#pey', { opacity: 0, x: -16, duration: 0.5, ease: 'power2.out' })
        .from('#ph1', { opacity: 0, y: 32, duration: 0.85, ease: 'power3.out' }, '-=.2')
        .from('#psub', { opacity: 0, y: 20, duration: 0.6, ease: 'power2.out' }, '-=.4')
        .from('#dashpeek', { opacity: 0, y: 40, duration: 1, ease: 'power3.out' }, '-=.3')

      // Animate dashboard bars on load
      setTimeout(() => {
        document.querySelectorAll<HTMLElement>('.cbar').forEach((bar) => {
          const h = bar.dataset.h
          gsap.to(bar, { height: h + '%', duration: 1.2, ease: 'power2.out', delay: Math.random() * 0.3 })
        })
      }, 600)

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

      // Animate line chart stroke on scroll
      ScrollTrigger.create({
        trigger: '.line-chart',
        start: 'top 80%',
        once: true,
        onEnter: () => {
          const line = document.getElementById('lcline') as SVGPolylineElement | null
          if (line) {
            const len = line.getTotalLength()
            gsap.fromTo(
              line,
              { strokeDasharray: len, strokeDashoffset: len },
              { strokeDashoffset: 0, duration: 1.8, ease: 'power2.out' }
            )
          }
        },
      })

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

      {/* HERO + DASHBOARD PEEK */}
      <section className="page-hero-product">
        <div className="ph-blob-product"></div>
        <div className="ph-inner-product">
          <div className="ph-eyebrow-product" id="pey"><span className="eline"></span>The product</div>
          <h1 id="ph1">The writing tool <em>African creators deserve.</em></h1>
          <p id="psub">From draft to paid subscriber in minutes. Built entirely around how African newsletter writers actually work — and how their readers actually pay.</p>
          <div className="dashboard-peek" id="dashpeek">
            <div className="app-window">
              <div className="app-chrome">
                <span className="cdot cdr"></span><span className="cdot cdy"></span><span className="cdot cdg"></span>
                <span className="chrome-title">Stackr — The Lagos Letter</span>
              </div>
              <div className="dash-shell">
                <div className="dash-sidebar">
                  <div className="dsb-logo">Stackr<span>.</span></div>
                  <div className="dsb-nl">
                    <div className="dsb-nl-name">The Lagos Letter</div>
                    <div className="dsb-nl-stat">2,340 subscribers</div>
                  </div>
                  <div className="dsb-nav">
                    <div className="dsb-item active"><span className="dsb-item-icon">▪</span>Dashboard</div>
                    <div className="dsb-item"><span className="dsb-item-icon">▪</span>Issues</div>
                    <div className="dsb-item"><span className="dsb-item-icon">▪</span>Subscribers</div>
                    <div className="dsb-item"><span className="dsb-item-icon">▪</span>Analytics</div>
                    <div className="dsb-item"><span className="dsb-item-icon">▪</span>Payouts</div>
                    <div className="dsb-item"><span className="dsb-item-icon">▪</span>Settings</div>
                  </div>
                </div>
                <div className="dash-main">
                  <div className="dm-greeting"><strong>Good morning, Funmi 👋</strong>Here&apos;s how The Lagos Letter is doing.</div>
                  <div className="dm-stats">
                    <div className="dm-stat"><div className="dm-stat-val">₦186k</div><div className="dm-stat-lbl">Monthly Revenue</div><div className="dm-stat-change">↑ 12% vs last month</div></div>
                    <div className="dm-stat"><div className="dm-stat-val">2,340</div><div className="dm-stat-lbl">Subscribers</div><div className="dm-stat-change">↑ 84 this month</div></div>
                    <div className="dm-stat"><div className="dm-stat-val">64%</div><div className="dm-stat-lbl">Open Rate</div><div className="dm-stat-change">↑ 3pts vs avg</div></div>
                  </div>
                  <div className="dm-chart-head"><span className="dm-chart-title">Revenue · Last 6 months</span><span className="dm-chart-period">NGN</span></div>
                  <div className="chart-bars" id="dashbars">
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}><div className="cbar" data-h="38" style={{ width: '100%' }}></div><div className="cbar-label">Mar</div></div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}><div className="cbar" data-h="52" style={{ width: '100%' }}></div><div className="cbar-label">Apr</div></div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}><div className="cbar" data-h="61" style={{ width: '100%' }}></div><div className="cbar-label">May</div></div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}><div className="cbar" data-h="74" style={{ width: '100%' }}></div><div className="cbar-label">Jun</div></div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}><div className="cbar" data-h="88" style={{ width: '100%' }}></div><div className="cbar-label">Jul</div></div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}><div className="cbar amber" data-h="100" style={{ width: '100%' }}></div><div className="cbar-label">Aug</div></div>
                  </div>
                  <div className="dm-issues-head">Recent issues</div>
                  <div className="dm-issue-row"><span className="dm-issue-dot"></span><span className="dm-issue-title">Nigeria&apos;s startup winter: who survives and why</span><span className="dm-issue-stat">68% open</span></div>
                  <div className="dm-issue-row"><span className="dm-issue-dot"></span><span className="dm-issue-title">The AI bet African founders are making wrong</span><span className="dm-issue-stat">61% open</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURE 1: EDITOR */}
      <div className="feat-sec bc" id="editor">
        <div className="feat-inner-product" style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div className="feat-txt reveal">
            <div className="slbl">The editor</div>
            <h2>Write your best work. <em>Distraction free.</em></h2>
            <p>A clean, focused writing environment built for long-form newsletter writing. Rich text formatting, image embeds, and a scheduling panel — everything you need in one place.</p>
            <ul className="flist">
              <li>Rich text editor with all standard formatting</li>
              <li>Free vs. paid content split — set the paywall exactly where you want it</li>
              <li>Schedule issues to send at the right time for your audience</li>
              <li>Preview exactly what your readers will see before sending</li>
            </ul>
          </div>
          <div className="feat-vis reveal">
            <div className="editor-window">
              <div className="app-chrome"><span className="cdot cdr"></span><span className="cdot cdy"></span><span className="cdot cdg"></span><span className="chrome-title">New issue · The Lagos Letter</span></div>
              <div className="editor-topbar">
                <div className="editor-back">← Issues</div>
                <div className="editor-actions">
                  <div className="editor-btn-sm">Save draft</div>
                  <div className="editor-btn-sm editor-btn-pub">Publish →</div>
                </div>
              </div>
              <div className="editor-toolbar">
                <div className="etool">B</div><div className="etool"><em>I</em></div><div className="etool">U</div>
                <div className="etool-div"></div>
                <div className="etool">H1</div><div className="etool">H2</div>
                <div className="etool-div"></div>
                <div className="etool">&quot;</div><div className="etool">→</div><div className="etool">⎘</div>
                <div className="editor-badge">Issue #48 · Paid</div>
              </div>
              <div className="editor-body">
                <div className="editor-title">The Africa VC reset: what founders need to know before Q4<span className="editor-cursor"></span></div>
                <div className="editor-text">The numbers are in. African venture funding dropped 34% in the first half of this year. For founders currently in market, this is the context you&apos;re operating in — whether you acknowledge it or not.<br /><br />But here&apos;s what the headline misses: the correction isn&apos;t uniform. Three categories of startups are still closing rounds, and understanding why tells you everything about what investors actually want right now...</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FEATURE 2: SUBSCRIBERS */}
      <div className="feat-sec bw">
        <div className="feat-inner-product flip" style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div className="feat-txt reveal">
            <div className="slbl">Subscriber management</div>
            <h2>Know your audience <em>like never before.</em></h2>
            <p>A full subscriber dashboard — filter by free vs. paid, see join dates, track engagement, and manage access. No spreadsheets, no MailChimp exports.</p>
            <ul className="flist">
              <li>Full subscriber list with search and filtering</li>
              <li>Free vs. paid breakdown at a glance</li>
              <li>Individual subscriber engagement history</li>
              <li>One-click refunds and cancellation management</li>
            </ul>
          </div>
          <div className="feat-vis reveal">
            <div className="subs-window">
              <div className="app-chrome"><span className="cdot cdr"></span><span className="cdot cdy"></span><span className="cdot cdg"></span><span className="chrome-title">Subscribers · The Lagos Letter</span></div>
              <div className="subs-header">
                <div className="subs-title">Subscribers</div>
                <div className="subs-search" style={{ display: 'flex', alignItems: 'center', color: 'rgba(255,255,255,.15)', fontSize: '.65rem' }}>🔍 Search...</div>
                <div className="subs-filter">All plans ▾</div>
              </div>
              <div className="subs-totals">
                <div className="subs-total-item"><strong>2,340</strong> total</div>
                <div className="subs-total-item"><strong style={{ color: 'var(--app-amber)' }}>1,245</strong> paid</div>
                <div className="subs-total-item"><strong>1,095</strong> free</div>
              </div>
              <div className="subs-table-head">
                <div className="sth">Name</div><div className="sth">Email</div><div className="sth">Plan</div><div className="sth">Joined</div><div className="sth">Status</div>
              </div>
              <div className="subs-row"><div className="sr-name">Taiwo Adeyemi</div><div className="sr-email">taiwo@gmail...</div><div><span className="sr-plan sp-paid">Paid</span></div><div className="sr-joined">Mar 24</div><div><span className="sr-status">Active</span></div></div>
              <div className="subs-row"><div className="sr-name">Amara Kone</div><div className="sr-email">amara@yahoo...</div><div><span className="sr-plan sp-free">Free</span></div><div className="sr-joined">Apr 24</div><div><span className="sr-status">Active</span></div></div>
              <div className="subs-row"><div className="sr-name">Chidi Nwosu</div><div className="sr-email">chidi@work...</div><div><span className="sr-plan sp-paid">Paid</span></div><div className="sr-joined">Jan 24</div><div><span className="sr-status">Active</span></div></div>
              <div className="subs-row"><div className="sr-name">Ngozi Okafor</div><div className="sr-email">ngozi@gmail...</div><div><span className="sr-plan sp-paid">Paid</span></div><div className="sr-joined">Feb 24</div><div><span className="sr-status">Active</span></div></div>
              <div className="subs-row"><div className="sr-name">Kwame Darko</div><div className="sr-email">kwame@work...</div><div><span className="sr-plan sp-free">Free</span></div><div className="sr-joined">May 24</div><div><span className="sr-status">Active</span></div></div>
            </div>
          </div>
        </div>
      </div>

      {/* FEATURE 3: ANALYTICS */}
      <div className="feat-sec bc">
        <div className="feat-inner-product" style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div className="feat-txt reveal">
            <div className="slbl">Analytics</div>
            <h2>Understand what&apos;s <em>actually working.</em></h2>
            <p>Revenue trends, subscriber growth, open rates, top-performing issues. All the data you need to make better decisions about what to write next — and what to charge for it.</p>
            <ul className="flist">
              <li>MRR tracking with month-over-month comparison</li>
              <li>Per-issue open rate and click-through tracking</li>
              <li>Subscriber growth with free-to-paid conversion rate</li>
              <li>Payout history exportable for tax purposes</li>
            </ul>
          </div>
          <div className="feat-vis reveal">
            <div className="analytics-window">
              <div className="app-chrome"><span className="cdot cdr"></span><span className="cdot cdy"></span><span className="cdot cdg"></span><span className="chrome-title">Analytics · Last 30 days</span></div>
              <div className="analytics-header"><span className="analytics-title">Analytics</span><span className="analytics-period">Last 30 days ▾</span></div>
              <div className="analytics-stats">
                <div className="an-stat"><div className="an-val">₦186k</div><div className="an-lbl">MRR</div><div className="an-delta delta-up">↑ 12%</div></div>
                <div className="an-stat"><div className="an-val">2,340</div><div className="an-lbl">Subscribers</div><div className="an-delta delta-up">↑ 84</div></div>
                <div className="an-stat"><div className="an-val">64%</div><div className="an-lbl">Open rate</div><div className="an-delta delta-up">↑ 3pts</div></div>
                <div className="an-stat"><div className="an-val">4.2%</div><div className="an-lbl">Free→Paid</div><div className="an-delta delta-up">↑ 0.8pts</div></div>
              </div>
              <div className="analytics-body">
                <div className="an-chart-title">Subscriber growth</div>
                <div className="line-chart">
                  <svg className="lc-svg" viewBox="0 0 400 80" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="lg" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#E8952A" stopOpacity={0.15} />
                        <stop offset="100%" stopColor="#E8952A" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <polygon points="0,72 50,65 100,55 150,45 200,38 250,28 300,18 350,10 400,4 400,80 0,80" fill="url(#lg)" />
                    <polyline id="lcline" points="0,72 50,65 100,55 150,45 200,38 250,28 300,18 350,10 400,4" fill="none" stroke="#E8952A" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </div>
                <div className="an-issues-title">Top issues this month</div>
                <div className="an-issue-row"><div className="an-issue-rank">1</div><div className="an-issue-title">Nigeria&apos;s startup winter: who survives</div><div className="an-issue-bar"><div className="an-issue-fill" style={{ width: '68%' }}></div></div><div className="an-issue-rate">68%</div></div>
                <div className="an-issue-row"><div className="an-issue-rank">2</div><div className="an-issue-title">The AI bet African founders get wrong</div><div className="an-issue-bar"><div className="an-issue-fill" style={{ width: '61%' }}></div></div><div className="an-issue-rate">61%</div></div>
                <div className="an-issue-row"><div className="an-issue-rank">3</div><div className="an-issue-title">Why your Lagos audience wants long reads</div><div className="an-issue-bar"><div className="an-issue-fill" style={{ width: '58%' }}></div></div><div className="an-issue-rate">58%</div></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FEATURE 4: READER PAGE */}
      <div className="feat-sec bw">
        <div className="feat-inner-product flip" style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div className="feat-txt reveal">
            <div className="slbl">Your reader page</div>
            <h2>A home your readers <em>will love visiting.</em></h2>
            <p>Every Stackr newsletter gets a beautifully designed public page — your writing, your brand, your subscription button. No generic Linktree links. A real destination for your audience.</p>
            <ul className="flist">
              <li>Custom domain support on Pro — your-newsletter.com</li>
              <li>Archive of all past issues, searchable</li>
              <li>Your brand colors and logo — not Stackr&apos;s</li>
              <li>Optimised for conversion — free readers prompted to upgrade</li>
            </ul>
          </div>
          <div className="feat-vis reveal">
            <div className="reader-wrap">
              <div className="app-chrome"><span className="cdot cdr"></span><span className="cdot cdy"></span><span className="cdot cdg"></span><span className="chrome-title">thelagoisletter.stackr.co</span></div>
              <div className="reader-nav"><div className="reader-brand">The Lagos Letter</div><div className="reader-sub-btn">Subscribe ₦2,500/mo</div></div>
              <div className="reader-hero-block">
                <div className="reader-issue-label">Issue #47 · Paid</div>
                <div className="reader-headline">Nigeria&apos;s startup winter: who survives and why the survivors matter</div>
                <div className="reader-meta">Funmi Adeyemi · August 12, 2025 · 8 min read</div>
              </div>
              <div className="reader-body">
                <div className="reader-para">The correction was inevitable. Between 2020 and 2023, Nigerian startups raised over $3 billion. This year, that number has collapsed. But in the rubble, something interesting is happening...</div>
                <div className="reader-gate">
                  <div className="reader-gate-title">This is a paid subscriber post</div>
                  <div className="reader-gate-sub">Subscribe to The Lagos Letter for the full piece and every future issue</div>
                  <div className="reader-gate-btn">Subscribe for ₦2,500/month →</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="cta-product">
        <div className="cta-blob" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: '600px', height: '350px', background: 'radial-gradient(ellipse,rgba(232,149,42,.07) 0%,transparent 70%)', pointerEvents: 'none' }}></div>
        <div className="cta-product-inner">
          <h2 className="reveal">Ready to build <em>something real?</em></h2>
          <p className="reveal">Join 2,400 African writers already earning on Stackr. Set up in 5 minutes. First payout same day.</p>
          <Link href="/#cta" className="btn-ink reveal" style={{ fontSize: '1.1rem', padding: '1rem 2.5rem' }}>Start your newsletter — free →</Link>
          <div className="cta-note reveal">No credit card required · Free plan forever</div>
        </div>
      </div>

      <Footer variant="simple" />
    </>
  )
}
