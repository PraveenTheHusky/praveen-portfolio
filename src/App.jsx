import React, { useState, useEffect, useRef } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { track } from '@vercel/analytics';
import {
  Linkedin, Mail, Database, Cloud, Code2,
  Briefcase, Menu, X, MapPin,
  BrainCircuit, Layers, Bot,
  Copy, Check, Circle, Eye, Download, Award, GraduationCap, ExternalLink, Github, FolderGit2
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Overview' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'skills', label: 'Stack' },
  { id: 'education', label: 'Education' },
  { id: 'focus', label: 'Initiatives' },
];

const SKILLS = [
  {
    category: 'Programming & Query',
    icon: Code2,
    items: ['Python', 'PySpark', 'SQL', 'Scala', 'C#', 'Cypher'],
  },
  {
    category: 'Cloud & Lakehouse',
    icon: Cloud,
    items: ['Azure', 'Databricks', 'Databricks Genie', 'ADF', 'AWS', 'GCP', 'Delta Lake', 'Snowflake', 'Spark Structured Streaming', 'Kafka'],
  },
  {
    category: 'Storage & Graph',
    icon: Database,
    items: ['Neo4j', 'Cosmos DB', 'PostgreSQL', 'Synapse', 'ADLS Gen2'],
  },
  {
    category: 'DevOps & BI',
    icon: Layers,
    items: ['Docker', 'Git', 'Jenkins', 'Azure DevOps', 'Airflow', 'dbt', 'Unity Catalog', 'Power BI', 'Tableau'],
  },
];

const CERTIFICATIONS = [
  {
    name: 'Databricks Certified Data Engineer Associate',
    issuer: 'Databricks',
    date: 'Databricks Credential',
    link: 'https://credentials.databricks.com/380a0b41-3430-4f8d-ba59-0677fe396b73#acc.kPNgozCB',
  },
  {
    name: 'Microsoft Fabric Analytics Engineer (DP-600)',
    issuer: 'Microsoft',
    date: 'Sep 2024',
    link: 'https://learn.microsoft.com/en-us/users/praveenpandey-0937/credentials/c657fac9ff053837?ref=https%3A%2F%2Fwww.linkedin.com%2F',
  },
  {
    name: 'Microsoft Azure AI Fundamentals (AI-900)',
    issuer: 'Microsoft',
    date: 'Jan 2024',
    link: 'https://learn.microsoft.com/en-us/users/praveenpandey-0937/credentials/f5349a559570c8b6?ref=https%3A%2F%2Fwww.linkedin.com%2F',
  },
  {
    name: 'Neo4j Certified Professional',
    issuer: 'Neo4j',
    date: 'Aug 2023',
    link: 'https://neo4j.com/developer/credentials/',
  },
  {
    name: 'Deep Learning: Image Recognition',
    issuer: 'LinkedIn Learning',
    date: 'Jan 2021',
    link: 'https://www.linkedin.com/learning/paths/deep-learning-image-recognition',
  },
  {
    name: 'Deep Learning using PyTorch',
    issuer: 'Jovian',
    date: 'Jul 2020',
    link: '/joviancertificate.pdf',
  },
];

const EDUCATION = [
  {
    degree: 'Master of Science',
    major: 'IT Project Management',
    university: 'New England College',
    location: 'Henniker, NH',
    year: 'Current — 2026',
  },
  {
    degree: 'Master of Professional Science',
    major: 'Artificial Intelligence',
    university: 'Northeastern University',
    location: 'Boston, MA',
    year: '2021',
  },
  {
    degree: 'Bachelor of Technology',
    major: 'Computer Engineering',
    university: 'Mumbai University',
    location: 'India',
    year: '2019',
  },
];

