import React from 'react';
import Fade from './Fade';
import FeatureHeader from './FeatureHeader';
import { ArrowUpRight, GitHub, Trophy } from './Icons';
import mediaMeshImg from '../assets/images/mediamesh.svg';
import gridBalanceImg from '../assets/images/gridbalance.svg';
import collectiveImg from '../assets/images/collective.png';
import trusttagImg from '../assets/images/trusttag.png';
import x402ChatImg from '../assets/images/x402_chat.png';
import rpythonImg from '../assets/images/r_python.png';

interface Project {
  title: string;
  description: string;
  tech: string[];
  github: string;
  image?: string;
  award?: string;
}

const projects: Project[] = [
  {
    title: 'Collective',
    description:
      'An equity crowdfunding mobile app built with Flutter and governed by smart contracts on Ethereum, featuring a platform-exclusive ERC-20 token (CTV) for investing in campaigns in exchange for equity.',
    tech: ['Flutter', 'Node.js', 'Solidity', 'Ethereum', 'Truffle'],
    github: 'https://github.com/sagarparker/Collective',
    image: collectiveImg,
    award: 'Winner: Polygon India BUILD IT Hackathon (₹40,000)',
  },
  {
    title: 'MediaMesh',
    description:
      "When a wildlife editor needs that one shot of a heron taking off, MediaMesh finds it without anyone scrubbing through hours of footage. It ranks photos and sampled video frames against the search with EmbeddingGemma and pgvector, then checks the details against each frame's caption. Editors get back matching photos and frame timestamps.",
    tech: ['Python', 'FastAPI', 'EmbeddingGemma', 'PostgreSQL', 'pgvector'],
    github: 'https://github.com/sagarparker/CMPE_272_PROJECT',
    image: mediaMeshImg,
  },
  {
    title: 'rpython',
    description:
      'A Python interpreter written in Rust, featuring an AST parser, a two-pass bytecode compiler, and a stack-based virtual machine that supports dynamic control flow, nested functions, and isolated lexical scopes.',
    tech: ['Rust', 'Compilers', 'Bytecode VM', 'AST'],
    github: 'https://github.com/sagarparker/rpython',
    image: rpythonImg,
  },
  {
    title: 'x402-ollama',
    description:
      'A pay-per-prompt AI chat app that monetizes an Ollama LLM behind the x402 payment protocol. Users connect a wallet and pay micro-amounts in USDC per request; responses are generated and signed inside an Oyster CVM TEE for end-to-end verifiability.',
    tech: ['Rust', 'React', 'TypeScript', 'x402', 'Ollama', 'TEE'],
    github: 'https://github.com/marlinprotocol/x402-ollama',
    image: x402ChatImg,
  },
  {
    title: 'GridBalance',
    description:
      'Neighborhood transformers can overload when too many EVs charge at once. PyFlink measures the load on each transformer every five seconds using readings from Kafka. GridBalance slows charging near capacity and restores it once the load is safe. A grid agent can propose reserves for homes, but an operator has to approve them.',
    tech: ['Python', 'Kubernetes', 'Azure AKS', 'Kafka', 'Flink'],
    github: 'https://github.com/snkprdhn/CMPE-273-Group-10-Project',
    image: gridBalanceImg,
  },
  {
    title: 'TrustTag',
    description:
      'A smart tag system where a mobile app scans QR codes to fetch product history stored on Hedera DLT, using the Hedera Consensus Service for verifiable timestamping and event ordering.',
    tech: ['Flutter', 'Node.js', 'AWS', 'Hedera Hashgraph'],
    github: 'https://github.com/sagarparker/TrustTag',
    image: trusttagImg,
    award: 'Top 3: Hedera India Hackathon (₹16,000)',
  },
];

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => (
  <article className="project-card">
    {project.image && (
      <div className="project-media">
        <img src={project.image} alt={`${project.title} preview`} loading="lazy" />
        <div className="project-media-actions">
          <a
            className="chip"
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <GitHub />
            Source
          </a>
        </div>
      </div>
    )}

    <div className="project-body">
      <div className="project-head">
        <div>
          <h3 className="project-title">{project.title}</h3>
        </div>
        <a
          className="icon-link"
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${project.title} on GitHub`}
        >
          <ArrowUpRight />
        </a>
      </div>

      {project.award && (
        <span className="project-award">
          <Trophy style={{ width: '0.875rem', height: '0.875rem' }} />
          {project.award}
        </span>
      )}

      <p className="project-desc">{project.description}</p>

      <div className="tag-grid">
        {project.tech.map((tech) => (
          <span key={tech} className="tag">
            {tech}
          </span>
        ))}
      </div>
    </div>
  </article>
);

const Projects: React.FC = () => (
  <section id="projects" className="section section--roomy">
    <FeatureHeader
      label="My Projects"
      title="Check out my latest work"
      lede="Projects in media search, EV charging, programming languages, and blockchain infrastructure."
    />
    <div className="project-grid">
      {projects.map((project, i) => (
        <Fade key={project.title} delay={0.04 + i * 0.05}>
          <ProjectCard project={project} />
        </Fade>
      ))}
    </div>
  </section>
);

export default Projects;
