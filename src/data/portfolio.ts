export const PROFILE = {
  name: 'Agung Maulana',
  role: 'Software Engineer',
  focus: 'Mobile and web · backend · Go · TypeScript',
  location: 'Jepara, Central Java, Indonesia',
  timezone: 'WIB (UTC+7)',
  availability: 'Available for project collaboration',
  avatarUrl: '/IMG_Agung%20Maulana%20Malik.png',
}

export const EDUCATION = {
  institution: 'Universitas Siber Muhammadiyah',
  program: 'Information Technology',
  period: 'Sep 2023 – Present',
  description: 'An online university offering flexible, technology-based education grounded in Muhammadiyah values.',
}

export const SOCIAL_LINKS = [
  { name: 'GitHub', url: 'https://github.com/rust142' },
  { name: 'LinkedIn', url: 'https://linkedin.com/in/agung-maulana-1b63a1237' },
  { name: 'X', url: 'https://twitter.com/__rustdev' },
]

export const ABOUT_SUMMARY = [
  'My background spans mobile and web development, building user-focused software for enterprise and operational systems.',
  'My current focus is backend engineering with Go and TypeScript, system performance, and efficient development workflows.',
]

type WorkHistoryRole = {
  role: string
  period: string
  employmentType: string
  workMode?: string
  location?: string
  summary: string
  skills?: string[]
}

type WorkHistoryCompany = {
  company: string
  duration: string
  location?: string
  roles: WorkHistoryRole[]
}

export const WORK_HISTORY: WorkHistoryCompany[] = [
  {
    company: 'Asta Bridger',
    duration: '1 yr 1 mo',
    roles: [
      {
        role: 'Software Engineer',
        period: 'Dec 2025 – Present',
        employmentType: 'Freelance',
        workMode: 'Hybrid',
        summary:
          'Shaped early product architecture with the co-founder, built Next.js features, and introduced coding standards that reduced technical debt by 25%. Helped accelerate delivery by 15%.',
        skills: ['Next.js', 'SaaS'],
      },
    ],
  },
  {
    company: 'RS PKU Muhammadiyah Mayong',
    duration: '3 yrs 3 mos',
    location: 'Jepara, Central Java, Indonesia · On-site',
    roles: [
      {
        role: 'Software Engineer',
        period: 'Oct 2023 – Present',
        employmentType: 'Full-time',
        summary:
          'Built and improved hospital applications, streamlined team workflows, and maintained vendor systems to support a 30% efficiency gain and 25% less downtime.',
        skills: ['Python', 'SvelteKit'],
      },
    ],
  },
  {
    company: 'Theme62',
    duration: '5 mos',
    roles: [
      {
        role: 'Web Developer',
        period: 'Oct 2023 – Feb 2024',
        employmentType: 'Freelance',
        workMode: 'Remote',
        summary:
          'Built a responsive admin dashboard and SEO-focused landing page, integrated the Blogger API, and added PayPal and Xendit payments.',
        skills: ['SvelteKit', 'TypeScript'],
      },
      {
        role: 'Web Designer',
        period: 'Oct 2023',
        employmentType: 'Freelance',
        location: 'Kudus, Central Java, Indonesia',
        summary: 'Designed the UI theme for the Theme62 Blogger blog using Figma.',
        skills: ['Figma'],
      },
    ],
  },
  {
    company: 'Platka Software Digital',
    duration: '1 yr',
    location: 'Kudus, Central Java, Indonesia',
    roles: [
      {
        role: 'Web Developer',
        period: 'Mar 2023 – Aug 2023',
        employmentType: 'Full-time',
        workMode: 'Remote',
        summary: 'Built a Next.js dashboard for employee task management in the power-plant sector.',
        skills: ['Next.js', 'Node.js'],
      },
      {
        role: 'Mobile Developer',
        period: 'Sep 2022 – Aug 2023',
        employmentType: 'Freelance',
        workMode: 'Hybrid',
        summary:
          'Developed a Flutter app for a charcoal briquette factory to track production, inventory, and orders, improving operational efficiency by 30%.',
        skills: ['GetX', 'Flutter'],
      },
    ],
  },
  {
    company: 'PT. Fintek Digital Nusantara',
    duration: '1 yr 6 mos',
    location: 'Pati, Central Java, Indonesia',
    roles: [
      {
        role: 'Mobile Developer',
        period: 'Jun 2021 – Aug 2022',
        employmentType: 'Full-time',
        workMode: 'On-site',
        summary:
          'Developed mobile and web features for Payuni; optimized app performance, cutting load times by 20% and improving user engagement.',
        skills: ['Flutter', 'Dart'],
      },
      {
        role: 'Frontend Web Developer',
        period: 'Mar 2021 – Jun 2021',
        employmentType: 'Internship',
        summary: 'Built frontend features in React.js and TypeScript during a four-month internship.',
        skills: ['React.js', 'TypeScript'],
      },
    ],
  },
]

