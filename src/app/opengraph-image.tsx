import { ImageResponse } from 'next/og';

export const alt = 'Abhilov Gupta – Full Stack Engineer';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#f5f3eb',
          color: '#2c3e35',
          padding: '72px 84px',
          border: '16px solid #4a5d23',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: 22,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: '#4a5d23',
          }}
        >
          <span>PORTFOLIO &amp; FIELD LOG</span>
          <span>@abhilov23</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div
            style={{
              fontSize: 92,
              fontWeight: 700,
              letterSpacing: '-0.03em',
              lineHeight: 1.02,
              color: '#2c3e35',
            }}
          >
            Abhilov Gupta
          </div>
          <div
            style={{
              fontSize: 38,
              color: '#4a5d23',
              maxWidth: 920,
              lineHeight: 1.25,
            }}
          >
            Full Stack Engineer building backend systems, Agentic AI / MCP tools, RAG pipelines &amp; security labs.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            gap: 16,
            fontSize: 20,
            color: '#2c3e35',
          }}
        >
          {['Revorbit', 'NexusRAG', 'Agentium', 'WebCraft', 'ScrapeFlow', 'KairoCLI'].map(
            (name) => (
              <div
                key={name}
                style={{
                  padding: '10px 20px',
                  borderRadius: 999,
                  border: '2px solid rgba(74, 93, 35, 0.35)',
                  backgroundColor: 'rgba(74, 93, 35, 0.08)',
                }}
              >
                {name}
              </div>
            )
          )}
        </div>
      </div>
    ),
    { ...size }
  );
}
