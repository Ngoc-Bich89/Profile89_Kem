// BPMN-style To-Be flow: swimlanes, tasks, a gateway and a human-in-the-loop step.

const lanes = [
  { y: 20.5, h: 140, cls: 'lane', label: 'Estimator' },
  { y: 160.5, h: 160, cls: 'lane2', label: 'AI assistant' },
  { y: 320.5, h: 140, cls: 'lane', label: 'Reviewer' },
];

// x, y = top-left of a 124×54 task box
const tasks = [
  { x: 115, y: 73, lines: ['Upload drawings', '& documents'] },
  { x: 115, y: 213, lines: ['OCR extraction'], sub: 'drawings, BOQ' },
  { x: 271, y: 213, lines: ['Chunk & map to', 'cost norms'] },
  { x: 400, y: 73, lines: ['Receive draft', 'estimate'] },
  { x: 400, y: 353, lines: ['Human-in-the-loop', 'review'], highlight: true },
];

const arrows = [
  'M84,100H113',
  'M177,127V211',
  'M239,240H269',
  'M395,240H434',
  'M462,212V129',
  'M462,268V351',
  'M524,100H583',
  'M400,380H333V269',
  'M524,380H562V100',
];

const labels = [
  { x: 496, y: 236, text: 'confident?' },
  { x: 470, y: 175, text: 'yes' },
  { x: 470, y: 318, text: 'no' },
  { x: 341, y: 300, text: 'corrections' },
  { x: 570, y: 300, text: 'approved', rotate: true },
];

function Task({ x, y, lines, sub, highlight }) {
  const cx = x + 62;
  const dark = highlight ? { fill: '#111110' } : undefined;
  return (
    <g>
      <rect className={highlight ? 'hl' : 'box'} x={x} y={y} width="124" height="54" rx="6" />
      {lines.map((line, i) => (
        <text key={line} className="t" x={cx} y={y + 23 + i * 17} textAnchor="middle" style={dark}>
          {line}
        </text>
      ))}
      {sub && (
        <text className="s" x={cx} y={y + 40} textAnchor="middle">{sub}</text>
      )}
    </g>
  );
}

export default function FlowDiagram() {
  return (
    <svg
      id="flow"
      viewBox="0 0 640 470"
      role="img"
      aria-label="Simplified To-Be BPMN flow for AI-assisted construction cost estimation with a human review step"
    >
      <defs>
        <marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0L10,5L0,10z" fill="var(--ink)" />
        </marker>
      </defs>

      {lanes.map((l) => (
        <g key={l.label}>
          <rect className={l.cls} x="0.5" y={l.y} width="639" height={l.h} />
          <text className="ln" x="14" y={l.y + 23.5}>{l.label}</text>
        </g>
      ))}

      <circle cx="70" cy="100" r="14" className="box" />
      <circle cx="598" cy="100" r="13" className="box" style={{ strokeWidth: 3.5 }} />
      <path className="box" d="M462,212L490,240L462,268L434,240z" />

      {arrows.map((d) => <path key={d} className="ar" d={d} />)}
      {tasks.map((t) => <Task key={t.lines[0]} {...t} />)}
      {labels.map((l) => (
        <text
          key={l.text}
          className="s"
          x={l.x}
          y={l.y}
          transform={l.rotate ? `rotate(-90 ${l.x} ${l.y})` : undefined}
        >
          {l.text}
        </text>
      ))}
    </svg>
  );
}
