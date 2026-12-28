import type { Project } from './types';

export const projects: Project[] = [
  {
    name: 'Parsewell',
    header: 'Most recent',
    description:
      'A job application tracker that tailors your resume to each posting with the Claude API. It scrapes the job post, suggests edits, and keeps every application in one place. A DTO on the main list made it load over 10x faster. ',
    tags: ['spring-boot', 'react', 'typescript', 'postgres'],
    repoLink: 'https://github.com/jordanfulawka/parsewell-web',
    liveLink: 'https://parsewell.app/login',
  },
  {
    name: 'Hackathon Hotel Agent',
    header: 'TechTO Winner',
    description:
      'An AI agent that takes in a prompt giving the city and budget, and spawns agents to call and verify the information, before reporting back with the cheapest price it finds.',
    tags: ['fast-api', 'twilio', 'eleven-labs'],
    repoLink: 'https://github.com/jordanfulawka/hackathon-hotel-agent',
  },
  {
    name: 'Taskrail',
    header: 'In progress',
    description:
      'A distributed job scheduler backed by Postgres. Workers claim jobs with SKIP LOCKED, retry failures with exponential backoff, and a lease reaper recovers job from crashed workers.',
    tags: ['java', 'spring-boot', 'postgres', 'docker'],
    repoLink: 'https://github.com/jordanfulawka/taskrail-scheduler',
  },
  {
    name: 'Gather',
    header: 'Distributed systems',
    description:
      'A real-time chat app built to run on more than one server. nginx balances connections across two Socket.IO nodes, and Redis pub/sub keeps rooms in sync between them.',
    tags: ['next.js', 'socket.io', 'redis', 'nginx'],
    repoLink: 'https://github.com/jordanfulawka/gather-distributed',
  },
  {
    name: 'Weave',
    header: 'Real-time collaboration',
    description:
      'A collaborative notes app with live cursors and conflict-free editing. Link documents with [[wiki links]], then explore how they connect in an interactive graph.',
    tags: ['react', 'typescript', 'yjs', 'postgres'],
    repoLink: 'https://github.com/jordanfulawka/weave',
  },
  {
    name: 'C- Compiler',
    header: 'Course Project',
    description:
      'A compiler for C-, a small subset of C, built with Simonas Tamkevicius. It scans and parses source into a syntax tree, checks it for semantic error, and generates code.',
    tags: ['java', 'cup', 'compilers'],
    repoLink: 'https://github.com/jordanfulawka/cm-compiler',
  },
  {
    name: 'Pact',
    header: 'Full-stack app',
    description:
      'A habit app for two. You and your parner commit to a goal, check in every day, and build a shared streak. Updates show up live over WebSockets, and a nightly cron job resets broken streaks.',
    tags: ['next.js', 'typescript', 'socket.io', 'postgres'],
    repoLink: 'https://github.com/jordanfulawka/pact',
  },
];