const PROJECTS = [
  {
    title: 'AI-Assisted Transformation Development Workflow',
    context: 'Tata Consultancy Services • Kenvue',
    summary:
      'Built an AI-assisted transformation workflow in Databricks Genie covering Jira requirement analysis, source-to-target mapping, SQL/DDL generation, and DEV validation with reusable skills and human approval gates.',
    tags: ['Databricks Genie', 'Databricks', 'SQL', 'Workflow Automation'],
  },
  {
    title: 'Neo4j × Google Cloud GraphRAG Workshop',
    context: 'Neo4j × Google Cloud',
    summary:
      'Completed hands-on labs spanning Neo4j Aura on GCP, knowledge-graph exploration, Cypher, Neo4j Bloom, Gemini Enterprise document intelligence, Neo4j agents, and GraphRAG.',
    tags: ['Neo4j', 'Cypher', 'GCP', 'GraphRAG'],
  },
  {
    title: 'Image Text Extraction & Classification',
    context: 'Northeastern University',
    summary:
      'Extracted text from handwritten PNG forms by preprocessing images with OpenCV and benchmarking AWS Rekognition against pytesseract using AWS S3 and SageMaker.',
    tags: ['AWS', 'Python', 'SageMaker', 'OpenCV'],
  },
  {
    title: 'Autonomous Navigation System',
    context: 'Mumbai University',
    summary:
      'Built two independent systems: an indoor point-A-to-point-B autonomous drone and an indoor SLAM mapping system using Microsoft Kinect and Raspberry Pi.',
    tags: ['SLAM', 'Raspberry Pi', 'Microsoft Kinect'],
  },
];

