import marlinLogo from '../assets/images/marlin_logo.png';
import turingLogo from '../assets/images/turing_logo.png';

export const LINKS = {
  github: 'https://github.com/sagarparker',
  linkedin: 'https://www.linkedin.com/in/sagarparker',
  leetcode: 'https://leetcode.com/u/sagar8parker/',
};

type BulletPart = string | { text: string; href: string };

export interface Role {
  title: string;
  period: string;
  bullets: (string | BulletPart[])[];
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
    company: 'Marlin Protocol (Blackfish Technologies)',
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
          [
            'Spearheaded R&D for ',
            {
              text: 'Oyster Serverless',
              href: 'https://docs.marlin.org/oyster/protocol/serverless/',
            },
            ', enabling confidential JavaScript and WASM code execution with sub-100ms cold starts by deploying Cloudflare’s workerd runtime inside AWS Nitro Enclaves using Docker and Linux cgroups.',
          ],
          [
            'Engineered the ',
            {
              text: 'Oyster Serverless CLI',
              href: 'https://github.com/marlinprotocol/oyster-monorepo/tree/master/cli/oyster-serverless',
            },
            ' in Rust, streamlining project scaffolding, local testing, and function deployment into a unified developer workflow, cutting deployment cycles by 65%.',
          ],
          [
            'Enabled 50+ organizations to request zero-knowledge proofs daily by contributing to Kalypso’s client-side ',
            {
              text: 'TypeScript SDK',
              href: 'https://github.com/marlinprotocol/Kalypso-SDK',
            },
            ' and a multithreaded Rust ',
            {
              text: 'proof generator',
              href: 'https://hackmd.io/@bQuZLii7S1KhYnSq4NHTqg/Hkt5Qzt9p',
            },
            ' running SP1 provers on NVIDIA GPUs using CUDA.',
          ],
          [
            'Unlocked ',
            {
              text: 'persistent storage',
              href: 'https://hackmd.io/@sagarmarlin/Hkv1Qgehgg',
            },
            ' for Docker workloads in AWS Nitro Enclaves by enabling FUSE in the enclave’s Linux kernel, layering gocryptfs over NFS, and using Nix for reproducible builds, preserving data across reboots.',
          ],
          'Implemented distributed telemetry and monitoring pipelines with real-time alerts across backend services using Prometheus, PostgreSQL, and Grafana, reducing incident MTTR by 80%.',
        ],
      },
    ],
    skills: [
      'Rust',
      'TypeScript',
      'JavaScript',
      'WASM',
      'AWS Nitro Enclaves',
      'Docker',
      'Nix',
      'workerd',
      'SP1',
      'NVIDIA GPUs',
      'CUDA',
      'Linux',
      'FUSE',
      'gocryptfs',
      'NFS',
      'Prometheus',
      'PostgreSQL',
      'Grafana',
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
    company: 'Marlin Protocol (Blackfish Technologies)',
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
          [
            'Led R&D for Marlin ',
            {
              text: 'Oyster',
              href: 'https://docs.marlin.org/oyster/protocol/cvm',
            },
            ' from prototype to production, enabling clients to independently verify that their backend workloads ran on the expected enclave image using AWS Nitro Enclaves and remote attestation.',
          ],
          [
            'Built a ',
            {
              text: 'Python AI agent',
              href: 'https://github.com/marlinprotocol/twitter-agent-service',
            },
            ' with BrowserUse and the OpenAI API to manage Twitter credentials inside AWS Nitro Enclaves, allowing applications to post tweets without exposing API keys or access tokens to external callers.',
          ],
        ],
      },
    ],
    skills: [
      'TypeScript',
      'React',
      'AWS Nitro Enclaves',
      'Solidity',
      'Remote attestation',
      'Python',
      'BrowserUse',
      'OpenAI API',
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
