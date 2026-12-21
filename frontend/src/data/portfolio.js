import profileImg from '../assets/images/profile.jpg';
import cricketImg from '../assets/images/project-img/cricketImg.png';
import gameImg from '../assets/images/project-img/game.png';
import gameSellingImg from '../assets/images/project-img/gameselling.png';
import movieImg from '../assets/images/project-img/movie.png';
import nithishMakeupImg from '../assets/images/project-img/nithishMakeupImg.png';
import portfolioImg from '../assets/images/project-img/portfolio.png';
import shoppingImg from '../assets/images/project-img/shopping.png';
import weatherImg from '../assets/images/project-img/weather.png';
import whatsappImg from '../assets/images/project-img/whatapp.png';

export const personalInfo = {
  name: 'Gunasekar',
  lastName: 'D',
  fullName: 'Gunasekar D',
  avatar: profileImg,
  user: 'gunasekar',
  host: 'portfolio',
  prompt: 'gunasekar@portfolio:~$',
  title: 'Full Stack Developer',
  headline: 'Full Stack Developer focused on building scalable, secure and user-friendly web applications.',
  bio: `Full Stack Developer with hands-on production experience building MERN Stack and Django applications. Experienced in developing RESTful APIs, JWT-based authentication, role-based authorization, MongoDB data modeling, and real-time applications using Socket.IO. Skilled in deploying containerized applications on Linux VPS environments using Docker and building responsive user interfaces with React and Tailwind CSS.`,
  location: 'Bengaluru, Karnataka, India',
  email: 'gunasekar0223@gmail.com',
  phone: '+91 9486436037',
  resumeUrl: '/resume/Gunasekar_Resume.pdf',
  certificateUrl: '/certificate/Gunasekar_intern_certificate.pdf',
  social: {
    github: 'https://github.com/guna0223',
    linkedin: 'https://www.linkedin.com/in/gunasekar0223/',
    whatsapp: 'https://wa.me/919486436037',
    email: 'mailto:gunasekar0223@gmail.com',
  },
};

export const skillsTree = {
  frontend: [
    'React',
    'JavaScript',
    'HTML5',
    'CSS3',
    'Tailwind CSS',
  ],
  backend: [
    'Node.js',
    'Express.js',
    'Python',
    'Django',
    'REST APIs',
  ],
  database: [
    'MongoDB',
    'MySQL',
    'SQL',
  ],
  tools: [
    'Git',
    'GitHub',
    'Docker',
    'Linux',
    'VS Code',
  ],
};

