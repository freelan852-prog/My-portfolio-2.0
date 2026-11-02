export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: string;
  status: string;
  domain: string;
  liveUrl: string;
  image: string;
  technologies: string[];
  featured?: boolean;
  highlights: string[];
  client: string;
  year: string;
}

export interface Service {
  id: string;
  number: string;
  icon: string;
  title: string;
  description: string;
  features: string[];
}

export interface ProcessStage {
  number: string;
  label: string;
  title: string;
  description: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const PORTFOLIO_DATA = {
  profile: {
    name: "Jeet Dutta",
    studio: "JEETX STUDIO",
    role: "Founder & Creative Technologist",
    eyebrow: "INDEPENDENT WEB DESIGNER & DEVELOPER",
    headline: "I build digital experiences that help businesses grow.",
    subhead:
      "I design and develop modern, responsive websites that help businesses establish their digital presence, build credibility and turn visitors into potential customers.",
    photo: "/profile-photo.jpeg",
    fallbackPhoto: "/assets/aistudio/MY_photo_f5bb9dbc.jpeg",
    location: "Kolkata, India · Working Worldwide",
    availability: "Available for Select Projects",
    year: "DIR / 2026",
    email: "freelancing852@gmail.com",
    phone: "+91 8918323655",
    whatsappNumber: "918918323655",
    whatsappUrl: "https://wa.me/918918323655",
    getWhatsAppUrl: (customText?: string) => {
      const defaultText = "Hi Jeet! I saw your portfolio and would like to discuss a website project.";
      return `https://wa.me/918918323655?text=${encodeURIComponent(customText || defaultText)}`;
    },
    telUrl: "tel:+918918323655",
    aboutStory: [
      "I'm Jeet Dutta, an independent web designer and developer passionate about creating modern digital experiences.",
      "I enjoy combining thoughtful design with functional development to help businesses communicate better online. Every brand has a story, but far too many get lost behind clunky templates and generic stock layouts.",
      "My focus is simple: understand the business, create an experience that represents its identity, and build a website that works beautifully across devices."
    ],
    credo: "DESIGN MINDFUL. DEVELOPMENT FOCUSED. BUSINESS ORIENTED.",
    credoSub: "Building websites that don't just exist, but actively elevate your business presence."
  },

  philosophy: {
    tag: "01 / THE PHILOSOPHY",
    heading: "Good websites don't just look beautiful. They make businesses easier to trust.",
    description:
      "I help businesses transform their ideas into functional digital experiences through thoughtful design, modern development and reliable execution.",
    pillars: [
      {
        number: "01",
        title: "STRATEGY",
        description: "Understanding business goals, market audience, and clear conversion requirements."
      },
      {
        number: "02",
        title: "UI/UX DESIGN",
        description: "Creating intuitive, accessible, and visually captivating interfaces on every viewport."
      },
      {
        number: "03",
        title: "WEB DEVELOPMENT",
        description: "Building responsive, fast, and engineered web apps utilizing contemporary frameworks."
      },
      {
        number: "04",
        title: "LAUNCH & SUPPORT",
        description: "Deploying, domain orchestration, rigorous QA, and dedicated post-launch guidance."
      }
    ]
  },

  projects: [
    {
      id: "clean-can-crew",
      title: "CLEAN CAN CREW",
      tagline: "Commercial & residential trash can sanitization and deep cleaning platform with instant sanitization scope calculator and WhatsApp booking.",
      category: "SANITIZATION & PROPERTY SERVICES",
      status: "LIVE PRODUCTION",
      domain: "clean-can-crew-shg8.vercel.app",
      liveUrl: "https://clean-can-crew-shg8.vercel.app",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuA_TULbqHDW7T-4TqS592TGFdaHph7xpo25XwttMsyOAJKN7HeW1zis9UI8RKlMoD7jd-i-zt2FvSHfOhCDqS48lOTOTf-yCs4bTOBJDRwLtcXSveVh0VV4ubNz7Ozg_8_E5fnCkPc6oFaXUp2JRI3lhO-jmIg5OirxjlVvIPbEk6RrneUxUawguRWJWQ4zxoJ1sH9vVf1yfGAboJffgFr_S2lWJtCyqSQuyGneWQ",
      technologies: ["Next.js", "Tailwind CSS", "Interactive Calculator", "WhatsApp Dispatch"],
      featured: true,
      client: "Clean Can Crew LLC",
      year: "2026",
      highlights: [
        "Dynamic multi-tier trash can sanitization calculator",
        "Direct WhatsApp dispatch integration with pre-filled service quote",
        "100/100 Mobile Performance and Core Web Vitals score",
        "Bespoke interactive service frequency toggle"
      ]
    },
    {
      id: "brute-force-gym",
      title: "BRUTE FORCE GYM",
      tagline: "High-energy powerlifting and conditioning facility platform featuring instant WhatsApp trial booking and frictionless training session scheduling.",
      category: "FITNESS & PERFORMANCE",
      status: "LIVE PRODUCTION",
      domain: "brute-force-gym.vercel.app",
      liveUrl: "https://brute-force-gym.vercel.app/",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDFoftQGIKEpLmRQ4JgDBo74lB5tiYQJMv-8SO3m8ClJsi4mEWMo2WHW72XFcHT1VDCkDtzibAA7XbwffXM3PM0aSpPCn4EawmuEfJJ4MIm7th5daoFfQt2IlEkhzMCdhXRPNXFK3E1Th2aNJWb697tqY0gEe751yWpDX4DYLVajIM8xqc0U6Iza2CnLT8qPiDJZWO2YT42WSuTNYhksNy1qxQXJtEfRL65ucC3cA",
      technologies: ["Next.js", "Tailwind CSS", "Headless CMS", "Trial Booking Engine"],
      featured: false,
      client: "Brute Force Athletics",
      year: "2026",
      highlights: [
        "Dark brutalist athletic visual branding",
        "One-click WhatsApp trial session reservations",
        "Interactive trainer roster and training program selector",
        "Zero-layout-shift responsive video and hero presentation"
      ]
    },
    {
      id: "parampara-rasoi",
      title: "PARAMPARA RASOI",
      tagline: "Authentic Deccan & South Indian culinary heritage website featuring interactive visual menu, table reservations, and digital ordering pipeline.",
      category: "HOSPITALITY & DINING",
      status: "LIVE PRODUCTION",
      domain: "restaurant-business-c3dk.vercel.app",
      liveUrl: "https://restaurant-business-c3dk.vercel.app/",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAWp3EciGZyKt52ufSLQO3DG4ZqDBKd-3PrNiQ5-72z9sVF3o_EdwReEKiofoTbbp3HqzqUm7U-gleinpwsD4xy62SjFcRHXOdsLH86EePb7kmlOXDt1L8JLWcsMvI-jh8Uv_sFLFzkY2N1TqBVweQ7zuCct14BcfSEgFnPk4ZpSTlGOgcFBFF1v08p1kD3_95Vcg1sD4BV0qbn4h4UYzPow-z8iTADD_ygbXAkng",
      technologies: ["React", "Tailwind CSS", "Digital Menu Engine", "Table Booking"],
      featured: false,
      client: "Parampara Hospitality",
      year: "2026",
      highlights: [
        "Interactive dietary-tagged visual food and beverage menu",
        "Instant table booking pipeline connected to WhatsApp",
        "Rich culinary storytelling and heritage gallery",
        "Smooth touch interactions for mobile diners"
      ]
    }
  ] as Project[],

  services: [
    {
      id: "business_website",
      number: "01",
      icon: "web",
      title: "BUSINESS WEBSITE DEVELOPMENT",
      description: "Tailored comprehensive multi-page websites for growing businesses, ensuring strong presentation and accessible service catalogs.",
      features: [
        "Multi-page bespoke architecture",
        "Mobile-first responsive execution",
        "Contact forms & WhatsApp integration",
        "Basic SEO foundations & meta setup"
      ]
    },
    {
      id: "landing_page",
      number: "02",
      icon: "ads_click",
      title: "LANDING PAGE DEVELOPMENT",
      description: "High-impact, conversion-focused single-page experiences built specifically to capture interest, generate leads and convert campaign traffic.",
      features: [
        "Conversion-optimized content hierarchy",
        "High-converting call-to-actions",
        "Instant lead capture form mechanisms",
        "Google Analytics & tracking integration"
      ]
    },
    {
      id: "redesign",
      number: "03",
      icon: "refresh",
      title: "WEBSITE REDESIGN",
      description: "Modernizing outdated websites into refined, high-performance interfaces that communicate credibility and elevate your brand image.",
      features: [
        "Modern UI/UX audit & transformation",
        "Fully responsive cross-device facelift",
        "Streamlined navigation & hierarchy",
        "Speed optimization & clean code refactor"
      ]
    },
    {
      id: "maintenance",
      number: "04",
      icon: "build",
      title: "WEBSITE MAINTENANCE & SUPPORT",
      description: "Ongoing peace of mind so your website stays secure, current, bug-free, and always aligned with evolving company milestones.",
      features: [
        "Scheduled copy & asset updates",
        "Bug patches & cross-browser fixes",
        "Minor visual & layout improvements",
        "Agreed-upon direct post-launch assistance"
      ]
    }
  ] as Service[],

  process: [
    {
      number: "STAGE 01",
      label: "01",
      title: "DISCOVER",
      description: "Understanding your business, target audience, core objectives, and project requirements through focused questions."
    },
    {
      number: "STAGE 02",
      label: "02",
      title: "STRATEGIZE",
      description: "Planning the website structure, information architecture, user journeys and creative artistic direction before design begins."
    },
    {
      number: "STAGE 03",
      label: "03",
      title: "DESIGN",
      description: "Creating high-fidelity UI prototypes, responsive component kits, typography hierarchies, and intentional interactions."
    },
    {
      number: "STAGE 04",
      label: "04",
      title: "DEVELOP",
      description: "Translating design into clean, semantic code, hooking up forms, ensuring snappy load performance, and testing cross-browser."
    },
    {
      number: "STAGE 05",
      label: "05",
      title: "LAUNCH",
      description: "Deploying production builds, connecting domains, performing DNS records verification, and completing handover documentation."
    }
  ] as ProcessStage[],

  toolkit: [
    {
      category: "DESIGN & UX",
      description: "Crafting tactile, clear interfaces from blank frames to interactive designs.",
      skills: ["Figma", "UI/UX Design", "Responsive Design", "Wireframing", "Visual Hierarchy"]
    },
    {
      category: "FRONTEND",
      description: "Building performant, lightweight client code tailored for fast loading.",
      skills: ["HTML / CSS", "JavaScript", "React", "Next.js", "Tailwind CSS"]
    },
    {
      category: "BACKEND & DB",
      description: "Handling dynamic schemas, server actions and contact dispatch pipelines.",
      skills: ["Node.js", "Express.js", "MongoDB", "Supabase"]
    },
    {
      category: "DEPLOYMENT",
      description: "Production hosting configurations, continuous delivery, and domain records.",
      skills: ["Git / GitHub", "Vercel", "Hostinger", "REST APIs"]
    }
  ],

  trustCards: [
    {
      number: "01",
      title: "DIRECT COMMUNICATION",
      description: "You communicate directly with the person designing and developing your website—no account managers or middlemen."
    },
    {
      number: "02",
      title: "CLEAR PROJECT SCOPE",
      description: "Deliverables, requirements and timelines are discussed before development begins so there are zero surprises."
    },
    {
      number: "03",
      title: "QUALITY-FOCUSED",
      description: "Responsive design, functional testing and meticulous attention to detail are an integral part of every phase."
    },
    {
      number: "04",
      title: "RELIABLE HANDOVER",
      description: "Receive full ownership of agreed deliverables, website access credentials, and necessary operational guides."
    }
  ],

  checklist: [
    "Clear project proposal",
    "Agreed scope and pricing",
    "Regular progress updates",
    "Review before launch",
    "Deployment assistance",
    "Defined post-launch support"
  ],

  faq: [
    {
      id: "faq-1",
      question: "How much does a website cost?",
      answer: "Website pricing depends on the scope of the project, including the number of pages, custom features, design complexity, and specific integrations needed. I offer clear, upfront proposals tailored to your requirements so there are no surprise fees."
    },
    {
      id: "faq-2",
      question: "How long does it take to develop a website?",
      answer: "Typically, a focused landing page takes 1 to 2 weeks, while a multi-page business website generally takes 2 to 4 weeks depending on how quickly content, feedback, and assets are shared."
    },
    {
      id: "faq-3",
      question: "Will my website work on mobile devices?",
      answer: "Yes, absolutely. Every website I build is created mobile-first, ensuring smooth layouts, quick tap targets, legible typography, and fast performance across smartphones, tablets, laptops, and ultra-wide screens."
    },
    {
      id: "faq-4",
      question: "Can you integrate WhatsApp and contact forms?",
      answer: "Yes. Direct WhatsApp chat triggers and customized contact forms routed straight to your company email inbox are integrated standard to ensure visitors can get in touch effortlessly."
    },
    {
      id: "faq-5",
      question: "Will I be able to manage my website after delivery?",
      answer: "Yes. Depending on your project requirements, I can integrate an intuitive CMS (Content Management System) or provide straightforward instructions on updating copy, imagery, and products without writing code."
    },
    {
      id: "faq-6",
      question: "Do you provide maintenance after launch?",
      answer: "Yes. Every project includes a defined post-launch support window to resolve any initial inquiries. Ongoing monthly maintenance packages are also available for continuous support, updates, and improvements."
    }
  ] as FAQItem[]
};
