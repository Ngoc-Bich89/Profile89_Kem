import { profile } from '../data.js';

export default function Footer() {
  return (
    <footer id="contact" className="band">
      <div className="wrap">
        <div>
          <h2>Let’s work together</h2>
          <p>Open to Business Analyst roles on AI products and enterprise systems.</p>
        </div>
        <dl>
          <dt>Email</dt>
          <dd><a href={`mailto:${profile.email}`}>{profile.email}</a></dd>
          <dt>Phone</dt>
          <dd><a href={profile.phoneHref}>{profile.phone}</a></dd>
          <dt>LinkedIn</dt>
          <dd><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">{profile.linkedinLabel}</a></dd>
          <dt>Location</dt>
          <dd>{profile.location}</dd>
        </dl>
        <p className="cp">© {new Date().getFullYear()} {profile.name}</p>
      </div>
    </footer>
  );
}