export const STACK_CATEGORIES = [
  {
    title: 'Languages & runtimes',
    items: ['Go', 'TypeScript', 'JavaScript', 'Node.js', 'Bun', 'Python', 'Dart'],
  },
  {
    title: 'Frontend & mobile',
    items: ['Next.js', 'React', 'SvelteKit', 'Tailwind', 'Flutter'],
  },
  {
    title: 'Databases & infrastructure',
    items: ['MySQL', 'SQLite', 'SQL Server', 'Docker'],
  },
  {
    title: 'Developer tools',
    items: ['Git', 'Geeto CLI', 'GitHub CLI', 'GitLab CLI', 'Visual Studio Code', 'Warp', 'Android Studio'],
  },
  {
    title: 'AI tools',
    items: ['Clopen', 'Codex', 'ChatGPT'],
  },
  {
    title: 'Design tools',
    items: ['Figma'],
  },
]

type Project = {
  name: string
  period: string
  category: 'Applications' | 'Web development'
  cover?: { src: string; alt?: string }
  gallery?: { src: string; alt?: string }[]
  description: string
  stack?: string[]
  projectUrl?: string
  repoUrl?: string
  relatedTo?: string
  contributor?: string
}

export const PROJECTS: Project[] = [
  {
    name: 'E-Pasien',
    period: 'Oct 2026 – Present',
    category: 'Web development',
    projectUrl: 'https://pasien.pkumayong.com/',
    description:
      `E-Pasien is a web-based patient portal designed to simplify access to healthcare services at RS PKU Muhammadiyah Mayong. The platform serves as a centralized digital gateway that connects patients with hospital services, making healthcare information and administrative processes more accessible and convenient.\n\nThe platform enables patients to register online, monitor queues, access medical records, view examination results, and obtain information about hospital services. By digitizing patient service workflows, E-Pasien reduces administrative complexity, enhances information accessibility, and supports the hospital’s digital transformation in improving operational efficiency and overall patient experience.`,
    relatedTo: 'RS PKU Muhammadiyah Mayong',
  },
  {
    name: 'IMPACT Talks 2026',
    period: '2026',
    category: 'Web development',
    projectUrl: 'https://sibermu-impact-talks.vercel.app/',
    description:
      'A website for Universitas Siber Muhammadiyah’s community outreach program, presenting a three-part educational webinar series, speakers, publications, and a collaborative book.',
    relatedTo: 'Universitas Siber Muhammadiyah',
  },
  {
    name: 'Go Family',
    period: 'Jun 2026 – Present',
    category: 'Applications',
    description:
      `Go Family is a family finance app that brings everyday money management into one place. Families can track income and expenses, manage budgets and accounts, set savings goals, and keep tabs on debts and assets.\n\nThe app also includes a financial calendar, invoice management, currency conversion, and gold market information. Together, these tools help families stay on top of their finances and make day-to-day money decisions with greater clarity.`,
  },
  {
    name: 'Geeto CLI',
    period: 'Jan 2026 – Present',
    category: 'Applications',
    gallery: [{
      src: '/project-geeto.jpg',
      alt: 'Geeto CLI terminal interface for Git workflow automation',
    }],
    description:
      `Geeto CLI is a developer productivity tool designed to standardize branching and commit workflows through an interactive command-line interface. The tool analyzes code differences to generate structured branch names and commit messages, guiding developers from branch creation to merging into the development environment.\n\nIntegrated with AI capabilities and task management platforms, the CLI can associate branches with related cards and generate task-oriented workflows to support efficient and focused coding sessions. By automating routine version-control steps, Geeto CLI reduces friction, enforces consistency, and improves collaboration across development teams.`,
    stack: ['Bun'],
    repoUrl: 'https://github.com/IDNCraft/geeto',
  },
  {
    name: 'Agent Sync',
    period: '2026 – Present',
    category: 'Applications',
    gallery: [{
      src: '/project-agent-sync.jpg',
      alt: 'Agent Sync dashboard for managing AI agent settings',
    }],
    description:
      'A local-first workspace for managing AI-agent instructions, skills, plugins, MCP servers, and sessions across providers.',
    stack: ['React', 'TypeScript', 'Vite', 'Bun'],
    repoUrl: 'https://github.com/IDNCraft/agent-sync',
  },
  {
    name: 'qmon',
    period: '2026 – Present',
    category: 'Applications',
    gallery: [{
      src: '/project-qmon.jpg',
      alt: 'Qmon quota dashboard running in a terminal',
    }],
    description:
      'Monitor AI-provider quotas through a terminal dashboard, mobile app, and background API daemon.',
    stack: ['Go', 'Flutter', 'TypeScript'],
    repoUrl: 'https://github.com/IDNCraft/qmon',
  },
  {
    name: 'SahamLens',
    period: '2026 – Present',
    category: 'Web development',
    gallery: [{
      src: '/project-sahamlens.jpg',
      alt: 'SahamLens web app for reviewing stock data and analysis',
    }],
    description:
      'Parses Stockbit snapshots into structured fundamental analysis and historical comparisons.',
    stack: ['React', 'TypeScript', 'Vite', 'Bun'],
    repoUrl: 'https://github.com/IDNCraft/SahamLens',
  },
  {
    name: 'Bookwae',
    period: 'Nov 2025 – Present',
    category: 'Web development',
    projectUrl: 'https://bookwae.com',
    description:
      `BookWae is a booking management application designed to simplify reservation processes for small and medium enterprises (SMEs). The name combines the English word “Book” with the Javanese expression “Wae,” meaning “just,” representing the idea of “just book it.”\n\nThe platform enables businesses to manage customer bookings, organize schedules, and streamline service coordination through a centralized system. By digitizing reservation workflows, the application enhances accessibility, reduces manual handling, and supports SMEs in improving operational efficiency and customer experience.`,
    stack: ['Next.js'],
    relatedTo: 'Asta Bridger',
  },
  {
    name: 'TTE Sertisign',
    period: 'Jun 2025 – Aug 2025',
    category: 'Web development',
    description:
      `TTE Sertisign is a system enhancement that incorporates electronic signature functionality into a medical record system using a certified digital signing service. This integration enables authorized users to digitally sign required documents, supporting claim submission workflows without manual processing by the casemix unit.\n\nBy automating authentication and document validation, the solution improves efficiency, reduces administrative overhead, and ensures secure, traceable documentation within healthcare operations.`,
    stack: ['AdonisJS'],
    relatedTo: 'RS PKU Muhammadiyah Mayong',
  },
  {
    name: 'SIM Mutu',
    period: 'May 2025 – Present',
    category: 'Web development',
    description:
      `SIM Mutu is an information system designed to support structured management and monitoring of quality indicators. The application allows users to input indicator data, visualize performance through graphical dashboards, and generate analytical reports for specific time ranges such as 3 to 6 months.\n\nBy providing data-driven monitoring and measurable reporting, the system facilitates performance evaluation, decision-making, and continuous quality improvement through organized and accessible documentation.`,
    stack: ['AdonisJS', 'React.js'],
    relatedTo: 'RS PKU Muhammadiyah Mayong',
  },
  {
    name: 'Theme62',
    period: 'Oct 2024 – Feb 2025',
    category: 'Web development',
    description:
      `Theme62 is a digital product designed to simplify the creation and customization of Blogger templates inspired by modern web standards. The generator enables users to configure layout elements, metadata, navigation, and plugin-based features without manual coding, producing ready-to-use themes for different blogging needs.\n\nBuilt with performance and usability in mind, the generated templates emphasize responsiveness, SEO optimization, and fast loading, providing bloggers with professional-grade themes distributed as a commercial product.`,
    stack: ['SvelteKit'],
    relatedTo: 'RS PKU Muhammadiyah Mayong',
    contributor: 'Arga',
  },
  {
    name: 'E-Office',
    period: 'Feb 2024 – Present',
    category: 'Web development',
    description:
      `E-Office is a digital office management application designed to streamline administrative processes through centralized document handling. The system supports the creation, organization, and tracking of unit documents, organizational records, general documents, incoming and outgoing correspondence, and meeting minutes.\n\nBy digitizing routine office workflows, the application helps improve efficiency, reduce manual paperwork, and maintain structured, accessible documentation for everyday operations.`,
    stack: ['SvelteKit'],
    relatedTo: 'RS PKU Muhammadiyah Mayong',
  },
  {
    name: 'WPN Production',
    period: 'Sep 2022 – Aug 2023',
    category: 'Applications',
    description:
      `WPN Production is a system designed to support the management and monitoring of charcoal production workflows. The application facilitates recording production data, tracking processing stages, managing inventory of raw materials and outputs, and organizing operational documentation within a centralized platform.\n\nBy digitizing production activities, the system enhances traceability, improves operational efficiency, and provides structured insights that assist in planning, reporting, and decision-making across the production lifecycle.`,
    stack: ['Flutter'],
    relatedTo: 'Platka Software Digital',
    contributor: 'Rudi',
  },
  {
    name: 'Payuni',
    period: 'Mar 2021 – Aug 2022',
    category: 'Applications',
    projectUrl: 'https://loket.payuni.co.id',
    description:
      `Payuni is a Payment Point Online Bank (PPOB) application designed to facilitate digital transactions through an integrated platform. The system enables users to perform bill payments and top-ups, manage transaction records, and monitor financial activity in a structured and accessible environment.\n\nBy centralizing payment services and automating transaction processing, the application improves efficiency, enhances user convenience, and provides reliable documentation for operational and financial tracking.`,
    stack: ['Flutter', 'React.js'],
    relatedTo: 'PT. Fintek Digital Nusantara',
  },
]

export const USES_SECTIONS = [
  {
    category: 'Hardware',
    items: [
      { label: 'Primary machine', value: 'MacBook Air M4' },
      { label: 'Desk', value: 'Electric standing desk' },
      { label: 'Display', value: 'Samsung 24-inch monitor' },
      { label: 'Keyboard', value: 'Keychron K2 V2' },
    ],
  },
  {
    category: 'Software & environment',
    items: [
      { label: 'Editor', value: 'Visual Studio Code' },
      { label: 'Browser', value: 'Google Chrome' },
      { label: 'Terminal', value: 'Warp' },
      { label: 'AI tools', value: 'Clopen · Codex · ChatGPT' },
      { label: 'Development', value: 'Bun · Go · Flutter (FVM) · Docker' },
      { label: 'Design', value: 'Figma' },
    ],
  },
]
