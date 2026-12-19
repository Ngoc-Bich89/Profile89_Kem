import { skills } from '../data.js';

export default function Skills() {
  return (
    <section id="skills" className="band">
      <div className="wrap">
        <h2>Core competencies &amp; technical skills</h2>
        <div className="sk">
          {skills.map(([group, items]) => (
            <div className="sr" key={group}>
              <h3>{group}</h3>
              <ul>
                {items.map((s) => <li key={s}>{s}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
