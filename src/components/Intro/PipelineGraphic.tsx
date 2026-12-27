const devicon = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons';
const simpleIcons = 'https://cdn.simpleicons.org';

const nodes = [
  { cx: 70, cy: 90, r: 26, accent: false, icon: `${devicon}/apachekafka/apachekafka-original.svg` },
  { cx: 70, cy: 210, r: 26, accent: false, icon: `${simpleIcons}/googlesheets` },
  {
    cx: 70,
    cy: 330,
    r: 26,
    accent: false,
    icon: `${devicon}/azuresqldatabase/azuresqldatabase-original.svg`,
  },
  { cx: 220, cy: 150, r: 26, accent: false, icon: `${simpleIcons}/databricks/FF3621` },
  { cx: 220, cy: 270, r: 26, accent: false, icon: `${simpleIcons}/snowflake` },
  { cx: 370, cy: 210, r: 32, accent: true, icon: `${simpleIcons}/apacheparquet` },
  {
    cx: 490,
    cy: 130,
    r: 24,
    accent: false,
    icon: 'https://api.iconify.design/logos/microsoft-power-bi.svg',
  },
  {
    cx: 490,
    cy: 290,
    r: 24,
    accent: false,
    icon: 'https://api.iconify.design/logos/tableau-icon.svg',
  },
];

const edges = [
  { d: 'M 70 90  C 145 90,  145 150, 220 150', delay: 0 },
  { d: 'M 70 210 C 145 210, 145 150, 220 150', delay: 0.2 },
  { d: 'M 70 210 C 145 210, 145 270, 220 270', delay: 0.4 },
  { d: 'M 70 330 C 145 330, 145 270, 220 270', delay: 0.8 },
  { d: 'M 220 150 C 295 150, 295 210, 370 210', delay: 1.0 },
  { d: 'M 220 270 C 295 270, 295 210, 370 210', delay: 1.2 },
  { d: 'M 370 210 C 430 210, 430 130, 490 130', delay: 1.4 },
  { d: 'M 370 210 C 430 210, 430 290, 490 290', delay: 1.6 },
];

type PipelineGraphicProps = {
  isActive?: boolean;
};

export function PipelineGraphic({ isActive = true }: PipelineGraphicProps) {
  const playState = isActive ? 'running' : 'paused';

  return (
    <svg
      viewBox="0 0 560 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full max-w-md lg:max-w-lg"
      aria-hidden="true"
    >
      {/* Static background edges */}
      {edges.map((e, i) => (
        <path
          key={`bg-${i}`}
          d={e.d}
          stroke="var(--edge-track)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      ))}

      {/* Animated flowing edges (layered glow avoids expensive per-frame SVG feGaussianBlur) */}
      {edges.map((e, i) => (
        <g key={`flow-${i}`}>
          <path
            d={e.d}
            stroke="var(--accent)"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray="6 30"
            opacity="0.22"
            style={{
              animation: 'flow 2.4s linear infinite',
              animationDelay: `${e.delay}s`,
              animationPlayState: playState,
            }}
          />
          <path
            d={e.d}
            stroke="var(--accent)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="6 30"
            style={{
              animation: 'flow 2.4s linear infinite',
              animationDelay: `${e.delay}s`,
              animationPlayState: playState,
            }}
          />
        </g>
      ))}

      {/* Nodes */}
      {nodes.map((n, i) => {
        const iconSize = n.r * 1.2;
        return (
          <g key={i}>
            {n.accent && (
              <>
                <circle cx={n.cx} cy={n.cy} r={n.r + 14} fill="var(--accent)" opacity="0.06" />
                <circle cx={n.cx} cy={n.cy} r={n.r + 6} fill="var(--accent)" opacity="0.1" />
              </>
            )}
            <circle
              cx={n.cx}
              cy={n.cy}
              r={n.r}
              fill="var(--node-fill)"
              stroke={n.accent ? 'var(--accent)' : 'var(--node-stroke)'}
              strokeWidth={n.accent ? 1.5 : 1}
            />
            <image
              href={n.icon}
              x={n.cx - iconSize / 2}
              y={n.cy - iconSize / 2}
              width={iconSize}
              height={iconSize}
            />
          </g>
        );
      })}
    </svg>
  );
}
