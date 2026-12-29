// Everything the site says about you lives in this file.
// Edit it here and every app (Notes, App Store, Terminal, Messages…) updates.

export const profile = {
  name: 'Rishit Asthana',
  firstName: 'Rishit',
  initials: 'RA',
  role: 'Full-Stack Developer',
  location: 'Chennai, India',
  email: 'asthanarishit@gmail.com',
  github: 'https://github.com/rishitasthana',
  githubUser: 'rishitasthana',
  linkedin: 'https://www.linkedin.com/in/rishit-asthana-437465296',
  resume: '/Rishit_Asthana_Resume.pdf',
  /** Where the Mail app delivers messages. Leave empty to use the visitor's own email app. */
  contactEndpoint: 'https://formsubmit.co/ajax/asthanarishit@gmail.com',
  status: 'Seeking a technology internship',
  summary:
    'I’m a Computer Science undergraduate skilled in full-stack development with React, TypeScript, Java and REST APIs, backed by SQL databases and cloud fundamentals on Azure and AWS. I build secure, test-covered services and enterprise-style applications.',
}

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['JavaScript', 'TypeScript', 'Java', 'Python', 'SQL', 'C++', 'C'] },
  { group: 'Frontend', items: ['React', 'Next.js', 'React Native', 'HTML', 'CSS', 'Tailwind CSS'] },
  { group: 'Backend and APIs', items: ['Spring Boot', 'FastAPI', 'REST APIs', 'JWT Auth', 'RBAC'] },
  { group: 'Databases', items: ['MySQL', 'PostgreSQL', 'MongoDB'] },
  { group: 'Cloud and tools', items: ['Microsoft Azure', 'AWS', 'Docker', 'Git', 'GitHub', 'CI/CD'] },
  { group: 'CS fundamentals', items: ['DSA', 'OOP', 'System Design', 'Concurrency', 'Unit Testing'] },
]

export const experience = [
  {
    org: 'HackTheBox Club',
    role: 'Development Domain Admin',
    period: 'Sep 2025 – Present',
    points: [
      'Maintained and deployed the club website and team-based technical projects on Microsoft Azure.',
      'Collaborated using Git, including peer code reviews via GitHub pull requests.',
      'Ran recruitment interviews and screening for the web development domain.',
    ],
  },
  {
    org: 'CodeAlpha',
    role: 'Full Stack Development Intern',
    period: 'Aug 2026 – Sep 2026',
    points: [
      'Built full-stack web features under structured mentorship.',
      'Worked in an Agile workflow with mentors and peer developers, including peer code reviews.',
    ],
  },
]

export const education = [
  {
    school: 'SRM Institute of Science and Technology, Kattankulathur',
    detail: 'B.Tech, Computer Science and Engineering',
    period: '2024 – 2028 (expected)',
    score: 'CGPA 9.02',
  },
  {
    school: 'Arya Gurukul International School and Jr. College',
    detail: 'Class 12, HSC',
    period: '2022 – 2024',
    score: '75.5',
  },
  {
    school: 'New Horizon Scholars School',
    detail: 'Class 10, CBSE',
    period: '2016 – 2022',
    score: '89.2',
  },
]

export const certificates = [
  {
    name: 'AWS Certified Cloud Practitioner',
    note: 'Amazon Web Services',
    url: 'https://drive.google.com/file/d/1HCEPNwI83ZGxXp6QeeN1wiwtSd1pEAzw/view',
  },
  {
    name: 'Guidewire Hackathon',
    note: 'Certificate',
    url: 'https://drive.google.com/file/d/1qF0Q6jMfK7JV36a7fa7r7PbHAu6UcaE-/view',
  },
  {
    name: 'BNY Mellon – Spectrum Joint Certification Program',
    note: 'System design, design patterns, AI/ML fundamentals, DevSecOps',
    url: 'https://drive.google.com/file/d/1HUfmfw7kHxNdYpCV5MOZkf1gF0VpK5Z4/view',
  },
]

