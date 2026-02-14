export const TECH_ICON_MAP = {
  "React": "react",
  "React.js": "react",
  "Redux Toolkit": "redux",
  "Tailwind CSS": "tailwindcss",
  "Firebase": "firebase",
  "OpenAI API": "openai",
  "TMDB API": "themoviedatabase",
  "YouTube API": "youtube",
  "Spring Boot": "springboot",
  "Kafka": "apachekafka",
  "MySQL": "mysql",
  "Docker": "docker",
  "Node.js": "nodedotjs",
  "Natural.js": "javascript",
  "Spotify API": "spotify",
  "Glassmorphism": "css",
  "WeatherAPI": "icloud"
};

export const SKILL_GROUPS = [
  { title: "Backend", items: ["Java", "Spring Boot", "Microservices", "Kafka", "Hibernate"] },
  { title: "Frontend", items: ["React.js", "Next.js", "Tailwind CSS"] },
  { title: "Data & Storage", items: ["PostgreSQL", "Redis"] },
  { title: "Cloud & Delivery", items: ["AWS", "Docker", "CI/CD", "System Design"] }
];

export const RESUME_DATA = {
  name: "Hari Chandra Prasad Rao",
  role: "Full Stack Engineer",
  tagline: "Architecting Resilient Systems & Intelligent Interfaces",
  contact: {
    email: "cheetiharichandra2@gmail.com",
    phone: "+91 7893939936",
    linkedin: "https://www.linkedin.com/in/harichandraprasad/",
    github: "https://github.com/Harichandra1",
    leetcode: "https://leetcode.com/u/Hari5423/"
  },
  skills: [
    "Java", "Spring Boot", "Microservices", "Kafka", "React.js", 
    "AWS", "Docker", "PostgreSQL", "Redis", "System Design", 
    "Tailwind CSS", "Next.js", "CI/CD", "Hibernate"
  ],
  experience: [
    {
      company: "BRC WEB",
      role: "Software Development Intern",
      period: "Feb 2025 - June 2025",
      description: "Built an AI-powered Pet Breed Recognition system. Integrated TensorFlow/Keras models with a Flask backend and React frontend. Enhanced UX with real-time predictions and low-confidence handling."
    },
    {
      company: "Manipal Institute of Technology",
      role: "B.Tech CSE",
      period: "2021 - 2025",
      description: "Specialized in Computer Science & Engineering. Core coursework in Algorithms, DBMS, and Operating Systems."
    }
  ],
  projects: [
    {
      title: "Netflix-GPT",
      category: "AI-Powered Streaming Discovery",
      tech: ["React.js", "Tailwind CSS", "Firebase", "OpenAI API", "TMDB API", "YouTube API", "Redux Toolkit"],
      description: "Built a Netflix clone with GPT-powered intelligent search for personalized movie discovery. Integrated TMDB metadata and YouTube trailers, added Firebase authentication and multilingual support (English, Hindi, Spanish), and optimized state/API flow to reduce redundant requests and improve speed by 30%.",
      link: "https://gptmoviesearch.netlify.app",
      githubLink: "",
      impactStat: "30% faster data flow",
      color: "from-red-600 to-orange-500",
      accent: "text-red-500",
      caseStudy: {
        subtitle: "Netflix-GPT — AI-Powered Streaming Discovery",
        overview: "Netflix-GPT combines a cinematic Netflix-like frontend with an AI discovery engine. Users can browse mainstream categories or switch to GPT search to find movies using natural-language prompts, then see mapped TMDB metadata in a familiar carousel-driven interface.",
        goal: "Build a responsive, authenticated streaming clone that solves content-choice paralysis using GPT-powered intent search.",
        role: [
          "Architected Redux Toolkit state with cache-first fetch behavior to avoid redundant TMDB calls.",
          "Built GPT search orchestration to convert free-text intent into actionable movie title queries.",
          "Implemented Firebase authentication with protected routes and persistent sessions.",
          "Created responsive Tailwind UI with hero trailer treatment and multilingual support."
        ],
        architecture: [
          "Feature-based React structure with dedicated slices for movies, config, user, and GPT results.",
          "Redux store as single source of truth for auth state, movie rails, and AI search data.",
          "Custom data hooks isolate side effects from UI components.",
          "GPT output is post-processed and mapped to TMDB results in parallel requests."
        ],
        modules: [
          {
            title: "GPT Intelligent Search",
            points: [
              "Accepts conversational prompts and requests a structured movie-title list from GPT.",
              "Runs parallel TMDB searches per title to fetch posters, ratings, and metadata.",
              "Renders AI results in the same card/rail patterns used by the browse experience."
            ]
          },
          {
            title: "Browse Experience",
            points: [
              "Hero section uses trailer-first presentation for immersion.",
              "Multiple movie categories with smooth, responsive horizontal rails.",
              "Unified UI treatment between regular discovery and AI-powered results."
            ]
          },
          {
            title: "Authentication and Access Control",
            points: [
              "Firebase authentication supports sign-in/sign-up with guarded routes.",
              "Session state is restored after refresh to keep browsing continuity."
            ]
          }
        ],
        performance: [
          "Memoized selectors and cache checks reduce duplicate API calls.",
          "Bundle-sensitive UI split keeps initial render responsive despite GPT/Firebase integrations.",
          "Optimized fetch sequencing improved perceived speed by approximately 30%."
        ],
        trustSignals: [
          "End-to-end ownership across product UX, state architecture, and API orchestration.",
          "Production-style auth and route protection using Firebase.",
          "Clear measurable performance gain with cache-first strategy.",
          "Multi-language support demonstrates accessibility and global user focus."
        ],
        closing: "This project demonstrates frontend system design, API orchestration, and applied AI product thinking in one production-style workflow."
      }
    },
    {
      title: "E-Wallet Microservices",
      category: "Fintech Architecture",
      tech: ["Spring Boot", "Kafka", "MySQL", "Docker"],
      description: "A digital wallet ecosystem designed for high throughput. Features asynchronous transaction processing via Kafka, reducing downtime by 30%. Implements secure RBAC with Spring Security.",
      link: "",
      githubLink: "https://github.com/Harichandra1/E-WALLET-MICROSERVICES_JBDL",
      impactStat: "30% downtime reduction",
      color: "from-blue-600 to-cyan-500",
      accent: "text-blue-500",
      caseStudy: {
        subtitle: "E-Wallet Microservices Backend",
        overview: "An event-driven digital wallet platform built as distributed microservices for user onboarding, wallet lifecycle, transactions, and notifications. The design prioritizes high throughput, fault isolation, and eventual consistency.",
        goal: "Replace tightly coupled payment workflows with independently scalable services connected by Kafka events.",
        role: [
          "Designed service boundaries for User, Wallet, Transaction, Notification, and shared utilities.",
          "Implemented asynchronous transaction choreography using Kafka topics and state transitions.",
          "Enforced ledger safety constraints with transactional balance updates and idempotency checks.",
          "Integrated security controls including BCrypt password hashing and service-level separation of duties."
        ],
        architecture: [
          "Database-per-service pattern with Spring Boot services running independently.",
          "Kafka-driven choreography saga for distributed transaction reliability.",
          "Transaction lifecycle flow: INITIATED -> PENDING -> SUCCESS or FAILED.",
          "Utils module for shared DTOs/enums/constants across service boundaries."
        ],
        modules: [
          {
            title: "User Service",
            points: [
              "Handles onboarding, profile data, and credential management.",
              "Publishes USER_CREATED events consumed by Wallet and Notification services."
            ]
          },
          {
            title: "Wallet Service",
            points: [
              "Acts as source of truth for balances and transfer validation.",
              "Applies atomic debit/credit operations with non-negative balance invariant."
            ]
          },
          {
            title: "Transaction Service",
            points: [
              "Creates transaction records with UUID idempotency keys.",
              "Finalizes status only after wallet update acknowledgements."
            ]
          },
          {
            title: "Notification Service",
            points: [
              "Consumes domain events and sends transactional emails via Mailtrap.",
              "Runs decoupled so notification failures never block payments."
            ]
          }
        ],
        performance: [
          "Asynchronous processing keeps synchronous API latency low under load.",
          "Indexed lookup paths on user and wallet identifiers improve query speed.",
          "Independent scaling strategy supports transaction spikes without global bottlenecks."
        ],
        trustSignals: [
          "Financial-domain design with ledger safety constraints and idempotency controls.",
          "Fault-isolated microservices reduce blast radius during partial outages.",
          "Asynchronous event choreography improves resilience and throughput.",
          "Security-first model with encrypted credentials and strict service boundaries."
        ],
        closing: "This system showcases enterprise microservices engineering for financial workflows with reliability, scalability, and strong consistency guarantees."
      }
    },
    {
      title: "Prompt Tunes",
      category: "AI & NLP",
      tech: ["Node.js", "React", "Natural.js", "Spotify API"],
      description: "Retro-themed music discovery engine. Uses Natural Language Processing (tokenization, stemming) to map user sentiments to Spotify tracks. Features a dynamic, mood-adaptive UI.",
      link: "",
      githubLink: "https://github.com/Harichandra1/PromptTunes",
      impactStat: "Intent-based music discovery",
      color: "from-purple-600 to-pink-500",
      accent: "text-purple-500",
      caseStudy: {
        subtitle: "PromptTunes — Natural-Language Music Discovery",
        overview: "PromptTunes lets users describe mood, context, or intent in plain language and instantly receive matching Spotify tracks. The experience blends NLP-based keyword extraction with a retro-styled music interface.",
        goal: "Create a conversational discovery layer for music playback where users search by feeling, not exact track names.",
        role: [
          "Built React + Node.js full-stack flow for input processing and music retrieval.",
          "Integrated Natural.js to tokenize and extract high-signal terms from prompts.",
          "Connected Spotify and Genius APIs for playback metadata and lyric experiences.",
          "Implemented favorites library and API auth handling with environment-based secrets."
        ],
        architecture: [
          "Frontend handles interaction patterns, playback views, and personal library UX.",
          "Backend broker handles NLP pre-processing and external API requests.",
          "Token-secured API flow keeps provider keys out of client runtime.",
          "Feature pages separated for search, home, and saved library experiences."
        ],
        modules: [
          {
            title: "Intent-to-Track Pipeline",
            points: [
              "Natural language prompt is cleaned, tokenized, and keyword-ranked.",
              "Ranked terms are transformed into Spotify search queries.",
              "Results are normalized for consistent rendering in cards and player widgets."
            ]
          },
          {
            title: "Lyrics and Favorites",
            points: [
              "Genius integration adds lyrics context for selected songs.",
              "Users can pin favorite tracks in a personal library view."
            ]
          }
        ],
        performance: [
          "Minimized repeated API lookups for already-fetched search contexts.",
          "Separation of UI and API concerns improved maintainability and iteration speed."
        ],
        trustSignals: [
          "Solid full-stack delivery across NLP processing, API integrations, and UI.",
          "Secure secret management via environment-based API auth handling.",
          "Feature layering supports rapid iteration without destabilizing core flows.",
          "Clear product thinking around mood-to-result relevance and usability."
        ],
        closing: "PromptTunes highlights product-oriented NLP usage with full-stack integration and distinct frontend identity."
      }
    },
    {
      title: "Weather Dashboard",
      category: "Data Visualization",
      tech: ["React", "Spring Boot", "Glassmorphism", "WeatherAPI"],
      description: "Real-time environmental monitoring dashboard. Features 3D visual effects, AI-driven insights, and a robust error-handling layer for API rate limits.",
      link: "",
      githubLink: "https://github.com/Harichandra1/weather-springboot",
      impactStat: "Reliable real-time weather UX",
      color: "from-emerald-600 to-teal-500",
      accent: "text-emerald-500",
      caseStudy: {
        subtitle: "Weather Forecast App — Full Stack Project",
        overview: "A real-time weather platform with Spring Boot backend APIs and React + Vite frontend. The app fetches live environmental data and presents it through a responsive interface with strong UX fallback behavior.",
        goal: "Deliver accurate weather insights with low-latency API handling, resilient error management, and cross-device visual clarity.",
        role: [
          "Engineered Spring Boot REST APIs, DTO/service/controller layers, and external weather API integration.",
          "Built responsive React UI with modern visual effects and intelligent fallback states.",
          "Implemented robust error handling for API failures and rate-limit scenarios.",
          "Structured data flow for current weather, key metrics, and forecast rendering."
        ],
        architecture: [
          "Client-server model with frontend fetch layer and backend weather aggregation services.",
          "Service abstraction for current conditions, forecast retrieval, and payload transformation.",
          "Cache-friendly design to reduce repeated third-party weather provider calls.",
          "Validation and centralized exception handling for reliable API behavior."
        ],
        modules: [
          {
            title: "Current Conditions and Forecast",
            points: [
              "Location-based search with live weather cards and metric panels.",
              "Forecast views for upcoming windows with visual condition indicators."
            ]
          },
          {
            title: "Reliability Layer",
            points: [
              "Input validation and fallback responses for invalid or unavailable locations.",
              "Rate-limit-aware error handling to preserve user trust during provider throttling."
            ]
          }
        ],
        performance: [
          "Caching and modular backend services reduce unnecessary provider requests.",
          "Responsive UI prioritizes smooth updates across desktop and mobile breakpoints."
        ],
        trustSignals: [
          "Balanced full-stack delivery with backend rigor and frontend UX quality.",
          "Rate-limit and fallback handling shows production reliability mindset.",
          "Modular service/controller/DTO design supports maintainability.",
          "Cross-device responsiveness reflects real-world product readiness."
        ],
        closing: "The project demonstrates strong full-stack execution, practical API orchestration, and production-oriented resilience patterns."
      }
    }
  ],
  certs: [
    "AWS Certified Cloud Practitioner",
    "Google Cybersecurity Professional",
    "Foundations of Software Testing (Leeds)"
  ]
};