const EXPERIENCES = [
  {
    company: 'Tata Consultancy Services | Kenvue',
    role: 'Senior Data Engineer',
    period: 'Mar 2022 — Present',
    location: 'Skillman, NJ',
    description: 'Leading the design and operation of cloud-scale distributed data platforms supporting analytics, demand forecasting, and AI/ML.',
    techStack: ['Databricks', 'Databricks Genie', 'Spark Structured Streaming', 'SQL', 'Azure', 'PySpark', 'Azure DevOps', 'CI/CD', 'Git', 'Neo4j', 'Cypher', 'ADF', 'Unity Catalog'],
    bullets: [
      'Architected end-to-end batch and Spark Structured Streaming pipelines on Databricks Lakehouse supporting demand forecasting, supply planning, MAPE/Bias forecast-accuracy metrics, and product segmentation.',
      'Delivered 40% lower batch data latency, 30% higher compute efficiency, and 25% faster query performance through partitioning, Spark tuning, and Delta optimizations.',
      'Built medallion-architecture SSOT datasets and versioned, feature- and embedding-ready data for BI, AI/ML, and RAG workflows while enforcing Unity Catalog lineage, QMS compliance, and audit readiness.',
      'Led large-scale Delta Lake and SAP data migrations into governed Azure cloud storage and delivered Neo4j/Cypher supply-chain graph proofs of concept.',
      'Implemented CI/CD pipelines across Git, Jenkins, Azure DevOps, and Docker with observability and automated testing, achieving 99.9% production reliability.',
    ],
  },
  {
    company: 'Northeastern University',
    role: 'Research Assistant',
    period: 'Dec 2019 — Dec 2021',
    location: 'Boston, MA',
    description: 'Developed ETL workflows and data processing pipelines for healthcare research datasets.',
    techStack: ['C#', 'Python', 'SQL', 'Power BI', 'Tableau'],
    bullets: [
      'Developed ETL workflows for healthcare datasets, accelerating reporting speed by 25%.',
      'Built Python-based workflows for multi-source time-series data processing.',
      'Designed SQL queries and BI dashboards (Power BI, Tableau), cutting analysis time by 30%.',
    ],
  },
];

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const dialogRef = useRef(null);

  // Progressive-enhancement scrollspy: native scroll-target-group + IntersectionObserver fallback
  useEffect(() => {
    const navLinks = Array.from(document.querySelectorAll('nav.primary-nav a[href^="#"]'));
    if (navLinks.length === 0) return;

    if (typeof CSS !== 'undefined' && CSS.supports('scroll-target-group: auto')) {
      const syncAriaCurrent = () => {
        const currentLink = document.querySelector('nav.primary-nav a:target-current');
        navLinks.forEach((link) => {
          if (link === currentLink) {
            link.setAttribute('aria-current', 'true');
          } else {
            link.removeAttribute('aria-current');
          }
        });
      };
      syncAriaCurrent();
      document.addEventListener('scrollend', syncAriaCurrent);
      return () => document.removeEventListener('scrollend', syncAriaCurrent);
    }

    const sections = Array.from(document.querySelectorAll('main section[id]'));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              const isActive = link.getAttribute('href') === `#${id}`;
              link.classList.toggle('target-current', isActive);
              if (isActive) {
                link.setAttribute('aria-current', 'true');
              } else {
                link.removeAttribute('aria-current');
              }
            });
          }
        });
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Safari fallback for <dialog closedby="any"> light-dismiss
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    let pressedOutside = false;
    const onPointerDown = (e) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e) => {
      if (pressedOutside && isOutside(e)) dialog.close();
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  const openContact = () => {
    dialogRef.current?.showModal();
  };

  const closeContact = () => {
    dialogRef.current?.close();
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('praveenpdy88@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const navItems = [
    { id: 'home', label: 'Overview' },
    { id: 'resume', label: 'Resume' },
    { id: 'experience', label: 'Experience' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'education', label: 'Education' },
    { id: 'skills', label: 'Stack' },
    { id: 'focus', label: 'Initiatives' },
  ];

  const skills = [
    {
      category: "Programming Languages",
      icon: <Code2 className="w-5 h-5" />,
      items: ["Python", "PySpark", "SQL", "Scala", "Spark", "Kafka"]
    },
    {
      category: "Infrastructure",
      icon: <Cloud className="w-5 h-5" />,
      items: ["Azure", "Databricks", "ADF", "AWS", "Delta Lake", "Snowflake"]
    },
    {
      category: "Storage",
      icon: <Database className="w-5 h-5" />,
      items: ["Neo4j", "Cosmos DB", "PostgreSQL", "Synapse", "ADLS Gen2"]
    },
    {
      category: "Operations",
      icon: <Layers className="w-5 h-5" />,
      items: ["Docker", "Git", "Jenkins", "Airflow", "dbt", "Unity Catalog"]
    }
  ];

  const certifications = [
    {
      name: "Microsoft Fabric Analytics Engineer (DP-600)",
      issuer: "Microsoft",
      date: "Sep 2024",
      link: "https://learn.microsoft.com/en-us/users/praveenpandey-0937/credentials/c657fac9ff053837?ref=https%3A%2F%2Fwww.linkedin.com%2F"
    },
    {
      name: "Microsoft Azure AI Fundamentals (AI-900)",
      issuer: "Microsoft",
      date: "Jan 2024",
      link: "https://learn.microsoft.com/en-us/users/praveenpandey-0937/credentials/f5349a559570c8b6?ref=https%3A%2F%2Fwww.linkedin.com%2F"
    },
    {
      name: "Neo4j Certified Professional",
      issuer: "Neo4j",
      date: "Aug 2023",
      link: "https://neo4j.com/developer/credentials/"
    },
    {
      name: "Deep Learning: Image Recognition",
      issuer: "LinkedIn Learning",
      date: "Jan 2021",
      link: "https://www.linkedin.com/learning/paths/deep-learning-image-recognition"
    },
    {
      name: "Deep Learning using PyTorch",
      issuer: "Jovian",
      date: "Jul 2020",
      link: "/joviancertificate.pdf"
    }
  ];

  const education = [
    {
      degree: "Master of Science",
      major: "IT Project Management",
      university: "New England College",
      location: "Henniker, NH",
      year: "Expected 2026"
    },
    {
      degree: "Master of Professional Science",
      major: "Artificial Intelligence",
      university: "Northeastern University",
      location: "Boston, MA",
      year: "2019 — 2021"
    },
    {
      degree: "Bachelor of Technology",
      major: "Computer Engineering",
      university: "Mumbai University",
      location: "India",
      year: "2015 — 2019"
    }
  ];

  const experiences = [
    {
      company: "Tata Consultancy Services | Kenvue",
      role: "Senior Data Engineer",
      period: "Mar 2022 — Present",
      location: "Skillman, NJ",
      description: "Leading the design and operation of cloud-scale distributed data platforms supporting analytics and AI/ML.",
      techStack: ["Databricks", "SQL", "Azure", "PySpark", "CI/CD", "Git", "Neo4j", "Data Modelling", "ADF", "Data Governance"],
      bullets: [
        "Combined ETL pipeline and Databricks architecture into one point",
        "Merged all performance optimizations (40% latency, 30% efficiency, 25% query improvement) into one point",
        "Consolidated migrations (Delta Lake + SAP) into one point",
        "Kept governance as standalone (critical topic)",
        "Combined POC and CI/CD achievements into one innovation point"
      ]
    },
    {
      company: "Northeastern University",
      role: "Research Assistant",
      period: "Dec 2019 — Dec 2021",
      location: "Boston, MA",
      description: "Developed ETL workflows and data processing pipelines for healthcare research datasets.",
      techStack: ["C#", "Python", "SQL", "Power BI", "Tableau"],
      bullets: [
        "Developed ETL workflows for healthcare datasets, accelerating reporting speed by 25%.",
        "Built Python-based workflows for multi-source time-series data processing.",
        "Designed SQL queries and BI dashboards (Power BI, Tableau), cutting analysis time by 30%."
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-700 selection:bg-blue-100 selection:text-blue-900 font-sans">

      {/* Native Contact Dialog */}
      <dialog
        ref={dialogRef}
        id="contact-dialog"
        closedby="any"
        aria-labelledby="contact-dialog-title"
        className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-slate-700 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 mb-6">
          <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 border border-blue-100 shrink-0">
            <Mail size={26} aria-hidden="true" />
          </div>
          <button
            type="button"
            onClick={closeContact}
            aria-label="Close contact dialog"
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center hover:bg-slate-100 rounded-xl transition-colors text-slate-500 hover:text-slate-900"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="mb-8">
          <h2 id="contact-dialog-title" className="text-2xl font-bold text-slate-900 tracking-tight">
            Contact Praveen Pandey
          </h2>
          <p className="text-slate-600 mt-2 text-base leading-relaxed">
            Open to Senior Data Engineering, Databricks Lakehouse, and GenAI platform roles.
          </p>
        </div>

        <div className="space-y-4">
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 overflow-hidden">
              <Mail size={18} className="text-slate-500 shrink-0" aria-hidden="true" />
              <span className="font-semibold text-slate-800 truncate text-sm">praveenpdy88@gmail.com</span>
            </div>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center hover:bg-white rounded-lg transition-colors text-slate-600 hover:text-blue-600 border border-transparent hover:border-slate-200"
            >
              {copied ? <Check size={18} className="text-emerald-600" aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
            </button>
          </div>
          <p role="status" aria-live="polite" className="text-xs font-medium text-emerald-700 min-h-[1rem]">
            {copied ? 'Email address copied to clipboard.' : ''}
          </p>

          <div className="grid grid-cols-2 gap-3 pt-1">
            <a
              href="mailto:praveenpdy88@gmail.com"
              className="min-h-[44px] inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-3 rounded-xl font-semibold text-sm hover:bg-blue-700 transition-colors active:scale-[0.98]"
            >
              <Mail size={18} aria-hidden="true" />
              <span>Send Email</span>
            </a>
            <a
              href="https://www.linkedin.com/in/praveenpdy/"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center justify-center gap-2 bg-white border border-slate-300 text-slate-800 px-4 py-3 rounded-xl font-semibold text-sm hover:bg-slate-50 transition-colors active:scale-[0.98]"
            >
              <Linkedin size={18} aria-hidden="true" />
              <span>Open LinkedIn</span>
            </a>
          </div>
        </div>
      </dialog>

      {/* Fixed Header & Primary Navigation */}
      <header className="fixed top-0 inset-x-0 bg-white z-50 border-b border-slate-200 h-20">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between gap-6">
          <a href="#home" className="flex items-center gap-3 group shrink-0">
            <div className="bg-blue-600 text-white p-2.5 rounded-xl transition-transform group-hover:scale-105">
              <BrainCircuit size={20} aria-hidden="true" />
            </div>
            <span className="font-bold text-lg tracking-tight text-slate-900">Praveen Pandey</span>
          </a>

          <nav aria-label="Primary" className="primary-nav hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="py-2 text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={openContact}
              className="hidden md:inline-flex min-h-[44px] items-center justify-center bg-slate-900 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-blue-600 transition-colors active:scale-[0.98]"
            >
              Contact Me
            </button>
            <button
              type="button"
              className="md:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-slate-900 rounded-xl border border-slate-200 hover:bg-slate-50"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-nav"
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {isMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav
            id="mobile-nav"
            aria-label="Mobile"
            className="md:hidden bg-white border-b border-slate-200 px-6 py-5 space-y-2 shadow-lg"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center min-h-[44px] text-base font-medium text-slate-700 hover:text-blue-600 py-2"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setIsMenuOpen(false);
                openContact();
              }}
              className="w-full min-h-[44px] bg-slate-900 text-white py-3 rounded-xl font-semibold text-sm mt-2"
            >
              Contact Me
            </button>
          </nav>
        )}
      </header>

      <main id="main-content">
        {/* Hero Section */}
        <section
          id="home"
          tabIndex={-1}
          className="min-h-[100svh] flex items-center pt-28 pb-16 px-6 bg-slate-50 scroll-mt-20"
        >
          <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7 space-y-7">
              <div className="inline-flex items-center gap-2.5 bg-blue-50 text-blue-800 px-4 py-2 rounded-full border border-blue-200">
                <span className="flex h-2 w-2 rounded-full bg-blue-600 motion-safe:animate-pulse" aria-hidden="true" />
                <span className="text-sm font-semibold">Senior Data Engineer • 4+ years experience</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-[1.08] tracking-tight">
                Data platforms and <span className="text-blue-600">GenAI pipelines</span> built for production scale.
              </h1>

              <p className="text-lg text-slate-600 max-w-2xl leading-relaxed">
                Architecting governed, SLA-driven lakehouses across Azure and AWS. Specializing in Databricks, PySpark, and enterprise RAG systems in New Jersey.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="/Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => track('Resume View', { action: 'view' })}
                  className="min-h-[44px] inline-flex items-center justify-center gap-2.5 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold text-sm hover:bg-blue-700 transition-colors active:scale-[0.98]"
                >
                  <Eye size={18} aria-hidden="true" />
                  <span>View Resume</span>
                </a>
                <a
                  href="/Resume.pdf"
                  download="Praveen_Pandey_Resume.pdf"
                  onClick={() => track('Resume Download', { action: 'download' })}
                  className="min-h-[44px] inline-flex items-center justify-center gap-2.5 px-6 py-3 bg-white border border-slate-300 text-slate-800 rounded-xl font-semibold text-sm hover:bg-slate-100 transition-colors active:scale-[0.98]"
                >
                  <Download size={18} aria-hidden="true" />
                  <span>Download PDF</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/praveenpdy/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Praveen Pandey on LinkedIn"
                  onClick={() => track('LinkedIn Click', { location: 'hero' })}
                  className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center bg-slate-900 text-white rounded-xl hover:bg-blue-600 transition-colors active:scale-[0.98]"
                >
                  <Linkedin size={20} aria-hidden="true" />
                </a>
                <a
                  href="https://github.com/PraveenTheHusky"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Praveen Pandey on GitHub"
                  onClick={() => track('GitHub Click', { location: 'hero' })}
                  className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center bg-slate-900 text-white rounded-xl hover:bg-slate-700 transition-colors active:scale-[0.98]"
                >
                  <Github size={20} aria-hidden="true" />
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-sm text-slate-600 font-medium">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={16} className="text-blue-600" aria-hidden="true" />
                  New Jersey, USA
                </span>
                <span>•</span>
                <span>Azure &amp; Databricks Lakehouse</span>
                <span>•</span>
                <span>M.S. AI, Northeastern University</span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-lg max-w-md mx-auto">
                <div className="aspect-[4/5] bg-slate-100 rounded-xl overflow-hidden group">
                  <img
                    src="/me.jpg"
                    alt="Portrait of Praveen Pandey"
                    width={864}
                    height={1184}
                    fetchPriority="high"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    onError={(e) => {
                      e.currentTarget.src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=crop&w=800&q=80';
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" tabIndex={-1} className="py-24 px-6 bg-white scroll-mt-20">
          <div className="max-w-7xl mx-auto">
            <div className="mb-16 max-w-2xl">
              <p className="text-sm font-semibold text-blue-600 mb-2">Work History</p>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
                Engineering experience
              </h2>
            </div>

            <div className="space-y-16">
              {EXPERIENCES.map((exp, idx) => (
                <div key={idx} className="grid md:grid-cols-12 gap-8 lg:gap-12 items-start">
                  <div className="md:col-span-4 space-y-2">
                    <p className="text-sm font-semibold text-blue-600">{exp.period}</p>
                    <h3 className="text-2xl font-bold text-slate-900 leading-snug">{exp.company}</h3>
                    <p className="text-slate-600 font-medium text-sm flex items-center gap-2">
                      <Briefcase size={16} className="text-slate-500" aria-hidden="true" />
                      <span>{exp.role} • {exp.location}</span>
                    </p>
                  </div>

                  <div className="md:col-span-8">
                    <div className="bg-slate-50 border border-slate-200 p-8 rounded-2xl">
                      <p className="text-slate-700 text-lg leading-relaxed border-l-4 border-blue-200 pl-5 mb-6">
                        {exp.description}
                      </p>

                      <ul className="space-y-3.5">
                        {exp.bullets.map((bullet, i) => (
                          <li key={i} className="flex items-start gap-3 text-slate-700 text-base leading-relaxed">
                            <Circle size={8} className="text-blue-600 fill-blue-600 mt-2 shrink-0" aria-hidden="true" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      {exp.techStack && (
                        <div className="flex flex-wrap gap-2 mt-7 pt-6 border-t border-slate-200">
                          {exp.techStack.map((tech, techIdx) => (
                            <span
                              key={techIdx}
                              className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-700"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" tabIndex={-1} className="py-24 px-6 bg-slate-50 scroll-mt-20">
          <div className="max-w-7xl mx-auto">
            <div className="mb-14 max-w-2xl">
              <p className="text-sm font-semibold text-blue-600 mb-2">Selected Work</p>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
                Projects
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {PROJECTS.map((project, idx) => (
                <article
                  key={idx}
                  className="bg-white border border-slate-200 p-8 rounded-2xl hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-5">
                      <div className="w-12 h-12 bg-blue-50 border border-blue-100 rounded-xl flex items-center justify-center text-blue-600 shrink-0">
                        <FolderGit2 size={22} aria-hidden="true" />
                      </div>
                      <span className="text-sm font-medium text-slate-600">{project.context}</span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3 leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-slate-600 text-base leading-relaxed mb-6">
                      {project.summary}
                    </p>
                  </div>
                  <ul className="flex flex-wrap gap-2 pt-5 border-t border-slate-100">
                    {project.tags.map((tag, tagIdx) => (
                      <li
                        key={tagIdx}
                        className="px-3 py-1 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-700"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Certifications Section */}
        <section id="certifications" tabIndex={-1} className="py-24 px-6 bg-white scroll-mt-20">
          <div className="max-w-7xl mx-auto">
            <div className="mb-14 max-w-2xl">
              <p className="text-sm font-semibold text-blue-600 mb-2">Credentials</p>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
                Certifications
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {CERTIFICATIONS.map((cert, idx) => (
                <article
                  key={idx}
                  className="bg-slate-50 border border-slate-200 p-7 rounded-2xl hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 bg-white border border-slate-200 rounded-xl flex items-center justify-center text-blue-600 mb-5">
                      <Award size={24} aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2 leading-snug">
                      {cert.name}
                    </h3>
                    <p className="text-slate-600 text-sm font-medium">{cert.issuer}</p>
                    <p className="text-sm text-slate-600 mt-1">{cert.date}</p>
                  </div>

                  {cert.link && (
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 min-h-[44px] inline-flex items-center gap-2 text-blue-600 text-sm font-semibold hover:text-blue-700 transition-colors"
                    >
                      <span>View Credential</span>
                      <ExternalLink size={15} aria-hidden="true" />
                    </a>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" tabIndex={-1} className="py-24 px-6 bg-slate-50 scroll-mt-20">
          <div className="max-w-7xl mx-auto">
            <div className="mb-14 max-w-2xl">
              <p className="text-sm font-semibold text-blue-600 mb-2">System Architecture</p>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
                Technical stack
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {SKILLS.map((skill, idx) => {
                const IconComponent = skill.icon;
                return (
                  <div
                    key={idx}
                    className="bg-white border border-slate-200 p-7 rounded-2xl hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <div className="flex items-center gap-3 mb-6">
                      <div className="text-blue-600 p-3 bg-blue-50 border border-blue-100 rounded-xl">
                        <IconComponent size={20} aria-hidden="true" />
                      </div>
                      <h3 className="text-slate-900 font-bold text-base">{skill.category}</h3>
                    </div>
                    <ul className="flex flex-wrap gap-2">
                      {skill.items.map((item, i) => (
                        <li
                          key={i}
                          className="text-sm font-medium px-3 py-1.5 bg-slate-50 text-slate-700 rounded-lg border border-slate-200"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section id="education" tabIndex={-1} className="py-24 px-6 bg-white scroll-mt-20">
          <div className="max-w-7xl mx-auto">
            <div className="mb-14 max-w-2xl">
              <p className="text-sm font-semibold text-blue-600 mb-2">Academic Background</p>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
                Education
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {EDUCATION.map((edu, idx) => (
                <div
                  key={idx}
                  className="bg-slate-50 border border-slate-200 p-7 rounded-2xl hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
                >
                  <div className="w-12 h-12 bg-white border border-slate-200 rounded-xl flex items-center justify-center text-blue-600 mb-5">
                    <GraduationCap size={24} aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-1">{edu.degree}</h3>
                  <p className="text-base text-blue-600 font-semibold mb-3">{edu.major}</p>
                  <p className="text-slate-700 text-sm font-medium">
                    {edu.university} • {edu.location}
                  </p>
                  <p className="text-sm text-slate-600 mt-1">{edu.year}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Focus / Initiatives Dark Contrast Band */}
        <section id="focus" tabIndex={-1} className="py-24 px-6 bg-slate-900 text-slate-200 scroll-mt-20">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-14 gap-8">
              <div className="space-y-3 max-w-xl">
                <p className="text-sm font-semibold text-blue-400">Learning Log 2025–2026</p>
                <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
                  Current initiatives
                </h2>
                <p className="text-slate-300 text-base leading-relaxed">
                  Bridging the architectural gap between distributed data engineering and enterprise Generative AI.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {['Microsoft Fabric', 'GitHub Actions', 'Vector Search', 'Neo4j RAG'].map((tag) => (
                  <span
                    key={tag}
                    className="px-3.5 py-1.5 bg-slate-800 border border-slate-700 rounded-lg text-sm font-medium text-slate-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-slate-800/70 border border-slate-700 p-8 rounded-2xl">
                <div className="h-12 w-12 bg-blue-500/15 border border-blue-400/30 rounded-xl flex items-center justify-center text-blue-400 mb-6">
                  <Bot size={24} aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">Agentic AI Workflows</h3>
                <p className="text-slate-300 text-base leading-relaxed">
                  Building production-ready LLM orchestration systems using LangChain, LangGraph, and CrewAI to automate complex multi-step enterprise workflows with autonomous agent collaboration.
                </p>
              </div>
              <div className="bg-slate-800/70 border border-slate-700 p-8 rounded-2xl">
                <div className="h-12 w-12 bg-blue-500/15 border border-blue-400/30 rounded-xl flex items-center justify-center text-blue-400 mb-6">
                  <Database size={24} aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">Graph Knowledge Modeling</h3>
                <p className="text-slate-300 text-base leading-relaxed">
                  Pioneering graph-based solutions using Neo4j to solve multi-tier supply chain visibility problems that traditional relational models cannot manage at production scale.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-16 px-6 border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
          <div className="space-y-3">
            <div className="flex items-center justify-center md:justify-start gap-3">
              <div className="bg-slate-900 text-white p-2.5 rounded-xl">
                <BrainCircuit size={20} aria-hidden="true" />
              </div>
              <span className="font-bold text-xl text-slate-900 tracking-tight">Praveen Pandey</span>
            </div>
            <p className="text-slate-600 text-sm max-w-xs mx-auto md:mx-0">
              Designing governed, high-throughput distributed data systems.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="https://www.linkedin.com/in/praveenpdy/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Praveen Pandey on LinkedIn"
              className="min-w-[44px] min-h-[44px] w-12 h-12 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-center text-slate-600 hover:text-blue-600 hover:border-blue-600 transition-colors active:scale-[0.98]"
            >
              <Linkedin size={22} aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={openContact}
              aria-label="Open contact dialog"
              className="min-w-[44px] min-h-[44px] w-12 h-12 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-center text-slate-600 hover:text-blue-600 hover:border-blue-600 transition-colors active:scale-[0.98]"
            >
              <Mail size={22} aria-hidden="true" />
            </button>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-10 pt-8 border-t border-slate-200 text-center text-slate-600 text-sm">
          © 2026 Praveen Pandey • Senior Data Engineer
        </div>
      </footer>
      <Analytics />
    </div>
  );
};

export default App;