export interface Project {
  id: string
  name: string
  tagline: string
  category: string
  about: string
  features: { title: string; text: string }[]
  facts: { value: string; label: string }[]
  stack: string[]
  repo: string
  /** Shown when the work was shared */
  team?: string
  caseStudy: {
    problem: string
    hardest?: { title: string; text: string }
    result: string
    /** What the numbers don't show. Honest limits read better than silence. */
    limits?: string
  }
}

export const projects: Project[] = [
  {
    id: 'echotag',
    name: 'EchoTag',
    tagline: 'Read, search and question long recordings',
    category: 'Audio and AI',
    about:
      'Give EchoTag a lecture, meeting, podcast or video. It writes a timestamped transcript, works out who is speaking, splits the recording into chapters by topic and summarises each one. Then you can ask a question across everything you have recorded and jump to the second the answer was said.',
    features: [
      { title: 'Chapters by topic', text: 'Sentence embeddings find where the subject changes, so chapters follow the content and not the clock.' },
      { title: 'Asynchronous pipeline', text: 'FastAPI accepts uploads and returns a job ID. Celery and Redis workers run the ML stages and MongoDB stores the results.' },
      { title: 'Karaoke-style player', text: 'The transcript follows the audio as it plays, with filler-word and dead-air detection.' },
      { title: 'Web, mobile and API', text: 'A React website and an Expo app for iPhone and Android share one API and account.' },
    ],
    facts: [
      { value: '3×', label: 'faster than real time, on a laptop CPU' },
      { value: '7.3%', label: 'word error rate on a synthetic one-voice test' },
      { value: 'Local', label: 'speech models, no paid service needed' },
    ],
    stack: ['Python', 'FastAPI', 'Celery', 'Redis', 'MongoDB', 'faster-whisper', 'sentence-transformers', 'React', 'React Native', 'Docker'],
    repo: 'https://github.com/rishitasthana/EchoTag',
    caseStudy: {
      problem:
        'A two-hour recording can’t be skimmed or searched, and finding one sentence means dragging a slider back and forth. A plain transcript is only a wall of text.',
      hardest: {
        title: 'Finding where a topic changes',
        text: 'A fixed similarity limit cut focused lectures too rarely and rambling conversations too often. EchoTag compares the sentences on both sides of every gap and takes the limit from each recording’s own curve, so it adapts to how people actually talk.',
      },
      result:
        'A podcast of 2 hours 22 minutes was processed in 48 minutes on a laptop with no graphics card: 3,213 transcript lines, 52 chapters and two speakers told apart.',
      limits: 'The accuracy tests used computer voices without background noise, so real recordings will have more mistakes.',
    },
  },
  {
    id: 'rydex',
    name: 'Rydex',
    tagline: 'Parametric insurance for gig workers',
    category: 'Fintech and AI',
    about:
      'Rydex is an AI-powered parametric insurance platform for gig workers. It scores risk, spots anomalies and fraud rings, and pays out without a manual claim.',
    features: [
      { title: 'Risk and fraud models', text: 'Random Forest risk scoring, Isolation Forest anomaly detection and DBSCAN clustering for fraud rings.' },
      { title: 'Zero-touch payouts', text: 'A five-signal Authenticity Score decides each payout.' },
      { title: 'Secured and tested', text: 'JWT authentication and role-based access, with Pytest coverage of the risk and fraud endpoints.' },
    ],
    facts: [
      { value: '< 5 min', label: 'target time to payout' },
      { value: '5', label: 'signals in the Authenticity Score' },
      { value: '3', label: 'ML models working together' },
    ],
    stack: ['FastAPI', 'scikit-learn', 'PostgreSQL', 'Next.js', 'TypeScript'],
    repo: 'https://github.com/Sarthak-47/Rydex',
    team: 'Team project by five people',
    caseStudy: {
      problem:
        'Food delivery riders are paid by the day or week. Heavy rain, bad air, extreme heat or flooded roads take away their earning hours, and ordinary insurance doesn’t cover that loss.',
      hardest: {
        title: 'Paying fast without paying fraud',
        text: 'A payout with no claim form is easy to abuse. Five signals are combined into an Authenticity Score: high scores are approved at once, middling ones wait two hours, and low ones go to a person.',
      },
      result:
        'A working platform with a rider app, a core API and machine learning services. Weather, air quality and traffic are checked every minute, and a confirmed disruption starts the payout.',
      limits: 'It has not been piloted with real riders. The five-minute payout is a design target.',
    },
  },
  {
    id: 'deceptiscan',
    name: 'DeceptiScan',
    tagline: 'Catch dark patterns before you click Agree',
    category: 'Chrome extension',
    about:
      'DeceptiScan is a Chrome extension that detects manipulative dark patterns on loan, credit card and insurance sites, such as hidden fees, false urgency and confusing opt-outs, and warns people before they agree.',
    features: [
      { title: 'Reads the fine print', text: 'A Legal-BERT classifier labels terms such as buried fees and auto-renewal traps.' },
      { title: 'Looks at the page', text: 'A ResNet-50 classifier checks screenshots for pre-ticked consent and misleading buttons.' },
      { title: 'One risk score', text: 'Text and visual signals are fused into a score from 1 to 10, with a shareable report.' },
      { title: 'Private by design', text: 'Emails, cards and account numbers are masked before a scan is stored. Screenshots are not stored.' },
    ],
    facts: [
      { value: '1–10', label: 'risk score for every page' },
      { value: '2', label: 'models, for text and visuals' },
      { value: 'MV3', label: 'Chrome extension platform' },
    ],
    stack: ['Python', 'FastAPI', 'Legal-BERT', 'ResNet-50', 'JavaScript', 'React', 'MongoDB', 'Redis'],
    repo: 'https://github.com/rishitasthana/DeceptiScan',
    caseStudy: {
      problem:
        'Loan, credit card and insurance sites can bury fees, fake urgency and make it hard to say no. Most people only notice after they have agreed.',
      hardest: {
        title: 'One fair score from two models',
        text: 'The text and image models don’t always both run. Counting a missing screenshot as a low score made risky pages look safe, so the score now uses only the evidence that was actually checked.',
      },
      result:
        'A complete system: the Chrome extension, a FastAPI backend, an admin dashboard, community reports and shareable HTML and PDF reports, with 51 backend tests.',
      limits: 'The image model was trained on generated examples, so it still needs testing on real sites.',
    },
  },
  {
    id: 'recova',
    name: 'ReCova',
    tagline: 'The LLM proposes, the rules dispose',
    category: 'AI agents',
    about:
      'ReCova recovers failed subscription payments. An LLM agent investigates each failure with tools and proposes an action. A deterministic policy guard then allows it, repairs its timing or overrides it, and every step lands in an audit trail. It runs offline on simulated data.',
    features: [
      { title: 'Agent with a budget', text: 'Tool calling over payment history, customer segment, policy search and recovery probability, with a step cap.' },
      { title: 'Policy guard', text: 'Hard limits on retries, quiet hours and contact frequency that the model cannot bypass.' },
      { title: 'Cited decisions', text: 'Retrieval over policy clauses with stable IDs. Citations that do not exist are stripped and counted.' },
    ],
    facts: [
      { value: '0.854', label: 'ROC-AUC, recovery model on simulated data' },
      { value: '12 / 12', label: 'policy test queries with the right clause in the top 3' },
      { value: 'Offline', label: 'no gateway account or keys needed' },
    ],
    stack: ['Python', 'FastAPI', 'Streamlit', 'SQLite', 'RAG', 'Gradient boosting', 'Pytest'],
    repo: 'https://github.com/rishitasthana/Recova',
    caseStudy: {
      problem:
        'Subscription payments fail for many reasons, and retrying blindly annoys customers and wastes attempts. A language model can reason about each case, but it can’t be trusted with money unsupervised.',
      hardest: {
        title: 'The agent slipped past its own guard',
        text: 'Proposals without a retry time passed the check, then picked up a default time that broke the rules. The final action and its time are now checked together, just before anything runs.',
      },
      result:
        'On simulated data, the recovery model reached a ROC-AUC of 0.854 against 0.824 for a simple baseline, and policy search put the right clause in the top 3 for all 12 test questions.',
      limits: 'All data is simulated, and the comparison with a real language model hasn’t been run yet.',
    },
  },
]
