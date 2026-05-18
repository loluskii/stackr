import Link from 'next/link'

type FooterVariant = 'full' | 'simple'

export default function Footer({ variant = 'full' }: { variant?: FooterVariant }) {
  if (variant === 'simple') {
    return (
      <footer className="simple" style={{ background: 'var(--ink)', padding: '2.5rem 3rem' }}>
        <div className="fi-simple" style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div className="flogo">Stackr<span>.</span></div>
          <div className="fcopy">© 2025 Stackr Technologies Ltd. · Lagos · Accra</div>
          <ul className="flinks">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/product">Product</Link></li>
            <li><Link href="/pricing">Pricing</Link></li>
            <li><Link href="/stories">Stories</Link></li>
          </ul>
        </div>
      </footer>
    )
  }

  return (
    <footer>
      <div className="fi">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="flogo">Stackr<span style={{ color: 'var(--amber)' }}>.</span></div>
            <p>Africa&apos;s home for paid newsletters. Built for writers who deserve to get paid by their own readers.</p>
          </div>
          <div className="footer-links-group">
            <div className="footer-col">
              <h4>Product</h4>
              <ul>
                <li><Link href="#">How it works</Link></li>
                <li><Link href="#">Features</Link></li>
                <li><Link href="/pricing">Pricing</Link></li>
                <li><Link href="#">Examples</Link></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Writers</h4>
              <ul>
                <li><Link href="/stories">Creator stories</Link></li>
                <li><Link href="#">Resources</Link></li>
                <li><Link href="#">Community</Link></li>
                <li><Link href="#">Blog</Link></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Company</h4>
              <ul>
                <li><Link href="/about">About</Link></li>
                <li><Link href="#">Careers</Link></li>
                <li><Link href="#">Privacy</Link></li>
                <li><Link href="#">Terms</Link></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2025 Stackr Technologies Ltd. · Lagos, Nigeria</span>
          <span>Built for African writers, by Africans.</span>
        </div>
      </div>
    </footer>
  )
}
