import { ImageResponse } from 'next/og';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 180,
          height: 180,
          borderRadius: 40,
          background: 'linear-gradient(135deg, #8B5CF6 0%, #6D28D9 100%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 0,
        }}
      >
        {/* Lock shackle */}
        <div style={{
          width: 52,
          height: 34,
          borderRadius: '26px 26px 0 0',
          border: '10px solid white',
          borderBottom: 'none',
          marginBottom: -2,
          opacity: 0.95,
        }} />
        {/* Lock body */}
        <div style={{
          width: 80,
          height: 56,
          borderRadius: 14,
          background: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: 0.95,
        }}>
          <div style={{
            width: 16,
            height: 26,
            background: '#6D28D9',
            borderRadius: 6,
          }} />
        </div>
        {/* Text */}
        <div style={{
          marginTop: 14,
          display: 'flex',
          gap: 0,
          fontSize: 28,
          fontWeight: 900,
          letterSpacing: -1,
        }}>
          <span style={{ color: '#EC4899' }}>MMS</span>
          <span style={{ color: 'white' }}>Box</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
