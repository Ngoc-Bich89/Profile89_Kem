import { jobs } from '../data.js';

const toMonths = ([y, m]) => y * 12 + m;

function Timeline() {
  const now = new Date();
  const nowM = now.getFullYear() * 12 + now.getMonth() + 1;
  const A = 2023 * 12;
  const B = Math.max(nowM, 2026 * 12 + 12);
  const pc = (m) => ((m - A) / (B - A)) * 100;

  const years = [];
  for (let y = 2023; y * 12 <= B; y++) years.push(y);

  return (
    <>
      <div className="tl">
        {jobs.map((j) => {
          const s = toMonths(j.start);
          const e = j.end ? toMonths(j.end) + 1 : nowM;
          return (
            <div className="tr" key={j.company}>
              <div className="nm">
                {j.company}
                <small>{j.when}</small>
              </div>
              <div className="trk">
                <div
                  className={j.end ? 'bar' : 'bar now'}
                  style={{ left: `${pc(s)}%`, width: `${pc(e) - pc(s)}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
      <div className="ax" style={{ marginTop: 8 }}>
        <span />
        <div>{years.map((y) => <span key={y}>{y}</span>)}</div>
      </div>
    </>
  );
}

function Job({ job }) {
  return (
    <article className="job">
      <div>
        <h3>{job.company}</h3>
        <div className="pos">{job.position}</div>
        <div className="when">{job.when}</div>
        <div className="tags">
          {job.tags.map((t) => <i key={t}>{t}</i>)}
        </div>
      </div>
      <ul>
        {job.points.map(([title, text]) => (
          <li key={title}>
            <b>{title}.</b> <span>{text}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function Experience() {
  return (
    <section id="work" className="band">
      <div className="wrap">
        <h2>Experience</h2>
        <Timeline />
        <div style={{ marginTop: 48 }}>
          {jobs.map((j) => <Job key={j.company} job={j} />)}
        </div>
      </div>
    </section>
  );
}
