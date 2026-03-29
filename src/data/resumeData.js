// Project thumbnails: stable HTTPS URLs (Unsplash — OK to hotlink per their guidelines).
// Avoid pasting Google Image Search URLs; they are often temporary and unreliable.

export const personalDetails = {
  name: 'Konika Jain',
  location: 'Jaipur, Rajasthan',
  email: 'konikajain1572001@gmail.com',
  phone: '+91 8432816001',
  linkedInUrl: 'https://www.linkedin.com/in/konika-jain-384379209/',
  linkedInLabel: 'LinkedIn',
  profileSummary:
    'Front End Developer with 2.8 years of experience building responsive, scalable web and desktop applications using React.js. Proven ability to create clean UI/UX designs, implement complex logic, and manage state across real-time dashboards and business-critical systems. Skilled in Context API, Redux, and state management.',
};

export const skills = [
  {
    title: 'Scripting Languages',
    items: ['JavaScript'],
  },
  {
    title: 'Frontend',
    items: ['React.js', 'HTML', 'CSS', 'Tailwind CSS', 'Next.js', 'Electron.js', 'Bootstrap', 'Material-UI'],
  },
  {
    title: 'State Management',
    items: ['Redux', 'Context API'],
  },
  {
    title: 'Version Control & Tools',
    items: ['Git', 'Bitbucket', 'Jira', 'Azure'],
  },
  {
    title: 'Operating Systems',
    items: ['Windows', 'Linux'],
  },
];

export const experience = [
  {
    company: 'Exackt Tecfleeters Pvt. Ltd.',
    role: 'Front End Developer',
    location: 'Jaipur, RJ',
    period: 'January 2025 – Present',
    techStack: 'React.js, Redux, Next.js, Tailwind CSS, Context API, Electron.js, Node.js, SQLite',
    highlights: [
      'Implemented lazy loading for product images and catalog data to improve initial load performance and reduce unnecessary network requests.',
      'Built paginated listing UIs with React for e-commerce products, articles, and inventory records — supporting dynamic page size and client-side navigation.',
      'Designed and managed complex state with Redux (normalized store, selectors, async thunks) and Context API across role-based dashboards and multi-step workflows.',
      'Implemented JWT-based authentication with login/signup flows, session persistence, protected routes, and token-based API authorization headers.',
      'Integrated REST APIs for product catalogue, cart, order management, payments, and invoicing; handled loading states, error boundaries, and response normalization.',
      'Built reusable, compound React components (data tables, filter bars, modal forms, progress gauges) consumed across e-commerce, HRM, and inventory modules.',
      'Implemented role-based access control (RBAC) with dynamic route protection and conditional UI rendering for Admin, Employee, and Lab roles.',
      'Used debouncing on search inputs and memoization (useMemo, useCallback) to reduce re-renders and optimize filter-heavy catalogue and HR dashboard screens.',
      'Utilized Git and Bitbucket for version control and code reviews.',
      'Optimized performance with lazy-loading of components and assets.',
      'Collaborated with the design team to implement an intuitive UI/UX.',
      'Worked on integration with external APIs to fetch dynamic data.',
    ],
  },
  {
    company: 'Extern Labs Pvt. Ltd.',
    role: 'Front End Developer',
    location: 'Jaipur, RJ',
    period: 'January 2022 – September 2023',
    techStack: 'React.js, Redux, React Router, Bootstrap, JavaScript, JWT',
    highlights: [
      'Implemented client-side pagination for article and product listings, managing page state in React and rendering correct data slices from a JSON store.',
      'Applied lazy loading techniques to defer non-critical assets and component bundles, improving page load time for the e-commerce shopping interface.',
      'Managed global application state with Redux for cart, filters, and user session; structured reducers and actions for predictable state updates.',
      'Implemented React Router for multi-page navigation with protected routes that redirect unauthenticated users to the login screen.',
      'Built JWT authentication with secure token storage, auto-injected Authorization headers on API calls, and logout to clear session state.',
      'Created reusable UI components with Bootstrap and Font Awesome, ensuring visual consistency and responsive layouts across mobile and desktop viewports.',
      'Implemented full CRUD operations for blog articles and comments with in-place editing, form validation, and persistent JSON-based storage.',
      'Handled controlled form inputs, field-level validation, and error messaging for login, signup, and article creation flows.',
    ],
  },
];

export const projects = [
  {
    name: 'Aastha (E-Commerce Website)',
    techStack: 'React.js, Redux, Tailwind CSS',
    imageAlt: 'Jewellery e-commerce website',
    imageSrc:
      'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=800&q=80',
    points: ['Advanced search, sorting, and filtering by jewellery attributes.', 'Secure authentication and end-to-end order and payment flow.', 'Admin and lab dashboards for purity testing tracking.'],
  },
  {
    name: 'Fusion (Human Resource Management Tool)',
    techStack: 'React.js, Next.js, Tailwind CSS, Context API',
    imageAlt: 'HR management dashboard',
    imageSrc:
      'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=800&q=80',
    points: ['Role-based HRM UI with secure session handling.', 'Real-time analytics dashboard (punch-ins, leaves, regularization).', 'Punch tracker with animated 8hr/9hr/24hr progress gauges.'],
  },
  {
    name: 'IMS APP (Inventory Management System)',
    techStack: 'React.js, Tailwind CSS, Node.js, Electron.js, SQLite, Context API',
    imageAlt: 'Inventory management system',
    imageSrc:
      'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=800&q=80',
    points: ['Desktop inventory management with real-time stock updates.', 'Ledger system with credit/debit tracking and running balances.', 'Validated transactions preventing simultaneous stock in/out.'],
  },
  {
    name: 'Mart-Ecommerce',
    techStack: 'React.js, Bootstrap, JavaScript',
    imageAlt: 'Online shopping app',
    imageSrc:
      'https://images.unsplash.com/photo-1661956602116-aa6865609028?auto=format&fit=crop&w=800&q=80',
    points: ['Responsive shopping UI with React across screen sizes.', 'Redux-based state management for performance.', 'Reusable Bootstrap UI components for consistent design.'],
  },
  {
    name: 'Blog-Post App',
    techStack: 'React.js, Bootstrap',
    imageAlt: 'Blog post application',
    imageSrc:
      'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=800&q=80',
    points: ['Login/signup and full article CRUD with persistent storage.', 'Paginated listing with routing, validation, and consistency checks.', 'JWT authentication with protected routes and token verification.'],
  },
];

export const education = {
  college: 'Poornima College of Engineering',
  university: 'RTU Jaipur, Rajasthan',
  degree: 'B.Tech - Electronics & Communication',
  period: '2018 - 2022',
};

