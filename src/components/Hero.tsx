import React from 'react';
import Fade from './Fade';
import { ArrowUpRight, GitHub, LeetCode, LinkedIn } from './Icons';
import { LINKS } from '../data/profile';
import profilePic from '../assets/images/profile_pic.jpeg';
import officeWide from '../assets/images/office_tour_wide.jpg';

const Hero: React.FC = () => (
  <header className="hero" id="hero">
    <Fade className="hero-inner">
      <h1 className="hero-title">
        Hi, I'm Sagar <span className="hero-wave">👋</span>
      </h1>
      <div className="hero-avatar-frame">
        <img className="hero-avatar" src={profilePic} alt="Sagar Parker" />
      </div>
      <p className="hero-tagline">
        Software engineer building distributed systems, confidential
        computing platforms, and AI infrastructure.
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

    <Fade delay={0.12}>
      <a
        className="showcase"
        href="/office/"
        target="_blank"
        rel="noopener noreferrer"
      >
        <img className="showcase-scene" src={officeWide} alt="" />
        <div className="showcase-content">
          <h2 className="section-title">Interactive 3D Portfolio</h2>
          <span className="showcase-desc">
            Get to know me and my work as you explore the Scranton office.
          </span>
          <span className="showcase-cta">
            Enter office
            <ArrowUpRight aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
          </span>
        </div>
      </a>
    </Fade>
  </header>
);

export default Hero;
