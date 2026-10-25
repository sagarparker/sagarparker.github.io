import marlinLogo from '../assets/images/marlin_logo.png';
import turingLogo from '../assets/images/turing_logo.png';

export const LINKS = {
  github: 'https://github.com/sagarparker',
  linkedin: 'https://www.linkedin.com/in/sagar-parker-07561b1a3/',
  leetcode: 'https://leetcode.com/u/sagar8parker/',
};

export interface Role {
  title: string;
  period: string;
  bullets: string[];
}

export interface Job {
  company: string;
  monogram: string;
  logo?: string;
  href: string;
  period: string;
  span: string;
  headline: string;
  roles: Role[];
  skills: string[];
}

export const EXPERIENCE: Job[] = [
  {
    company: 'Marlin Protocol',
    monogram: 'M',
    logo: marlinLogo,
    href: 'https://www.marlin.org/',
    period: 'December 2024 - May 2026',
    span: '1 yr 6 mos',
    headline: 'Software Engineer',
    roles: [
      {
        title: 'Software Engineer',
        period: 'December 2024 - May 2026',
        bullets: [
          'Led R&D for the Twitter Agent Service, an AI agent built with Python and BrowserUse to automate browser workflows inside AWS Nitro TEEs, managing API keys to post verifiable tweets with zero credential leaks.',
          'Engineered the Oyster Serverless CLI in Rust, enabling developers to test code locally and deploy to the Oyster Serverless platform built on AWS Nitro Enclaves and the workerd runtime, cutting deployment cycles by 65%.',
          'Architected Oyster Persistent Storage using NFS, GoCryptfs, Linux, Docker, and Nix, enabling robust data persistence across system reboots with 100% state integrity.',
          'Spearheaded R&D for Oyster Serverless, deploying the Cloudflare workerd runtime inside AWS Nitro Enclaves via Docker and cgroups to execute JS and WASM code with sub-100ms cold boot latency.',
          'Developed the client SDK in TypeScript and a multithreaded zk-proof generator in Rust for Kalypso, running SP1 provers on NVIDIA GPUs using CUDA for 50+ organizations requesting proofs daily.',
        ],
      },
    ],
    skills: [
      'Rust',
      'TypeScript',
      'Python',
      'BrowserUse',
      'AWS Nitro Enclaves',
      'Docker',
      'Nix',
      'workerd',
      'SP1',
      'NVIDIA GPUs',
      'CUDA',
      'TEE',
      'ZK',
    ],
  },
  {
    company: 'Turing',
    monogram: 'T',
    logo: turingLogo,
    href: 'https://www.turing.com/',
    period: 'August 2024 - October 2024',
    span: '3 mos',
    headline: 'Delivery Software Engineer 3',
    roles: [
      {
        title: 'Delivery Software Engineer 3',
        period: 'August 2024 - October 2024',
        bullets: [
          'Built analytics dashboards for the PepsiCo USA team, processing millions of Frito-Lay records with Java Spring Boot microservices, REST APIs, and PostgreSQL in a Scrum-based Agile team.',
          'Developed reusable React components with Redux and React Hooks, integrated APIs, and implemented caching that reduced API calls by 30%, improving dashboard responsiveness and load times.',
        ],
      },
    ],
    skills: [
      'Java',
      'Spring Boot',
      'REST APIs',
      'PostgreSQL',
      'React',
      'Redux',
      'React Hooks',
      'Agile',
    ],
  },
  {
    company: 'Marlin Protocol',
    monogram: 'M',
    logo: marlinLogo,
    href: 'https://www.marlin.org/',
    period: 'December 2021 - June 2024',
    span: '2 yr 7 mos',
    headline: 'Software Engineer',
    roles: [
      {
        title: 'Software Engineer',
        period: 'December 2021 - June 2024',
        bullets: [
          'Built 5+ frontend web applications using React and TypeScript, integrating APIs and smart contracts to enable the protocol to gain over $200M in Total Value Locked (TVL).',
          'Played a key role in building Marlin Oyster, a TEE system based on AWS Nitro Enclaves, enabling isolated backend workloads to execute verifiably and securely with 100% attestation integrity.',
          'Implemented distributed telemetry and monitoring pipelines across backend services using Prometheus, PostgreSQL, and Grafana, tracking system health to reduce incident MTTR by 80%.',
        ],
      },
    ],
    skills: [
      'TypeScript',
      'React',
      'AWS Nitro Enclaves',
      'Solidity',
      'Prometheus',
      'PostgreSQL',
      'Grafana',
      'TEE',
    ],
  },
];

