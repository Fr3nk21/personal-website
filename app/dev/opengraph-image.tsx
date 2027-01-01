import { ImageResponse } from 'next/og';

export const alt = 'Francesco Bugugnoli — Developer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%', height: '100%', display: 'flex', flexDirection: 'column',
          justifyContent: 'center', padding: 96, background: '#18150F', color: '#F0EBE1',
        }}
      >
        <div style={{ fontSize: 34, color: '#C47A4A' }}>Francesco Bugugnoli / dev</div>
        <div style={{ fontSize: 76, marginTop: 24 }}>I turn manual work into software.</div>
      </div>
    ),
    size,
  );
}
