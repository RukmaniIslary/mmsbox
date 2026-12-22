import Link from 'next/link';

export default function Logo({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const iconSize = size === 'lg' ? 40 : size === 'md' ? 32 : 26;
  const fontSize = size === 'lg' ? 20 : size === 'md' ? 16 : 13;

  return (
    <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
      <div style={{
        background: 'linear-gradient(135deg, #8B5CF6, #6D28D9)',
        borderRadius: 8,
        width: iconSize,
        height: iconSize,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}>
        <svg width={iconSize * 0.6} height={iconSize * 0.6} viewBox="0 0 32 32" fill="none">
          <rect x="7" y="17" width="18" height="12" rx="3" fill="white" opacity="0.95"/>
          <path d="M10 17 V13 A6 6 0 0 1 22 13 V17" stroke="white" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.95"/>
          <circle cx="16" cy="22" r="2.2" fill="#6D28D9"/>
          <rect x="14.9" y="22" width="2.2" height="3.5" rx="0.9" fill="#6D28D9"/>
        </svg>
      </div>
      <div style={{ lineHeight: 1.1 }}>
        <div style={{ fontWeight: 900, fontSize }}>
          <span style={{ background: 'linear-gradient(90deg, #EC4899, #8B5CF6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>MMS</span>
          <span style={{ color: '#111' }}>Box</span>
        </div>
        {size !== 'sm' && (
          <div style={{ fontSize: 10, color: '#999', letterSpacing: 1, textTransform: 'uppercase' }}>18+ Directory</div>
        )}
      </div>
    </Link>
  );
}