export const SKILLS: string[] = [
  'Python',
  'Rust',
  'TypeScript',
  'JavaScript',
  'Java',
  'React',
  'Node.js',
  'Solidity',
  'SQL',
  'PostgreSQL',
  'Redis',
  'Bash',
  'Linux',
  'Docker',
];

export const TOOLS: string[] = [
  'GCP',
  'AWS (EC2, Nitro)',
  'AWS Nitro Enclaves',
  'Nix',
  'Prometheus',
  'Grafana',
  'Spring Boot',
  'Ethers.js',
  'CI/CD Pipelines',
  'Ollama',
  'RAG',
  'Prompt Engineering',
  'Git',
];

export interface Post {
  title: string;
  description: string;
  url: string;
  platform: string;
  tags: string[];
}

export const WRITING: Post[] = [
  {
    title: 'Verifiable Frontend with 3DNS, Oyster CVM & KMS',
    description:
      'A deep dive into deploying a verifiable frontend using 3DNS for on-chain DNS, Oyster CVM for TEE-backed hosting, and Nautilus KMS for enclave-bound key management.',
    url: 'https://research.marlin.org/t/deep-dive-how-we-deployed-a-verifiable-frontend-using-3dns-marlin-oyster-cvm-and-kms/122',
    platform: 'Marlin Research',
    tags: ['TEE', '3DNS', 'Oyster CVM'],
  },
  {
    title: 'ENVIO HyperIndex with Oyster CVM',
    description:
      "Running Envio's HyperIndex blockchain indexer inside Oyster CVM for verifiable and confidential on-chain data indexing with attestation-backed integrity.",
    url: 'https://research.marlin.org/t/envio-hyperindex-with-oyster-cvm/127',
    platform: 'Marlin Research',
    tags: ['Indexing', 'TEE', 'GraphQL'],
  },
  {
    title: 'Oyster Persistent Storage Design',
    description:
      'Exploring solutions for persistent storage in AWS Nitro Enclaves, comparing NFS, redundant storage, and object storage approaches with encryption strategies.',
    url: 'https://hackmd.io/@sagarmarlin/Hkv1Qgehgg',
    platform: 'HackMD',
    tags: ['Storage', 'Nitro Enclaves', 'NFS'],
  },
  {
    title: 'zkPDF: Zero-Knowledge Proofs for PDFs',
    description:
      'SP1 circuits for proving facts from digitally signed PDFs without revealing the full document, enabling privacy-preserving claims from PDF documents.',
    url: 'https://hackmd.io/@sagarmarlin/BJKs_7Ojle',
    platform: 'HackMD',
    tags: ['ZK Proofs', 'SP1', 'Privacy'],
  },
  {
    title: 'Oyster CVM + ERC-8004 Validation Registry',
    description:
      'An integration design where TEE agents publish verifiable computation artifacts to an ERC-8004 registry so downstream agents can trust results without re-execution.',
    url: 'https://hackmd.io/@sagarmarlin/BkwFvq3DWx',
    platform: 'HackMD',
    tags: ['ERC-8004', 'TEE', 'Validation'],
  },
  {
    title: 'Modular Generator Design',
    description:
      'A modular generator architecture for the Kalypso prover network, enabling multiple ZK proof generators to run within a single Oyster enclave.',
    url: 'https://hackmd.io/@bQuZLii7S1KhYnSq4NHTqg/Hkt5Qzt9p',
    platform: 'HackMD',
    tags: ['Kalypso', 'ZK Proofs', 'Architecture'],
  },
];
