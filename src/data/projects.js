export const projects = [
  {
    id: 7,
    featured: true,
    category: 'fullstack',
    title: 'EquipLoop — Commercial Equipment Rental Marketplace',
    desc: 'Commercial machinery rental marketplace featuring equipment search & conflict checks, Stripe Checkout, role-based Customer/Owner/Admin Recharts dashboards, and Better-Auth automation.',
    tags: ['React.js', 'Node.js', 'MongoDB', 'Better-Auth', 'Stripe', 'Recharts'],
    image: '/images/equiploop.svg',
    placeholder: '/images/equiploop.svg',
    github: 'https://github.com/bdshroud/equiploop-client',
    live: 'https://equiploop-client.vercel.app/',
    detail: {
      badges: ['Featured Resume Project', 'Full Stack', '🟢 Live'],
      bigTitle: 'EquipLoop',
      bigSubtitle: 'Commercial Equipment Rental Marketplace',
      fullDesc:
        'A full-stack commercial machinery and equipment rental marketplace built with search & conflict-free booking, Stripe Checkout integration, role-based analytics dashboards, and automated rental lifecycle workflows.',
      overview:
        'EquipLoop connects equipment owners with commercial contractors through a reliable booking engine. It eliminates double-bookings with date-conflict validation, provides tailored dashboards for Customers, Owners, and Admins using Recharts visualizations, and automates rental completions and email alerts with Better-Auth.',
      features: [
        'Search & Booking: Machinery filters, date-conflict checks, and Stripe Checkout',
        'Dashboards: Role-based Customer, Owner, and Admin panels with Recharts analytics',
        'Auth & Automation: Better-Auth (JWT/OAuth), auto-completing rentals, and email alerts',
        'Responsive full-stack architecture deployed on Vercel with RESTful Node.js & MongoDB backend',
      ],
      challenges: [
        {
          title: 'Booking Conflict Prevention',
          desc: 'Preventing overlapping machinery reservations across concurrent customers by validating date intervals server-side before Stripe Checkout session creation.',
        },
        {
          title: 'Multi-Role Access Control',
          desc: 'Enforcing strict permissions across Customer, Owner, and Admin dashboards with Better-Auth JWT/OAuth sessions.',
        },
      ],
      improvements: [
        'Add GPS fleet telematics tracking for active heavy machinery rentals',
        'Introduce automated invoice PDF generation and damage inspection checklists',
      ],
      techStack: [
        { name: 'React.js', role: 'Frontend UI', iconClass: 'fab fa-react', iconColor: '#61dafb' },
        { name: 'Node.js & Express', role: 'RESTful API Backend', iconClass: 'fab fa-node-js', iconColor: '#339933' },
        { name: 'MongoDB & Mongoose', role: 'Database & Schemas', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
        { name: 'Better-Auth', role: 'JWT & OAuth Auth', iconClass: 'fas fa-shield-alt', iconColor: '#10b981' },
        { name: 'Stripe Checkout', role: 'Payment Processing', iconClass: 'fas fa-credit-card', iconColor: '#635bff' },
      ],
      info: {
        category: 'Full Stack Marketplace',
        status: '🟢 Live in Production',
        role: 'Full Stack Web Developer',
        deployment: 'Vercel',
      },
      otherProjects: [4, 5, 1],
    },
  },
  {
    id: 4,
    featured: true,
    category: 'fullstack',
    title: 'Shongjog Events — Grassroots Social Mobilization & Volunteer Platform',
    desc: 'Grassroots social mobilization and volunteer platform across 25+ areas with category/district/thana discovery, duplicate-proof compound-indexed registration, and an Organizer Hub.',
    tags: ['Next.js', 'React.js', 'Tailwind CSS', 'MongoDB', 'Better-Auth'],
    image: '/images/project4.png',
    placeholder: 'https://placehold.co/600x400/8b5cf6/ffffff?text=Shongjog+Events',
    github: 'https://github.com/bdshroud/shongjog-events-client',
    live: 'https://shongjog-events-client.vercel.app/',
    detail: {
      badges: ['Featured Resume Project', 'Full Stack', '🟢 Live'],
      bigTitle: 'Shongjog Events',
      bigSubtitle: 'Grassroots Social Mobilization & Volunteer Platform',
      fullDesc:
        'A community-driven social mobilization and volunteer coordination platform enabling citizens across 25+ areas to discover local drives, sign up with duplicate-proof registration, and manage live event rosters.',
      overview:
        'Shongjog Events centralizes grassroots social welfare initiatives across Bangladesh—allowing volunteers to filter drives by category, district, and thana while giving organizers an Organizer Hub with live countdowns and real-time volunteer rosters.',
      features: [
        'Local Discovery: Filter drives by category, district, and thana across 25+ areas',
        'Duplicate-Proof Registration: One-click volunteer signup enforced by compound database indexing',
        'Organizer Hub: Launch drives with live countdowns and real-time rosters',
        'Better-Auth authentication with JWT session sync and responsive Tailwind CSS UI',
      ],
      challenges: [
        {
          title: 'Volunteer Headcount Concurrency & Duplicate Signups',
          desc: 'Solved duplicate volunteer bookings during rapid clicks using a MongoDB compound index ({ eventId: 1, userEmail: 1 }) and guarded client states.',
        },
        {
          title: 'Session Hydration on Protected Routes',
          desc: 'Implemented anti-reload auth guards awaiting Better-Auth hydration to prevent premature redirects.',
        },
      ],
      improvements: [
        'Integrate SMS notifications for remote volunteers across districts',
        'Add interactive GIS map view for nearby drives',
      ],
      techStack: [
        { name: 'Next.js', role: 'Full Stack App Router', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg' },
        { name: 'React.js', role: 'Frontend UI', iconClass: 'fab fa-react', iconColor: '#61dafb' },
        { name: 'MongoDB & Mongoose', role: 'Compound Indexed DB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
        { name: 'Better-Auth', role: 'Authentication & Sessions', iconClass: 'fas fa-shield-alt', iconColor: '#a855f7' },
        { name: 'Tailwind CSS', role: 'Responsive Styling', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg' },
      ],
      info: {
        category: 'Full Stack Web Platform',
        status: '🟢 Live in Production',
        role: 'Full Stack Web Developer',
        deployment: 'Vercel',
      },
      otherProjects: [7, 5, 3],
    },
  },
  {
    id: 5,
    featured: true,
    category: 'fullstack',
    title: 'Bazar Dor — Real-Time Commodity Market Price Tracker',
    desc: 'Real-time commodity market price tracker featuring a live scrolling price ticker for daily staples, daily top price hike/drop trend analytics, and comparison across 8 food categories.',
    tags: ['React.js', 'Tailwind CSS', 'RESTful APIs', 'Vercel'],
    image: '/images/project5.png',
    placeholder: 'https://placehold.co/600x400/dd6b20/ffffff?text=Bazar+Dor',
    github: 'https://github.com/bdshroud/bazardorbdaily',
    live: 'https://bazardorbdaily.vercel.app/',
    detail: {
      badges: ['Featured Resume Project', 'Web App', '🟢 Live'],
      bigTitle: 'Bazar Dor',
      bigSubtitle: 'Real-Time Commodity Market Price Tracker',
      fullDesc:
        'A transparent daily commodity price monitoring platform built for Bangladeshi consumers to track live staple prices, inspect percentage hikes and drops, and compare unit prices across 8 food categories.',
      overview:
        'Bazar Dor surfaces live market pricing data through a scrolling price ticker, highlights daily top gainers and drops with percentage trend indicators, and provides clean category navigation across 8 essential food categories.',
      features: [
        'Live Ticker: Real-time scrolling price updates for daily staples',
        'Trend Analytics: Highlights daily top price hikes and drops with percentage changes',
        'Market Navigation: Filter and compare unit prices across 8 food categories',
        'Fast, mobile-friendly responsive interface deployed on Vercel',
      ],
      challenges: [
        {
          title: 'Readable Price Comparisons on Mobile',
          desc: 'Structured unit pricing and percentage change badges into scannable cards that stay fast on mobile networks.',
        },
        {
          title: 'Smooth Ticker Rendering',
          desc: 'Engineered GPU-accelerated continuous scrolling ticker updates without layout thrashing.',
        },
      ],
      improvements: [
        'Add historical 30-day price trend charts per commodity',
        'Add district-level retail vs. wholesale market toggles',
      ],
      techStack: [
        { name: 'React.js', role: 'Interactive Frontend', iconClass: 'fab fa-react', iconColor: '#61dafb' },
        { name: 'Tailwind CSS', role: 'Responsive Layout & UI', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg' },
        { name: 'RESTful APIs', role: 'Live Commodity Data', iconClass: 'fas fa-network-wired', iconColor: '#10b981' },
        { name: 'Vercel', role: 'Edge Deployment', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg' },
      ],
      info: {
        category: 'Market Analytics Web App',
        status: '🟢 Live in Production',
        role: 'Full Stack Web Developer',
        deployment: 'Vercel',
      },
      otherProjects: [7, 4, 1],
    },
  },
  {
    id: 1,
    featured: false,
    category: 'fullstack',
    title: 'Wanderlust — Travel Platform',
    desc: 'A full-stack travel booking platform with real-time listings, user authentication, and Vercel deployment.',
    tags: ['React.js', 'Node.js', 'Express.js', 'Vercel'],
    image: '/images/project1.png',
    placeholder: 'https://placehold.co/600x400/6c63ff/ffffff?text=Wanderlust',
    github: 'https://github.com/bdshroud/b14-wanderlust-client',
    live: 'https://wanderlust-client-live.vercel.app',
    detail: {
      badges: ['Full Stack', '🟢 Live'],
      bigTitle: 'Wanderlust',
      bigSubtitle: 'Travel & Destination Platform',
      fullDesc: 'A complete travel booking and discovery platform featuring dynamic accommodation listings, verified user authentication, and availability checking.',
      overview: 'Wanderlust unifies destination discovery, dynamic filtering, user reviews, and booking into a responsive React interface backed by a Node.js & Express API.',
      features: [
        'Dynamic listing exploration with geolocation and price filters',
        'Secure JWT-based authentication system',
        'Interactive booking calendar and user reservation dashboard',
      ],
      challenges: [
        {
          title: 'Booking Concurrency',
          desc: 'Resolved simultaneous reservation conflicts using atomic database checks.',
        },
      ],
      improvements: [
        'Add multi-currency support and payment webhook reconciliation',
      ],
      techStack: [
        { name: 'React.js', role: 'Frontend UI', iconClass: 'fab fa-react', iconColor: '#61dafb' },
        { name: 'Node.js', role: 'Backend Runtime', iconClass: 'fab fa-node-js', iconColor: '#339933' },
        { name: 'Express.js', role: 'REST API', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg' },
        { name: 'Vercel', role: 'Deployment', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg' },
      ],
      info: {
        category: 'Full Stack Web App',
        status: '🟢 Live in Production',
        role: 'Full Stack Web Developer',
      },
      otherProjects: [7, 4, 5],
    },
  },
  {
    id: 2,
    featured: false,
    category: 'frontend',
    title: 'DevStack — Developer Hub',
    desc: 'An interactive web app built with React and Tailwind CSS to explore modern technologies and assemble custom developer tech stacks.',
    tags: ['React.js', 'Tailwind CSS', 'Context API'],
    image: '/images/project2.png',
    placeholder: 'https://placehold.co/600x400/f56565/ffffff?text=DevStack',
    github: 'https://github.com/bdshroud/devstack',
    live: 'https://silver-capybara-67135d.netlify.app/',
    detail: {
      badges: ['Frontend', '🟢 Live'],
      bigTitle: 'DevStack',
      bigSubtitle: 'Interactive Developer Architecture Hub',
      fullDesc: 'An interactive technology discovery and stack comparison platform.',
      overview: 'Allows developers to explore frameworks, compare options, and export customized stack configurations.',
      features: [
        'Interactive stack builder across Frontend, Backend, and Database layers',
        'Instant faceted search and compatibility checks',
      ],
      challenges: [
        {
          title: 'Fast Client Filtering',
          desc: 'Used memoized state selectors for instant filtering across categories.',
        },
      ],
      improvements: [
        'Add GitHub profile stack export',
      ],
      techStack: [
        { name: 'React.js', role: 'Component Architecture', iconClass: 'fab fa-react', iconColor: '#61dafb' },
        { name: 'Tailwind CSS', role: 'Styling', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg' },
      ],
      info: {
        category: 'Developer Tool',
        status: '🟢 Live in Production',
        role: 'Frontend Developer',
      },
      otherProjects: [7, 4, 5],
    },
  },
  {
    id: 3,
    featured: false,
    category: 'fullstack',
    title: 'News24 — News App',
    desc: 'A real-time news aggregation platform built with Next.js, React.js, MongoDB, and Better-Auth featuring category filtering and search.',
    tags: ['Next.js', 'React.js', 'MongoDB', 'Better-Auth'],
    image: '/images/project3.png',
    placeholder: 'https://placehold.co/600x400/48bb78/ffffff?text=News24',
    github: 'https://github.com/bdshroud/News24',
    live: 'https://bangla-news-24.vercel.app',
    detail: {
      badges: ['Full Stack', '🟢 Live'],
      bigTitle: 'News24',
      bigSubtitle: 'Real-Time News Aggregation App',
      fullDesc: 'A fast, distraction-free news reader built with Next.js, React, MongoDB, and Better-Auth.',
      overview: 'Streams headlines across categories with instant keyword search and user bookmarking.',
      features: [
        'Multi-category feed aggregation and debounced search',
        'User authentication and saved bookmarks via Better-Auth and MongoDB',
      ],
      challenges: [
        {
          title: 'Feed Normalization',
          desc: 'Normalized varied API payloads into a clean editorial grid.',
        },
      ],
      improvements: [
        'Add offline reading support',
      ],
      techStack: [
        { name: 'Next.js', role: 'Full Stack Framework', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg' },
        { name: 'MongoDB', role: 'Database', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
        { name: 'Better-Auth', role: 'Authentication', iconClass: 'fas fa-shield-alt', iconColor: '#48bb78' },
      ],
      info: {
        category: 'Full Stack Web App',
        status: '🟢 Live in Production',
        role: 'Full Stack Web Developer',
      },
      otherProjects: [7, 4, 5],
    },
  },
];
