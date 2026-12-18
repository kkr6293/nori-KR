'use client';

// 공통 레이아웃(헤더·스타일)까지 그리지 못할 때의 마지막 화면. 스타일 파일을 쓰지 않고 최소한으로 만든다.
export default function GlobalError({ retry }: { retry: () => void }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          fontFamily: 'system-ui, sans-serif',
          display: 'grid',
          placeItems: 'center',
          minHeight: '100vh',
          textAlign: 'center',
          color: '#1a1d23',
        }}
      >
        <main style={{ padding: 24 }}>
          <h1 style={{ fontSize: 24 }}>Something went wrong</h1>
          <p style={{ color: '#596273' }}>Please try again in a moment.</p>
          <button
            type="button"
            onClick={() => retry()}
            style={{
              minHeight: 48,
              padding: '0 24px',
              border: 0,
              borderRadius: 999,
              background: '#2b4c7e',
              color: '#fff',
              fontSize: 16,
              cursor: 'pointer',
            }}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
