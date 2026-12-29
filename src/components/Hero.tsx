import React from 'react';
import Fade from './Fade';
import { GitHub, LeetCode, LinkedIn } from './Icons';
import { LINKS } from '../data/profile';
import profilePic from '../assets/images/profile_pic.jpeg';
import officeWide from '../assets/images/office_tour_wide.jpg';
import crewMichael from '../assets/images/crew_michael.png';
import crewDwight from '../assets/images/crew_dwight.png';
import crewJim from '../assets/images/crew_jim.png';
import crewPam from '../assets/images/crew_pam.png';

const CREW = [
  { name: 'Michael', src: crewMichael },
  { name: 'Dwight', src: crewDwight },
  { name: 'Jim', src: crewJim },
  { name: 'Pam', src: crewPam },
];

const ArrowUpRight: React.FC = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 17 17 7" />
    <path d="M7 7h10v10" />
  </svg>
);

const Hero: React.FC = () => (
  <header className="hero" id="hero">
    <div className="hero-inner">
      <Fade className="hero-text" delay={0.04}>
        <h1 className="hero-title">
          Hi, I'm Sagar <span className="hero-wave">👋</span>
        </h1>
        <p className="hero-tagline">
          Software engineer building distributed systems, confidential compute,
          and the infrastructure that powers modern AI applications.
        </p>
        <div className="hero-actions">
          <a
            className="btn btn--primary"
            href={LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            <LinkedIn />
            Connect on LinkedIn
          </a>
          <a
            className="btn btn--outline btn--icon"
            href={LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <GitHub />
          </a>
          <a
            className="btn btn--outline btn--icon"
            href={LINKS.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LeetCode"
          >
            <LeetCode />
          </a>
        </div>

      </Fade>

      <Fade className="hero-avatar-wrap">
        <div className="hero-avatar-frame">
          <img
            className="hero-avatar"
            src={profilePic}
            alt="Sagar Parker"
          />
        </div>
      </Fade>
    </div>

    <Fade delay={0.12}>
      <a
        className="showcase"
        href="/office/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open my interactive portfolio, a 3D Dunder Mifflin office, in a new tab"
      >
        <img className="showcase-bg" src={officeWide} alt="" />
        <span className="showcase-shade" aria-hidden="true" />

        <span className="showcase-top">
          <span className="showcase-chip">
            Interactive portfolio
          </span>
          <span className="showcase-keys" aria-hidden="true">
            {['W', 'A', 'S', 'D'].map((k) => (
              <kbd key={k}>{k}</kbd>
            ))}
          </span>
        </span>

        <span className="showcase-content">
          <span className="showcase-title">
            Step inside
            <br />
            Dunder Mifflin
          </span>
          <span className="showcase-desc">
            A walkable, blocky Scranton branch. Talk to the crew and they'll
            tell you about my work, projects and stack.
          </span>
          <span className="showcase-footer">
            <span className="showcase-crew">
              {CREW.map((c) => (
                <img key={c.name} src={c.src} alt={c.name} title={c.name} />
              ))}
              <span className="showcase-crew-more">+12</span>
            </span>
            <span className="showcase-cta">
              Clock in
              <ArrowUpRight />
            </span>
          </span>
        </span>
      </a>
    </Fade>
  </header>
);

export default Hero;
