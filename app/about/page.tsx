'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

export default function About() {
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

      document.querySelectorAll<HTMLElement>('.nb-num[data-target]').forEach((el) => {
        const target = parseFloat(el.dataset.target || '0')
        const suffix = el.dataset.suffix || ''
        const prefix = el.dataset.prefix || ''
        const obj = { val: 0 }
        gsap.to(obj, {
          val: target,
          duration: 1.8,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent = prefix + (target > 100 ? Math.round(obj.val) : obj.val.toFixed(0)) + suffix
          },
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        })
      })

      gsap
        .timeline({ delay: 0.3 })
        .from('#aey', { opacity: 0, x: -16, duration: 0.5, ease: 'power2.out' })
        .from('#ah1', { opacity: 0, y: 32, duration: 0.85, ease: 'power3.out' }, '-=.2')
        .from('#aright', { opacity: 0, y: 24, duration: 0.7, ease: 'power2.out' }, '-=.5')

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
      <Nav ctaHref="#hiring" ctaLabel="We&apos;re hiring" />

      <section className="about-hero">
        <div className="ah-blob"></div>
        <div className="ah-inner">
          <div className="ah-left">
            <div className="ah-eyebrow" id="aey">
              <span className="eline"></span>Our mission
            </div>
            <h1 id="ah1">
              We write for Africa.<br />We built for <em>African writers.</em>
            </h1>
          </div>
          <div className="ah-right" id="aright">
            <div className="ah-mission">
              &quot;Every person who makes quality things deserves to be paid for them. We built Stackr because the tools
              that exist weren&apos;t built for writers on this continent.&quot;
            </div>
            <div className="ah-sub">
              Stackr was founded in Lagos in 2022 by two journalists-turned-engineers who were tired of watching talented
              African writers give away their best work for free — not by choice, but because the payment infrastructure
              didn&apos;t exist to support them.
            </div>
            <div className="ah-founded">
              <div className="ah-year">2022</div>
              <div className="ah-founder-info">
                <strong>Founded in Lagos, Nigeria</strong>
                Chinwe Obi &amp; Emeka Adeyemi<br />Former journalists · Currently building Stackr
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="numbers-bar">
        <div className="nb-inner">
          <div className="nb-stat"><div className="nb-num" data-target="2400" data-suffix="+">0</div><div className="nb-lbl">Active newsletters</div></div>
          <div className="nb-stat"><div className="nb-num" data-prefix="₦" data-target="48" data-suffix="M+">₦0</div><div className="nb-lbl">Paid out to creators</div></div>
          <div className="nb-stat"><div className="nb-num" data-target="94" data-suffix="k+">0</div><div className="nb-lbl">Paying subscribers</div></div>
          <div className="nb-stat"><div className="nb-num" data-target="6" data-suffix="">0</div><div className="nb-lbl">African countries</div></div>
        </div>
      </div>

      {/* STORY */}
      <div className="story-section">
        <div className="story-inner">
          <div className="story-sticky reveal">
            <div className="slbl">Our story</div>
            <h2 className="story-h">Why we built this.</h2>
          </div>
          <div className="story-body">
            <p className="lead reveal">
              Chinwe spent four years writing one of Lagos&apos;s most-read tech newsletters. At its peak she had 12,000
              readers. Her total earnings from writing: zero. Not because people didn&apos;t want to pay her — because
              there was no way for them to.
            </p>
            <p className="reveal">
              Stripe didn&apos;t support her Nigerian bank account. Substack&apos;s payout system required a US address.
              Patreon&apos;s checkout failed for 80% of her African readers who didn&apos;t have international cards. She
              watched other writers in the US build $10,000/month businesses doing exactly what she was doing. The only
              difference was geography.
            </p>
            <div className="story-pull reveal">
              <p>&quot;The problem wasn&apos;t the writing. The problem was that every tool between a Nigerian writer and her reader&apos;s wallet was broken.&quot;</p>
            </div>
            <p className="reveal">
              She partnered with Emeka — who had spent three years building payment infrastructure at a Lagos fintech —
              and they spent eight months solving the actual problem: how do you collect money from a reader in Lagos or
              Accra, and put it in a writer&apos;s Nigerian bank account, same day, with no Stripe account required?
            </p>
            <p className="reveal">
              Stackr launched in November 2022 with a simple premise: if you write something worth paying for, your readers
              should be able to pay for it — regardless of where they are or what bank account they have. Within six months,
              800 newsletters had signed up. Two years later, we&apos;ve paid out over ₦48 million to African writers
              across six countries.
            </p>
            <p className="reveal">The creator economy has reached Africa. The infrastructure finally has too.</p>
          </div>
        </div>
      </div>

      {/* TEAM */}
      <div className="team-section">
        <div className="team-inner">
          <div className="slbl reveal">The team</div>
          <h2 className="section-h reveal">Writers and engineers. <em>Both sides of the problem.</em></h2>
          <p className="sp reveal">Our founding team has lived this problem on both sides — as creators who couldn&apos;t get paid, and as engineers who built the payment rails to fix it.</p>
          <div className="team-grid">
            <div className="team-card reveal">
              <div className="team-avatar">✍️</div>
              <div className="team-info">
                <div className="team-name">Chinwe Obi</div>
                <span className="team-role">CEO &amp; Co-founder</span>
                <p className="team-bio">Former tech journalist and newsletter writer. Founded TechLagos, one of Nigeria&apos;s most-read tech newsletters, before building Stackr to solve her own problem.</p>
                <span className="team-prev">Previously: TechLagos · Guardian Nigeria · Techpoint Africa</span>
              </div>
            </div>
            <div className="team-card reveal">
              <div className="team-avatar">⚙️</div>
              <div className="team-info">
                <div className="team-name">Emeka Adeyemi</div>
                <span className="team-role">CTO &amp; Co-founder</span>
                <p className="team-bio">3 years building payment infrastructure at a Lagos fintech. Architected Stackr&apos;s payment rails and the local collection system that makes Naira, Cedis, and Shilling subscriptions possible.</p>
                <span className="team-prev">Previously: Paystack Engineering · Flutterwave</span>
              </div>
            </div>
            <div className="team-card reveal">
              <div className="team-avatar">🎨</div>
              <div className="team-info">
                <div className="team-name">Adaeze Okafor</div>
                <span className="team-role">Head of Product</span>
                <p className="team-bio">Product designer who spent 4 years building consumer fintech products. Leads Stackr&apos;s product and design — obsessed with making the creator experience feel effortless.</p>
                <span className="team-prev">Previously: PiggyVest Product · Carbon</span>
              </div>
            </div>
            <div className="team-card reveal">
              <div className="team-avatar">📣</div>
              <div className="team-info">
                <div className="team-name">Kwesi Mensah</div>
                <span className="team-role">Head of Growth</span>
                <p className="team-bio">Built creator communities across West Africa before joining Stackr. Leads writer acquisition and the Stackr creator community across Nigeria, Ghana, and Côte d&apos;Ivoire.</p>
                <span className="team-prev">Previously: Selar Growth · YC Africa Community</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* VALUES */}
      <div className="values-section">
        <div className="values-inner">
          <div className="slbl reveal">What we believe</div>
          <h2 className="section-h reveal">Three things we <em>won&apos;t compromise on.</em></h2>
          <div className="values-grid">
            <div className="value-card reveal">
              <div className="value-num">01</div>
              <h3>Creators own their audience</h3>
              <p>Your subscriber list is yours. You can export it anytime, take it anywhere. We don&apos;t hold your audience hostage behind our platform — that&apos;s not how trust works.</p>
            </div>
            <div className="value-card reveal">
              <div className="value-num">02</div>
              <h3>Local-first payment design</h3>
              <p>We build payment flows for how African readers actually pay — Paystack, mobile money, bank transfer, USSD. Not for how Silicon Valley assumes they pay.</p>
            </div>
            <div className="value-card reveal">
              <div className="value-num">03</div>
              <h3>We win when you win</h3>
              <p>We only make money when you earn. Revenue share, not monthly subscriptions. Our incentives are perfectly aligned with yours — your growth is literally our growth.</p>
            </div>
            <div className="value-card reveal">
              <div className="value-num">04</div>
              <h3>African writing deserves infrastructure</h3>
              <p>The newsletter economy has matured everywhere except where it matters most. We&apos;re not filling a gap — we&apos;re building the foundation for an entire industry that hasn&apos;t existed yet.</p>
            </div>
          </div>
        </div>
      </div>

      {/* PRESS */}
      <div className="press-section">
        <div className="press-inner">
          <div className="press-label">As seen in</div>
          <div className="press-logos">
            <div className="press-logo">TechCabal</div>
            <div className="press-logo">Quartz Africa</div>
            <div className="press-logo">TechCrunch</div>
            <div className="press-logo">The Continent</div>
            <div className="press-logo">Rest of World</div>
          </div>
          <div className="press-quote reveal">
            &quot;Stackr is building what Substack never could in Africa — a platform that actually pays its creators, in the currencies they live in.&quot;
          </div>
          <div className="press-source reveal">— TechCabal, April 2024</div>
        </div>
      </div>

      {/* INVESTORS */}
      <div className="investors-section">
        <div className="investors-inner">
          <div className="inv-label">Backed by</div>
          <div className="inv-grid reveal">
            <div className="inv-badge">Partech Africa</div>
            <div className="inv-badge">4DX Ventures</div>
            <div className="inv-badge">Novastar Ventures</div>
            <div className="inv-badge">Techstars Africa</div>
            <div className="inv-badge">African Media Fund</div>
          </div>
        </div>
      </div>

      {/* HIRING */}
      <div className="hiring-section" id="hiring">
        <div className="hiring-inner">
          <div className="h-eyebrow"><span className="eline"></span>We&apos;re hiring<span className="eline"></span></div>
          <h2 className="reveal">Come help build <em>the creator economy for Africa.</em></h2>
          <p className="reveal">We&apos;re a team of 22 across Lagos and Accra. We&apos;re looking for people who care about what we&apos;re building — not just the opportunity.</p>
          <Link href="#" className="btn-amber reveal">View open roles →</Link>
          <div className="roles reveal">
            <span className="role-tag">Senior Backend Engineer</span>
            <span className="role-tag">Product Designer</span>
            <span className="role-tag">Writer Success Manager</span>
            <span className="role-tag">Growth (Francophone Africa)</span>
            <span className="role-tag">Community Lead</span>
          </div>
        </div>
      </div>

      <Footer variant="simple" />
    </>
  )
}
