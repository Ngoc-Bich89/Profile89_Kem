import { education } from '../data.js';

export default function Education() {
  return (
    <section id="education" className="band">
      <div className="wrap">
        <h2>Education &amp; certification</h2>
        <ul className="ed">
          {education.map(([title, org, date]) => (
            <li key={title}>
              <div>
                <b>{title}</b>
                {org && <small>{org}</small>}
              </div>
              <span>{date}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