export const projects = [
  {
    id: '01',
    slug: 'safety-equipment-store',
    name: 'safety-equipment-store/',
    title: 'Safety Equipment Store',
    subtitle: 'MERN E-commerce Platform',
    category: 'MERN Stack',
    image: shoppingImg,
    description:
      'A full-stack industrial safety gear store featuring product catalog browsing, cart operations, secure authentication, and order workflows.',
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Cloudinary'],
    features: [
      'Authentication',
      'Admin dashboard',
      'Product management',
      'Cloudinary image storage',
      'Cart',
      'Orders',
    ],
    github: 'https://github.com/guna0223/React-Ecommerce',
    link: 'https://react-ecommerce-fxed.vercel.app/',
  },
  {
    id: '02',
    slug: 'badigemane-property-rental',
    name: 'badigemane-property-rental/',
    title: 'Badigemane — Property Rental Platform',
    subtitle: 'Full Stack Property Rental Application',
    category: 'MERN Stack',
    image: portfolioImg,
    description:
      'Production-grade property rental platform with paginated search, location and price filtering, JWT multi-role authorization, and Dockerized deployment on Linux VPS.',
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Docker', 'Linux'],
    features: [
      'REST API endpoints with MongoDB data models',
      'Location and price-based property search',
      'JWT authentication & role-based access',
      'Paginated search results',
      'Containerized Docker deployment on Linux VPS',
    ],
    github: 'https://github.com/guna0223',
    link: 'https://badigemane.com/',
  },
  {
    id: '03',
    slug: 'cricket-tournament-manager',
    name: 'cricket-tournament-manager/',
    title: 'Cricket Tournament Manager',
    subtitle: 'Real-Time Tournament & Scoring Platform',
    category: 'MERN + WebSockets',
    image: cricketImg,
    description:
      'Full-stack live cricket scoring web app featuring real-time ball-by-ball updates via Socket.IO, innings history, points table calculation, and branded PDF generation.',
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'PDFKit'],
    features: [
      'Real-time ball-by-ball WebSocket updates',
      'Over history and innings lifecycle management',
      'Automated tournament points table and standings',
      'Branded sponsor and match PDF report generation',
      'Admin modal scoring controls',
    ],
    github: 'https://github.com/guna0223',
    link: 'https://pcc-pungampatti.vercel.app/',
  },
  {
    id: '04',
    slug: 'django-game-store',
    name: 'django-game-store/',
    title: 'Game Store — Django E-Commerce',
    subtitle: 'Full-Stack Django Platform',
    category: 'Django / Python',
    image: gameSellingImg,
    description:
      'Full-stack web application built with Python and Django. Features user authentication, product catalog, cart system, checkout flow, and Django Admin inventory management.',
    stack: ['Django', 'Python', 'PostgreSQL', 'HTML5', 'CSS3'],
    features: [
      'User authentication and session security',
      'Comprehensive product catalog management',
      'Cart and order processing workflows',
      'Django ORM with OOP model methods',
      'Secure CSRF-protected forms',
    ],
    github: 'https://github.com/guna0223/Django-Game',
    link: 'https://django-game-4ifu.onrender.com/',
  },
  {
    id: '05',
    slug: 'retro-game-vault',
    name: 'retro-game-vault/',
    title: 'Retro Game Vault',
    subtitle: 'WebAssembly Arcade Emulation',
    category: 'React / WebAssembly',
    image: gameImg,
    description:
      'Classic arcade gaming platform running retro ROMs via EmulatorJS and WebAssembly. Provides high-performance in-browser emulation and save states.',
    stack: ['React', 'EmulatorJS', 'WebAssembly', 'JavaScript', 'CSS3'],
    features: [
      'EmulatorJS runtime engine integration',
      'Multiple game ROM catalog support',
      'In-browser save and load states',
      'Zero-lag keyboard input handling',
    ],
    github: 'https://github.com/guna0223/retro-game',
    link: 'https://retro-game-three.vercel.app/',
  },
  {
    id: '06',
    slug: 'nithish-makeover-artistry',
    name: 'nithish-makeover-artistry/',
    title: 'Nithish MakeOver Artistry',
    subtitle: 'Client Showcase & Booking Application',
    category: 'Client Project',
    image: nithishMakeupImg,
    description:
      'Production website built for a makeup artist. Includes responsive lookbook galleries, service catalogues, client testimonials, and direct booking inquiries.',
    stack: ['React', 'JavaScript', 'CSS3', 'Vercel'],
    features: [
      'High-performance image gallery layout',
      'Detailed services and bridal packages',
      'Client testimonial showcase',
      'Direct contact and booking form',
    ],
    github: 'https://github.com/guna0223',
    link: 'https://nithish-makeup.vercel.app/',
  },
  {
    id: '07',
    slug: 'movie-explorer',
    name: 'movie-explorer/',
    title: 'Movie Explorer',
    subtitle: 'React & TMDB REST Integration',
    category: 'React Application',
    image: movieImg,
    description:
      'Feature-packed movie discovery portal powered by the TMDB REST API. Offers real-time search, cast and crew details, trailer embeds, and watchlist management.',
    stack: ['React', 'TMDB API', 'Context API', 'CSS3'],
    features: [
      'Real-time query search and debounced requests',
      'Trending and genre-based movie listings',
      'Detailed modal/page with trailers and reviews',
      'Local storage watchlist synchronization',
    ],
    github: 'https://github.com/guna0223/movie-project',
    link: 'https://movie-project-omega-tawny.vercel.app/',
  },
  {
    id: '08',
    slug: 'weather-dashboard',
    name: 'weather-dashboard/',
    title: 'Weather Dashboard',
    subtitle: 'Geolocation Forecast Tool',
    category: 'Frontend Tool',
    image: weatherImg,
    description:
      'Interactive weather dashboard with real-time location forecasting via Geolocation API and OpenWeather API, 7-day outlook, and atmospheric metrics.',
    stack: ['JavaScript', 'OpenWeather API', 'Chart.js', 'CSS3'],
    features: [
      'Automatic geolocation lookup',
      '7-day weather predictions',
      'Humidity, wind, UV index, and pressure gauges',
      'Historical weather charts with Chart.js',
    ],
    github: 'https://github.com/guna0223/weather-dashbord',
    link: 'https://weather-dashbord-seven.vercel.app/',
  },
  {
    id: '09',
    slug: 'whatsapp-ui-clone',
    name: 'whatsapp-ui-clone/',
    title: 'WhatsApp UI Clone',
    subtitle: 'Responsive Web Interface',
    category: 'Frontend Architecture',
    image: whatsappImg,
    description:
      'Responsive WhatsApp Web clone built with React. Replicates conversation lists, message bubbles, status indicators, and searchable sidebar contacts.',
    stack: ['React', 'JavaScript', 'CSS3', 'JSON'],
    features: [
      'Responsive dual-pane chat interface',
      'Instant message filtering and contact search',
      'Timestamp formatting and delivery status icons',
      'Clean modular component design',
    ],
    github: 'https://github.com/guna0223/whatsapp-ui',
    link: 'https://whatsapp-ui-ten.vercel.app/',
  },
];

