import { profile } from '../data.js';

const links = [
  ['#work', 'Experience'],
  ['#skills', 'Skills'],
  ['#education', 'Education'],
  ['#contact', 'Contact'],
];

export default function Nav() {
  return (
    <nav>
      <div className="wrap band" style={{ paddingBlock: 10 }}>
        <b>{profile.name}</b>
        <div>
          {links.map(([href, label]) => (
            <a key={href} href={href}>{label}</a>
          ))}
        </div>
      </div>
    </nav>
  );
}
