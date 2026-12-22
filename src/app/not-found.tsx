import Link from 'next/link';

export const metadata = { title: '404 – Page Not Found | MMSBox' };

export default function NotFound() {
  return (
    <div style={{
      minHeight: '100vh', background: '#0a0a0f',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: 20,
    }}>
      <div style={{ textAlign: 'center', maxWidth: 480 }}>

        {/* Lock icon */}
        <div style={{
          width: 90, height: 90, borderRadius: '50%',
          background: 'linear-gradient(135deg,rgba(139,92,246,0.15),rgba(109,40,217,0.1))',
          border: '2px solid rgba(139,92,246,0.3)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 28px',
        }}>
          <svg width="40" height="40" viewBox="0 0 32 32" fill="none">
            <rect x="7" y="17" width="18" height="12" rx="3" fill="#8B5CF6" opacity="0.9"/>
            <path d="M10 17 V13 A6 6 0 0 1 22 13 V17" stroke="#8B5CF6" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.9"/>
            <circle cx="16" cy="22" r="2.2" fill="#1a0a2e"/>
            <rect x="14.9" y="22" width="2.2" height="3.5" rx="0.9" fill="#1a0a2e"/>
          </svg>
        </div>

        {/* 404 */}
        <div style={{
          fontSize: 'clamp(72px,15vw,110px)', fontWeight: 900, lineHeight: 1,
          background: 'linear-gradient(135deg,#EC4899,#8B5CF6)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          marginBottom: 16,
        }}>
          404
        </div>

        <h1 style={{ fontSize: 22, fontWeight: 800, color: '#fff', marginBottom: 10 }}>
          Page Not Found
        </h1>
        <p style={{ fontSize: 14, color: '#6b7280', lineHeight: 1.7, marginBottom: 36 }}>
          This page doesn&apos;t exist or has been removed.
          Head back to find the latest trending content.
        </p>

        {/* Actions */}
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/" style={{
            padding: '12px 28px', borderRadius: 50, border: 'none',
            background: 'linear-gradient(135deg,#8B5CF6,#6D28D9)',
            color: '#fff', fontSize: 14, fontWeight: 700, textDecoration: 'none',
            display: 'inline-flex', alignItems: 'center', gap: 8,
            boxShadow: '0 4px 20px rgba(139,92,246,0.4)',
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
            Go Home
          </Link>
          <Link href="/trending" style={{
            padding: '12px 28px', borderRadius: 50,
            border: '1.5px solid rgba(139,92,246,0.4)',
            color: '#a78bfa', fontSize: 14, fontWeight: 700, textDecoration: 'none',
            display: 'inline-flex', alignItems: 'center', gap: 8,
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>
            Trending
          </Link>
        </div>

        {/* Quick links */}
        <div style={{ marginTop: 44, paddingTop: 28, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <p style={{ fontSize: 12, color: '#4b5563', marginBottom: 14 }}>Quick links</p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            {[
              { label: 'Latest', href: '/latest' },
              { label: 'Categories', href: '/#categories' },
              { label: 'Forums', href: '/forums' },
              { label: 'Search', href: '/search' },
            ].map(l => (
              <Link key={l.href} href={l.href} style={{ fontSize: 13, color: '#6b7280', textDecoration: 'none', fontWeight: 600 }}>
                {l.label}
              </Link>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
