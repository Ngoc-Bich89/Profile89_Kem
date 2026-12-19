import { figures } from '../data.js';

export default function Figures() {
  return (
    <section id="figs" className="band" aria-label="Highlights">
      <div className="wrap">
        {figures.map(([value, text]) => (
          <div className="fig" key={value}>
            <b>{value}</b>
            <span>{text}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
