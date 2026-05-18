'use client'
import { useEffect } from 'react'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

export default function StoriesPage() {
  useEffect(() => {
    const init = async () => {
      const { gsap } = await import('gsap')
      const { ScrollTrigger } = await import('gsap/ScrollTrigger')
      gsap.registerPlugin(ScrollTrigger)

      gsap.utils.toArray<HTMLElement>('.reveal').forEach((el, i) => {
        gsap.fromTo(el, { opacity: 0, y: 24 }, {
          opacity: 1, y: 0, duration: 0.65, ease: 'power2.out',
          delay: (i % 3) * 0.08,
          scrollTrigger: { trigger: el, start: 'top 87%', toggleActions: 'play none none none' }
        })
      })

      gsap.timeline({ delay: 0.3 })
        .from('.ph-eyebrow', { opacity: 0, x: -16, duration: 0.5, ease: 'power2.out' })
        .from('.page-hero h1', { opacity: 0, y: 32, duration: 0.85, ease: 'power3.out' }, '-=.2')
        .from('.page-hero p', { opacity: 0, y: 20, duration: 0.55, ease: 'power2.out' }, '-=.35')

      ScrollTrigger.create({
        start: 80,
        onEnter: () => { const nav = document.querySelector('nav'); if (nav) (nav as HTMLElement).style.boxShadow = '0 2px 20px rgba(15,14,12,0.08)' },
        onLeaveBack: () => { const nav = document.querySelector('nav'); if (nav) (nav as HTMLElement).style.boxShadow = 'none' }
      })
    }
    init()
  }, [])

  return (
    <>
      <Nav />

      <section className="page-hero">
        <div className="ph-blob"></div>
        <div className="ph-inner">
          <div className="ph-eyebrow"><span className="eline"></span>Creator stories</div>
          <h1>African writers earning on their <em>own terms.</em></h1>
          <p>Real newsletters. Real payouts. Real readers paying in Naira, Cedis, and Shillings. These are writers who stopped waiting for the tools to catch up to them.</p>
        </div>
      </section>

      <div className="impact-bar" style={{ background: 'var(--ink)' }}>
        <div className="impact-inner">
          <div className="impact-stat"><div className="impact-num">2,400+</div><div className="impact-lbl">Active writers on Stackr</div></div>
          <div className="impact-stat"><div className="impact-num">₦48M+</div><div className="impact-lbl">Paid out to creators</div></div>
          <div className="impact-stat"><div className="impact-num">94k+</div><div className="impact-lbl">Paying subscribers</div></div>
          <div className="impact-stat"><div className="impact-num">6</div><div className="impact-lbl">African countries represented</div></div>
        </div>
      </div>

      <div className="featured-wrap">
        <div className="featured-inner">
          <div className="slbl reveal">Featured creator</div>
          <div className="featured-grid">
            <div className="featured-text reveal">
              <div className="feat-avatar-lg" style={{ background: '#8B5E3C' }}>FA</div>
              <h2>Funmi Adeyemi — <em>The Lagos Letter</em></h2>
              <div className="featured-nl">Business &amp; Finance · Lagos, Nigeria · On Stackr since January 2024</div>
              <div className="featured-stats">
                <div className="feat-stat"><div className="feat-stat-num">2,340</div><div className="feat-stat-lbl">subscribers</div></div>
                <div className="feat-stat"><div className="feat-stat-num">₦186k</div><div className="feat-stat-lbl">per month</div></div>
                <div className="feat-stat"><div className="feat-stat-num">64%</div><div className="feat-stat-lbl">open rate</div></div>
              </div>
              <div className="featured-quote">Stackr was the first tool that let me collect from my Lagos readers without them needing a foreign card. My revenue tripled in 60 days.</div>
              <div className="featured-story">Funmi started The Lagos Letter in 2023 as a side project while working in banking. She spent six months on Substack, building a list of 800 readers — and earned exactly nothing, because Stripe kept rejecting her Nigerian account.<br /><br />After switching to Stackr, she launched a paid tier at ₦2,500/month. Within 60 days she had 400 paid subscribers. Today she writes The Lagos Letter full time, covering Nigerian business and startup culture for an audience that&apos;s grown to over 2,300 readers — most of them paying monthly.</div>
            </div>
            <div className="reveal">
              <div className="featured-newsletter-mock">
                <div className="fnm-header"><div className="fnm-name">The Lagos Letter</div><div className="fnm-subs">2,340 readers</div></div>
                <div className="fnm-issue">
                  <div className="fnm-label">Issue #47 · Paid</div>
                  <div className="fnm-title">Nigeria&apos;s startup winter: who survives and why the survivors matter</div>
                  <div className="fnm-preview">The correction was inevitable. Between 2020 and 2023, Nigerian startups raised over $3 billion. This year, that number collapsed. But in the rubble, something interesting is happening to the companies that are still standing...</div>
                  <div className="fnm-cta">Subscribe ₦2,500/month</div>
                </div>
                <div className="fnm-footer"><span>Funmi Adeyemi · Lagos</span><span>47 issues published</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="creators-section">
        <div className="creators-inner">
          <div className="slbl reveal">More writers</div>
          <h2 className="sh2 reveal">Every niche. <em>Every corner of Africa.</em></h2>
          <p className="sp reveal">From Lagos to Nairobi, Accra to Abidjan — African writers in every niche are building sustainable income on Stackr.</p>
          <div className="creator-grid">

            <div className="creator-card reveal">
              <div className="cc-top">
                <div className="cc-header">
                  <div className="cc-av" style={{ background: '#2D6A4F' }}>KO</div>
                  <div><div className="cc-name">Kofi Osei-Bonsu</div><div className="cc-nl">The Accra Dispatch</div><div className="cc-niche">Tech &amp; Culture</div></div>
                </div>
                <div className="cc-stats">
                  <div className="ccs"><div className="ccs-num">1,820</div><div className="ccs-lbl">subscribers</div></div>
                  <div className="ccs"><div className="ccs-num">GHS 8.4k</div><div className="ccs-lbl">per month</div></div>
                  <div className="ccs"><div className="ccs-num">GHS 25</div><div className="ccs-lbl">sub price</div></div>
                </div>
              </div>
              <div className="cc-bottom">
                <div className="cc-quote">I spent six months trying to make Substack work in Ghana. Stackr took six minutes to set up and my first payout hit my GTBank account the next morning.</div>
                <div className="cc-location">📍 Accra, Ghana · On Stackr since March 2024</div>
              </div>
            </div>

            <div className="creator-card reveal">
              <div className="cc-top">
                <div className="cc-header">
                  <div className="cc-av" style={{ background: '#7B3F6E' }}>TO</div>
                  <div><div className="cc-name">Tobi Adeyemo</div><div className="cc-nl">The Naira Breakdown</div><div className="cc-niche">Personal Finance</div></div>
                </div>
                <div className="cc-stats">
                  <div className="ccs"><div className="ccs-num">3,200</div><div className="ccs-lbl">subscribers</div></div>
                  <div className="ccs"><div className="ccs-num">₦240k</div><div className="ccs-lbl">per month</div></div>
                  <div className="ccs"><div className="ccs-num">₦3,000</div><div className="ccs-lbl">sub price</div></div>
                </div>
              </div>
              <div className="cc-bottom">
                <div className="cc-quote">Personal finance content for Nigerians had never been properly monetised. Stackr changed that overnight. My readers wanted to pay — they just needed a way to actually do it.</div>
                <div className="cc-location">📍 Lagos, Nigeria · On Stackr since October 2023</div>
              </div>
            </div>

            <div className="creator-card reveal">
              <div className="cc-top">
                <div className="cc-header">
                  <div className="cc-av" style={{ background: '#1B4F8A' }}>AN</div>
                  <div><div className="cc-name">Amara Nwosu</div><div className="cc-nl">Women Building Africa</div><div className="cc-niche">Entrepreneurship</div></div>
                </div>
                <div className="cc-stats">
                  <div className="ccs"><div className="ccs-num">1,140</div><div className="ccs-lbl">subscribers</div></div>
                  <div className="ccs"><div className="ccs-num">₦82k</div><div className="ccs-lbl">per month</div></div>
                  <div className="ccs"><div className="ccs-num">₦2,000</div><div className="ccs-lbl">sub price</div></div>
                </div>
              </div>
              <div className="cc-bottom">
                <div className="cc-quote">I was giving away quality research and analysis for free because I couldn&apos;t figure out payments. Stackr solved that in five minutes. Now I earn more from my writing than from consulting.</div>
                <div className="cc-location">📍 Abuja, Nigeria · On Stackr since June 2024</div>
              </div>
            </div>

            <div className="creator-card reveal">
              <div className="cc-top">
                <div className="cc-header">
                  <div className="cc-av" style={{ background: '#3D5A38' }}>DK</div>
                  <div><div className="cc-name">David Kamau</div><div className="cc-nl">The Nairobi Note</div><div className="cc-niche">Startup Ecosystem</div></div>
                </div>
                <div className="cc-stats">
                  <div className="ccs"><div className="ccs-num">1,560</div><div className="ccs-lbl">subscribers</div></div>
                  <div className="ccs"><div className="ccs-num">KES 78k</div><div className="ccs-lbl">per month</div></div>
                  <div className="ccs"><div className="ccs-num">KES 500</div><div className="ccs-lbl">sub price</div></div>
                </div>
              </div>
              <div className="cc-bottom">
                <div className="cc-quote">East Africa&apos;s startup scene needed its own voice — not filtered through a Western lens. Stackr let me build that and actually earn from it with M-Pesa. That&apos;s the part that changed everything.</div>
                <div className="cc-location">📍 Nairobi, Kenya · On Stackr since February 2024</div>
              </div>
            </div>

            <div className="creator-card reveal">
              <div className="cc-top">
                <div className="cc-header">
                  <div className="cc-av" style={{ background: '#5C3D1A' }}>AK</div>
                  <div><div className="cc-name">Aïcha Koné</div><div className="cc-nl">Afrique Numérique</div><div className="cc-niche">Tech (Francophone)</div></div>
                </div>
                <div className="cc-stats">
                  <div className="ccs"><div className="ccs-num">890</div><div className="ccs-lbl">subscribers</div></div>
                  <div className="ccs"><div className="ccs-num">XOF 420k</div><div className="ccs-lbl">per month</div></div>
                  <div className="ccs"><div className="ccs-num">XOF 2,000</div><div className="ccs-lbl">sub price</div></div>
                </div>
              </div>
              <div className="cc-bottom">
                <div className="cc-quote">Francophone Africa&apos;s tech community had no dedicated newsletter. No platform could collect payment from Ivoirian readers until Stackr. I have readers in 8 francophone countries now.</div>
                <div className="cc-location">📍 Abidjan, Côte d&apos;Ivoire · On Stackr since May 2024</div>
              </div>
            </div>

            <div className="creator-card reveal">
              <div className="cc-top">
                <div className="cc-header">
                  <div className="cc-av" style={{ background: '#4A3728' }}>YA</div>
                  <div><div className="cc-name">Yemi Adesanya</div><div className="cc-nl">The Policy Brief</div><div className="cc-niche">Governance &amp; Policy</div></div>
                </div>
                <div className="cc-stats">
                  <div className="ccs"><div className="ccs-num">2,100</div><div className="ccs-lbl">subscribers</div></div>
                  <div className="ccs"><div className="ccs-num">₦315k</div><div className="ccs-lbl">per month</div></div>
                  <div className="ccs"><div className="ccs-num">₦5,000</div><div className="ccs-lbl">sub price</div></div>
                </div>
              </div>
              <div className="cc-bottom">
                <div className="cc-quote">Policy analysis targeted at Nigerian professionals was completely underserved. At ₦5,000/month I thought I&apos;d get 50 subscribers. I have over 600 paid readers now. The demand was always there.</div>
                <div className="cc-location">📍 Lagos, Nigeria · On Stackr since August 2023</div>
              </div>
            </div>

          </div>
        </div>
      </div>

      <div className="pull-section">
        <div className="pull-inner">
          <div className="pull-quote reveal">&ldquo;The demand from African readers to pay for quality content has always been there. The tools just never respected them enough to let them.&rdquo;</div>
          <div className="pull-attr reveal">— Stackr, 2024</div>
        </div>
      </div>

      <div className="cta-sec">
        <div className="cta-inner">
          <div className="slbl"><span className="eline"></span>Your turn<span className="eline"></span></div>
          <h2 className="reveal">Write something. <em>Earn from it.</em></h2>
          <p className="reveal">Every writer on this page started with zero subscribers. They all started the same way — by publishing their first issue and letting Stackr handle the payments.</p>
          <a href="/#cta" className="btn-ink reveal">Start your newsletter — free →</a>
          <div className="cta-note reveal">Free plan forever · Pro from $12/month</div>
        </div>
      </div>

      <Footer />
    </>
  )
}