export const experience = [
  {
    id: 'exp-01',
    period: 'March 2024 – June 2024',
    role: 'Full Stack Developer Intern',
    organization: 'Draptor Technologies',
    location: 'Bengaluru, India',
    status: 'COMPLETED',
    summary:
      'Worked as a Full Stack Developer Intern on live production MERN Stack applications (including badigemane.com), building RESTful APIs and managing containerized services.',
    points: [
      'Built production-grade MERN Stack web application with RESTful APIs serving real active users on a live platform.',
      'Designed and integrated 10+ REST API endpoints with MongoDB data models supporting location-based search, price filtering, and pagination.',
      'Implemented JWT-based authentication and role-based authorization for multi-role user workflows.',
      'Deployed production-ready applications on a Linux VPS using Docker and managed containerized services for reliable uptime.',
    ],
    certificateUrl: '/certificate/Gunasekar_intern_certificate.pdf',
    liveUrl: 'https://badigemane.com/',
  },
  {
    id: 'exp-02',
    period: '2024 – Present',
    role: 'Full-Stack Developer & Software Builder',
    organization: 'Self-Directed & Open Source',
    location: 'Bengaluru, India',
    status: 'ACTIVE',
    summary:
      'Engineering and deploying production-ready web applications using React, Node.js, Express, Python, Django, MongoDB, and modern Linux developer tooling.',
    points: [
      'Engineered real-time web applications with Socket.IO WebSockets and dynamic PDF reporting engines.',
      'Constructed full-stack Django e-commerce platforms with secure authentication, custom ORM methods, and PostgreSQL backends.',
      'Maintained 20+ public repositories on GitHub with clean code practices, semantic commits, and continuous deployment on Vercel and Render.',
    ],
    github: 'https://github.com/guna0223',
  },
];

export const education = [
  {
    id: 'edu-01',
    degree: 'B.Sc. in Computer Science',
    institution: 'Periyar University',
    location: 'Salem, Tamil Nadu',
    period: '2021 – 2024',
    grade: 'CGPA: 7.74 / 10',
    description:
      'Graduated with honors in Computer Science. Core coursework: Data Structures, Algorithms, Object-Oriented Programming, Database Management Systems, Operating Systems, Web Technologies.',
  },
  {
    id: 'edu-02',
    degree: 'Python Full Stack Development with Django',
    institution: 'IT Vedant',
    location: 'Professional Certification',
    period: '2024',
    grade: 'Certified',
    description:
      'Intensive professional certification program covering Python, Django Framework, RESTful API architecture, SQL/PostgreSQL databases, and full-stack deployment workflows.',
  },
];

export const contactInfo = {
  email: 'gunasekar0223@gmail.com',
  phone: '+91 9486436037',
  location: 'Bengaluru, Karnataka, India',
  availability: 'Available for Full-Time Roles',
  noticePeriod: 'Immediate / Ready to Deploy',
  social: {
    github: 'https://github.com/guna0223',
    linkedin: 'https://www.linkedin.com/in/gunasekar0223/',
    whatsapp: 'https://wa.me/919486436037',
    email: 'mailto:gunasekar0223@gmail.com',
  },
};
