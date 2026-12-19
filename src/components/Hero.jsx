import { profile } from '../data.js';
import FlowDiagram from './FlowDiagram.jsx';

export default function Hero() {
  return (
    <header id="hero" className="band">
      <div className="wrap">
        <div>
          <h1>{profile.name}</h1>
          <p className="role">{profile.role}</p>
          <p className="lede">{profile.summary}</p>
          <p className="lede">Based in Ho Chi Minh City.</p>
          <div className="btns">
            <a className="btn k" href="#contact">Get in touch</a>
            <a className="btn" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </div>
        <figure>
          <div className="scroll">
            <FlowDiagram />
          </div>
          <figcaption>
            <span className="hint">Swipe sideways to see the full flow.</span>
            To-Be process for AI-assisted construction cost estimation, simplified from current work (illustration).
          </figcaption>
        </figure>
      </div>
    </header>
  );
}
