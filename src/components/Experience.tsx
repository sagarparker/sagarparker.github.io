import React from 'react';
import Fade from './Fade';
import { ChevronDown } from './Icons';
import { EXPERIENCE, Job, Role } from '../data/profile';

const RoleBullets: React.FC<{ bullets: Role['bullets'] }> = ({ bullets }) => (
  <ul className="bullets">
    {bullets.map((bullet, index) => (
      <li key={index}>
        {[bullet].flat().map((part) =>
          typeof part === 'string' ? part : (
            <a
              key={part.href}
              className="link link--accent"
              href={part.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {part.text}
            </a>
          )
        )}
      </li>
    ))}
  </ul>
);

const JobEntry: React.FC<{ job: Job }> = ({ job }) => {
  const multiRole = job.roles.length > 1;

  return (
    <details className="row-details" open>
      <summary>
        <div className="row">
          <span className="row-logo" aria-hidden="true">
            {job.logo ? (
              <img
                className="row-logo-img"
                src={job.logo}
                alt={`${job.company} logo`}
              />
            ) : (
              job.monogram
            )}
          </span>
          <div className="row-body">
            <div className="row-head">
              <div className="row-name">
                <span>{job.company}</span>
                <ChevronDown className="chevron" />
              </div>
              <div className="row-meta">
                <span>{job.period}</span>
                <span className="dash">·</span>
                <span>{job.span}</span>
              </div>
            </div>
            <div className="row-subtitle">{job.headline}</div>
          </div>
        </div>
      </summary>

      <div className="row-detail">
        {multiRole ? (
          <div className="roles">
            {job.roles.map((role) => (
              <div key={role.title}>
                <div className="role-head">
                  <span className="role-title">{role.title}</span>
                  <div className="row-meta">
                    <span>{role.period}</span>
                  </div>
                </div>
                <RoleBullets bullets={role.bullets} />
              </div>
            ))}
          </div>
        ) : (
          <RoleBullets bullets={job.roles[0].bullets} />
        )}

        <div className="tag-grid" style={{ marginTop: '0.75rem' }}>
          {job.skills.map((skill) => (
            <span key={skill} className="tag">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </details>
  );
};

const Experience: React.FC = () => (
  <section id="work" className="section section--roomy">
    <Fade>
      <h2 className="section-title">Work Experience</h2>
    </Fade>
    <div className="rows">
      {EXPERIENCE.map((job, i) => (
        <Fade key={`${job.company}-${job.period}`} delay={0.04 + i * 0.05}>
          <JobEntry job={job} />
        </Fade>
      ))}
    </div>
  </section>
);

export default Experience;
