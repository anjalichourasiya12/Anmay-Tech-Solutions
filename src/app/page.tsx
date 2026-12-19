import {
  ArrowUpRight,
  Bot,
  CalendarDays,
  Clock3,
  Cloud,
  Code2,
  Gauge,
  Headphones,
  Laptop,
  Mail,
  Megaphone,
  MessageCircle,
  MonitorSmartphone,
  PhoneCall,
  Quote,
  Rocket,
  ShieldCheck,
  Smartphone,
  Smile,
  Star,
  Users,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { AnimationRuntime } from "@/app/components/AnimationRuntime";
import { SiteHeader } from "@/app/components/SiteHeader";
import { TechOrbit } from "@/app/components/TechOrbit";
import { projects as portfolioProjects } from "@/app/projects/project-data";

const footerNavItems = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Solutions", href: "/#solutions" },
  { label: "Projects", href: "/projects" },
  { label: "Technologies", href: "/#technologies" },
  { label: "Contact Us", href: "/#contact" },
  { label: "Privacy Policy", href: "/privacy-policy" },
];
const footerProjectItems = portfolioProjects.map((project) => ({
  label: project.title.split(" - ")[0],
  href: `/projects/${project.slug}`,
}));

const services = [
  {
    icon: MonitorSmartphone,
    title: "Custom Website Development",
    text: "Fast, responsive and SEO-friendly websites that convert.",
    tone: "blue",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    text: "Android and iOS apps built for performance.",
    tone: "green",
  },
  {
    icon: Bot,
    title: "AI Automation Solutions",
    text: "Automate workflows and boost business efficiency.",
    tone: "purple",
  },
  {
    icon: Laptop,
    title: "Desktop Application Develop",
    text: "Secure desktop software for business operations.",
    tone: "orange",
  },
  {
    icon: Cloud,
    title: "Cloud Solutions & DevOps",
    text: "Scalable, secure and reliable cloud infrastructure.",
    tone: "gold",
  },
  {
    icon: Megaphone,
    title: "Digital Marketing & Growth",
    text: "Data-driven marketing and ad campaigns that grow.",
    tone: "pink",
  },
];

const stats = [
  { icon: Users, value: "50+", label: "Projects Delivered" },
  { icon: Smile, value: "40+", label: "Happy Clients" },
  { icon: ShieldCheck, value: "5+", label: "Years Experience" },
  { icon: Code2, value: "10+", label: "Expert Developers" },
  { icon: Star, value: "99.99%", label: "Client Satisfaction" },
];

const projects: Array<{
  slug: string;
  type: string;
  title: string;
  tags: string[];
  visual: string;
  image: string;
  externalUrl?: string;
  noLink?: boolean;
}> = [
  {
    slug: "sebi-research-analyst-portal-groww-ui",
    type: "Fintech & SEBI Portal",
    title: "SEBI Research Analyst Portal — Groww-Style Fintech Web Platform",
    tags: ["Laravel", "Next.js", "KYC & MITC", "Client Portal"],
    visual: "website",
    image: "/project-sebi-research-groww.jpg",
    externalUrl: "https://marketresearch.techspiderhunter.com/",
  },
  {
    slug: "sebi-market-research-cosmic-ui",
    type: "Market Intelligence",
    title: "SEBI Market Research Platform — Dark Institutional Web UI",
    tags: ["Laravel", "Next.js", "Live Ticker", "Admin Panel"],
    visual: "website",
    image: "/project-sebi-research-earth.jpg",
    noLink: true,
  },
  {
    slug: "transparent-markets-globe-portal",
    type: "Research Advisory",
    title: "Transparent Markets Research Portal — 3D Globe & Advisory Suite",
    tags: ["Next.js", "KYC Flow", "SEBI Compliance", "Analytics"],
    visual: "website",
    image: "/project-sebi-research-globe.png",
    noLink: true,
  },
  {
    slug: "crm-notification-management-system",
    type: "CRM Solution",
    title: "Smart Customer Relationship & Notification Management System",
    tags: ["Next.js", "NestJS", "MySQL"],
    visual: "dashboard",
    image: "/project-crm.png",
  },
  {
    slug: "multi-game-mobile-application",
    type: "Gaming Platform",
    title: "Multi-Game Mobile Application - Ludo, Sudoku & Casual Gaming Platform",
    tags: ["Laravel", "Next.js", "Flutter", "Firebase", "Dart"],
    visual: "gaming",
    image: "/project-multi-game.png",
  },
  {
    slug: "ai-chatbot-assistant",
    type: "AI Automation",
    title: "AI Chatbot Assistant - Intelligent Customer Support & Business Automation Platform",
    tags: ["Python", "AI", "Machine Learning", "Next.js"],
    visual: "chat",
    image: "/project-ai-chatbot.png",
  },
  {
    slug: "linkedin-ai-comment-assistant",
    type: "Chrome Extension",
    title: "LinkedIn AI Comment Assistant - Smart Engagement & Job Search Automation",
    tags: ["JavaScript", "AI Integration", "Chrome APIs"],
    visual: "website",
    image: "/project-linkedin-ai-comment.png",
  },
  {
    slug: "ecommerce-mobile-app",
    type: "E-Commerce App",
    title: "E-Commerce Mobile App - Smart Online Shopping & Order Management Platform",
    tags: ["Next.js", "Laravel", "Flutter"],
    visual: "mobile",
    image: "/project-ecommerce-mobile.png",
  },
];

const technologies = [
  { fallback: "R", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", name: "React" },
  { fallback: "N", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg", name: "Next.js" },
  { fallback: "F", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg", name: "Flutter" },
  { fallback: "JS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg", name: "Node.js" },
  { fallback: "PY", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", name: "Python" },
  { fallback: "L", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg", name: "Laravel" },
  { fallback: "AWS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg", name: "AWS" },
  { fallback: "G", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg", name: "Google Cloud" },
  { fallback: "SQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg", name: "MySQL" },
  { fallback: "PG", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg", name: "PostgreSQL" },
  { fallback: "D", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg", name: "Docker" },
  { fallback: "NEST", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nestjs/nestjs-original.svg", name: "NestJS" },
];

const whyChooseItems = [
  {
    icon: ShieldCheck,
    title: "Expertise You Can Trust",
    text: "Our experienced developers, designers, and technology experts deliver reliable, scalable, and high-quality software solutions tailored to your business needs.",
  },
  {
    icon: Laptop,
    title: "Custom-Built Solutions",
    text: "We do not believe in one-size-fits-all. Every project is designed and developed to match your unique goals, workflows, and future growth.",
  },
  {
    icon: Code2,
    title: "Modern Technologies",
    text: "We leverage the latest technologies, frameworks, cloud platforms, and AI solutions to build secure, fast, and future-ready applications.",
  },
  {
    icon: Gauge,
    title: "Quality & Security First",
    text: "Every solution undergoes rigorous testing and follows industry best practices to ensure performance, security, and reliability.",
  },
  {
    icon: Rocket,
    title: "Agile Development Process",
    text: "We maintain transparent communication, provide regular progress updates, and deliver projects efficiently using agile methodologies.",
  },
  {
    icon: Clock3,
    title: "On-Time Delivery",
    text: "We respect your deadlines and are committed to delivering projects on schedule without compromising quality.",
  },
  {
    icon: Headphones,
    title: "End-to-End Support",
    text: "From planning and development to deployment and ongoing maintenance, we provide complete support throughout your digital journey.",
  },
  {
    icon: Users,
    title: "Client-Centric Approach",
    text: "Your success is our priority. We work closely with you to understand your vision and deliver solutions that create real business value.",
  },
];

const processSteps = [
  {
    icon: Users,
    title: "Discovery & Requirement Analysis",
    text: "We understand your business goals, target audience, and project requirements to create a clear development roadmap.",
  },
  {
    icon: CalendarDays,
    title: "Planning & Strategy",
    text: "Our team defines the project scope, technology stack, timelines, and milestones to ensure smooth execution.",
  },
  {
    icon: MonitorSmartphone,
    title: "UI/UX Design",
    text: "We create intuitive, modern, and user-friendly designs that deliver an engaging digital experience across all devices.",
  },
  {
    icon: Code2,
    title: "Development",
    text: "Using the latest technologies and best coding practices, we build secure, scalable, and high-performance applications.",
  },
  {
    icon: ShieldCheck,
    title: "Testing & Quality Assurance",
    text: "Every feature is thoroughly tested for functionality, performance, security, and compatibility to ensure a flawless product.",
  },
  {
    icon: Cloud,
    title: "Deployment",
    text: "After successful testing, we deploy the solution to a live environment with minimal downtime and maximum reliability.",
  },
  {
    icon: Headphones,
    title: "Maintenance & Support",
    text: "We provide continuous monitoring, updates, performance optimization, and technical support to keep your software running smoothly.",
  },
];

const featuredSolutions = [
  {
    icon: Code2,
    title: "Custom Software Development",
    text: "Scalable and secure software solutions tailored to streamline business operations and accelerate growth.",
  },
  {
    icon: MonitorSmartphone,
    title: "Business Websites",
    text: "Professional, responsive, and SEO-friendly websites designed to strengthen your online presence and generate leads.",
  },
  {
    icon: Smartphone,
    title: "E-Commerce Solutions",
    text: "Feature-rich online stores with secure payment gateways, inventory management, and seamless shopping experiences.",
  },
  {
    icon: Laptop,
    title: "Mobile Applications",
    text: "Native and cross-platform Android and iOS applications built for performance, usability, and scalability.",
  },
  {
    icon: Bot,
    title: "AI Chatbots & Automation",
    text: "Intelligent AI-powered chatbots and workflow automation solutions that enhance customer engagement and improve productivity.",
  },
  {
    icon: Users,
    title: "CRM Solutions",
    text: "Centralized customer relationship management systems to manage leads, sales, customer interactions, and business growth.",
  },
  {
    icon: Gauge,
    title: "ERP Systems",
    text: "Comprehensive enterprise resource planning solutions that integrate finance, HR, inventory, and operations into a single platform.",
  },
  {
    icon: ShieldCheck,
    title: "School & College Management System",
    text: "Complete education management software for admissions, attendance, fees, examinations, communication, and reporting.",
  },
  {
    icon: CalendarDays,
    title: "HR & Payroll Management",
    text: "Smart HR solutions for employee management, attendance tracking, leave management, and payroll processing.",
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps Solutions",
    text: "Reliable cloud infrastructure, deployment automation, monitoring, and scalable hosting solutions for modern applications.",
  },
];

const caseStudies = [
  {
    icon: Smartphone,
    title: "Digital Transformation for a Retail Business",
    text: "Developed a custom e-commerce platform that streamlined inventory management, online sales, and customer engagement, resulting in improved operational efficiency and increased revenue.",
    result: "Retail Growth",
  },
  {
    icon: Bot,
    title: "AI-Powered Customer Support",
    text: "Implemented an intelligent AI chatbot to automate customer queries, reduce response time, and provide 24/7 support, significantly enhancing customer satisfaction.",
    result: "24/7 Support",
  },
  {
    icon: Gauge,
    title: "Business Process Automation",
    text: "Built a custom ERP solution that integrated finance, HR, inventory, and reporting into a single platform, helping the client reduce manual work and improve productivity.",
    result: "Less Manual Work",
  },
  {
    icon: MonitorSmartphone,
    title: "Mobile App for Service Management",
    text: "Designed and developed a cross-platform mobile application that enabled customers to book services, track requests, and receive real-time notifications.",
    result: "Real-Time Service",
  },
];

const testimonials = [
  {
    quote:
      "TechSpiderHunter exceeded our expectations with a professional website and seamless development process. Their team was responsive, reliable, and delivered on time.",
    name: "Business Owner",
    role: "Website Development Client",
    metric: "Delivered on time",
  },
  {
    quote:
      "The AI automation solution helped us improve customer support and save valuable time. Highly recommended!",
    name: "Startup Founder",
    role: "AI Automation Client",
    metric: "Faster support",
  },
  {
    quote:
      "Their technical expertise and commitment to quality made our software project a success. We look forward to working with them again.",
    name: "Operations Manager",
    role: "Software Development Client",
    metric: "Quality delivery",
  },
];

const blogPosts = [
  {
    category: "AI Automation",
    title: "How AI Automation is Transforming Businesses in 2024",
    excerpt:
      "Practical ways intelligent workflows reduce manual work, speed up teams, and create better customer experiences.",
    date: "May 15, 2024",
    readTime: "5 min read",
    accent: "blue",
    icon: Bot,
  },
  {
    category: "Web Development",
    title: "Top 10 Web Development Trends to Watch",
    excerpt:
      "A sharp look at fast frontends, design systems, performance patterns, and the tools shaping modern web products.",
    date: "May 22, 2024",
    readTime: "7 min read",
    accent: "gold",
    icon: Code2,
  },
  {
    category: "Cloud Computing",
    title: "Why Cloud Solutions are Essential for Startups",
    excerpt:
      "How scalable cloud architecture helps young companies launch faster, spend smarter, and stay reliable.",
    date: "June 04, 2024",
    readTime: "6 min read",
    accent: "cyan",
    icon: Cloud,
  },
];

const faqs = [
  {
    question: "What services does TechSpiderHunter provide?",
    answer:
      "We offer web development, mobile app development, custom software, AI solutions, cloud services, UI/UX design, and business automation.",
  },
  {
    question: "Do you develop custom software?",
    answer:
      "Yes. Every solution is designed and developed according to your unique business requirements.",
  },
  {
    question: "Which technologies do you use?",
    answer:
      "We work with modern technologies including React, Next.js, Laravel, Spring Boot, Node.js, Flutter, Java, Python, PHP, MySQL, MongoDB, AWS, and AI frameworks.",
  },
  {
    question: "How long does a project take?",
    answer:
      "Project timelines vary depending on complexity, features, and requirements. We provide a detailed schedule after the project analysis.",
  },
  {
    question: "Do you provide maintenance and support?",
    answer:
      "Yes. We offer ongoing maintenance, updates, security monitoring, and technical support after deployment.",
  },
  {
    question: "How can I start a project?",
    answer:
      "Simply contact us through our website, email, or phone. Our team will schedule a consultation to understand your requirements and provide a tailored solution.",
  },
];

export default function Home() {
  return (
    <main className="page-shell min-h-svh bg-[#F6F8FC] text-[#07142B]">
      <AnimationRuntime />
      <SiteHeader />

      <section className="cinematic-hero relative overflow-hidden bg-white" data-cinematic-hero>
        <div className="ambient-mesh" aria-hidden="true" />
        <div className="hero-depth-plane hero-depth-back" aria-hidden="true" />
        <div className="hero-depth-plane hero-depth-mid" aria-hidden="true" />
        <div className="hero-light-sweep" aria-hidden="true" />
        <div className="mx-auto grid min-h-[calc(100svh-84px)] max-w-[1500px] items-center gap-7 px-6 py-6 lg:grid-cols-[0.86fr_1.14fr] lg:px-10">
          <div className="relative z-10 max-w-[700px]">
            <div className="hero-sequence inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-black uppercase tracking-wide text-[#07142B] shadow-sm" style={{ "--hero-delay": "90ms" } as CSSProperties}>
              <span className="h-2.5 w-2.5 rounded-full bg-[#D69A17]" />
              Software
              <span>•</span>
              Apps
              <span>•</span>
              Automation
              <span>•</span>
              Growth
            </div>

            <h1 className="hero-sequence mt-7 max-w-[650px] text-[44px] font-black leading-[1.04] tracking-[-0.03em] text-[#07142B] sm:text-[58px] lg:text-[62px]" style={{ "--hero-delay": "220ms" } as CSSProperties}>
              We Build Software, Apps, Websites &{" "}
              <span className="text-[#C99317]">Growth Systems</span>
            </h1>

            <p className="hero-sequence mt-5 max-w-[570px] text-lg font-medium leading-8 text-slate-600" style={{ "--hero-delay": "360ms" } as CSSProperties}>
              We create innovative digital solutions that help businesses automate,
              scale, and grow in the digital era.
            </p>

            <div className="hero-sequence mt-7 flex flex-col gap-4 sm:flex-row">
              <a className="primary-btn" href="#services">
                Explore Our Services
                <ArrowUpRight className="h-5 w-5" />
              </a>
              <Link className="secondary-btn" href="/contact">
                Get Free Consultation
                <Headphones className="h-5 w-5" />
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-200/80 pt-5 text-xs font-bold text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#0A5BD7]" />
                50+ Projects Delivered
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Star className="h-4 w-4 text-[#C99317]" />
                99.99% Client Satisfaction
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock3 className="h-4 w-4 text-[#0A5BD7]" />
                24h Consultation Response
              </span>
            </div>

          </div>

          <div className="hero-sequence hero-visual relative min-h-[500px]" data-hero-visual style={{ "--hero-delay": "650ms" } as CSSProperties}>
            <TechOrbit />
            <div className="hero-product-glow" aria-hidden="true" />
            <div className="hero-floating-card hero-floating-card-one" aria-hidden="true">
              <span>AI</span>
              Workflow Engine
            </div>
            <div className="hero-floating-card hero-floating-card-two" aria-hidden="true">
              <span>99%</span>
              Launch Ready
            </div>
            <div className="hero-action-dock" aria-hidden="true">
              <span>build</span>
              <span>automate</span>
              <span>scale</span>
            </div>
            <div className="plant" />
            <div className="cup" />
            <div className="laptop-scene">
              <div className="laptop-screen">
                <div className="screen-logo">
                  <Image
                    alt="TechSpiderHunter logo"
                    className="h-7 w-7 rounded object-contain"
                    height={56}
                    src="/techspiderhunter-logo.png"
                    width={56}
                  />
                  TechSpiderHunter
                </div>
                <h2>
                  Delivering Solutions
                  <span>That Drive Real Impact</span>
                </h2>
                <div className="screen-wave" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="screen-grid">
                  {[
                    ["Web", "Development"],
                    ["Mobile", "App"],
                    ["AI", "Automation"],
                    ["Cloud", "Solutions"],
                  ].map(([top, bottom]) => (
                    <div className="screen-card" key={top}>
                      <Code2 className="h-5 w-5" />
                      <p>{top}</p>
                      <span>{bottom}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="laptop-base" />
            </div>
          </div>
        </div>
      </section>

      <section className="about-section relative overflow-hidden px-6 py-12 lg:px-10" data-reveal id="about">
        <div className="about-glow" aria-hidden="true" />
        <div className="mx-auto grid max-w-[1460px] gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="about-title" data-reveal>
            <p>About TechSpiderHunter</p>
            <h2>Technology partners for scalable digital transformation.</h2>
            <div className="about-visual-stage" aria-hidden="true">
              <div className="about-visual-grid" />
              <div className="about-visual-plate about-visual-plate-one" />
              <div className="about-visual-plate about-visual-plate-two" />
              <Image
                alt=""
                className="about-visual-image"
                height={1024}
                src="/about-anmay-tech.png"
                width={1536}
              />
              <div className="about-visual-chip about-visual-chip-one">
                <span />
                Cloud Ready
              </div>
              <div className="about-visual-chip about-visual-chip-two">
                <span />
                Secure Scale
              </div>
            </div>
          </div>
          <div className="about-content" data-reveal>
            <p>
              <strong>TechSpiderHunter</strong> is a technology-driven software development company dedicated to helping businesses transform ideas into innovative digital solutions. We specialize in building high-performance web applications, mobile apps, enterprise software, AI-powered solutions, and cloud-based platforms tailored to meet modern business needs.
            </p>
            <p>
              Our team combines technical expertise, creative thinking, and industry best practices to deliver scalable, secure, and user-friendly software. From startups to established enterprises, we partner with clients to create digital products that drive growth, improve efficiency, and enhance customer experiences.
            </p>
            <p>
              At TechSpiderHunter, we believe in quality, transparency, and long-term partnerships. Every project is approached with a focus on innovation, reliability, and delivering measurable business value.
            </p>
            <div className="about-pill-grid">
              <article>
                <span>
                  <Rocket className="h-6 w-6" />
                </span>
                <h3>Our Mission</h3>
                <p>To empower businesses with innovative, reliable, and scalable technology solutions that accelerate digital transformation and long-term success.</p>
              </article>
              <article>
                <span>
                  <ShieldCheck className="h-6 w-6" />
                </span>
                <h3>Our Vision</h3>
                <p>To become a trusted global technology partner recognized for delivering cutting-edge software solutions and exceptional customer experiences.</p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="services-section relative z-10 overflow-hidden px-6 py-10 lg:px-10" data-reveal id="services">
        <div className="services-glow" aria-hidden="true" />
        <div className="mx-auto max-w-[1460px]">
          <div className="services-heading">
            <p>Our Services</p>
            <h2>Premium Digital Engineering for Modern Businesses</h2>
          </div>
        <div className="services-grid grid gap-4 md:grid-cols-2 xl:grid-cols-6">
          {services.map((service, index) => (
            <article className={`service-card tone-${service.tone}`} data-reveal key={service.title} style={{ "--reveal-delay": `${index * 70}ms` } as CSSProperties}>
              <div className="service-icon">
                <service.icon className="h-8 w-8" />
              </div>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <a href="#">
                Explore <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </article>
          ))}
        </div>
        </div>
      </section>

      <section className="stats-section mx-auto max-w-[1460px] px-6 py-8 lg:px-10" data-reveal>
        <div className="stats-bar grid overflow-hidden text-white sm:grid-cols-2 lg:grid-cols-5">
          {stats.map((stat) => (
            <div className="stat-item" key={stat.label}>
              <span>
                <stat.icon className="h-8 w-8" />
              </span>
              <div>
                <strong>{stat.value}</strong>
                <p>{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="projects-section relative overflow-hidden px-6 py-12 lg:px-10" data-reveal id="projects">
        <div className="projects-glow" aria-hidden="true" />
        <div className="mx-auto max-w-[1460px]">
          <SectionHeader title="Our Recent Projects" action="View All Projects" href="/projects" />
          <div className="projects-carousel" aria-label="Recent projects">
            <div className="projects-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.title}>
                  {project.externalUrl ? (
                    <a href={project.externalUrl} target="_blank" rel="noopener noreferrer" className="block">
                      <ProjectVisual image={project.image} title={project.title} type={project.visual} />
                    </a>
                  ) : (
                    <ProjectVisual image={project.image} title={project.title} type={project.visual} />
                  )}
                  <div className="p-5">
                    <p className="text-xs font-black uppercase text-[#0A5BD7]">
                      {project.type}
                    </p>
                    <h3 className="mt-2 text-lg font-black text-[#07142B]">{project.title}</h3>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span className="tag" key={tag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                    {project.externalUrl ? (
                      <a
                        className="card-arrow"
                        href={project.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${project.title}`}
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    ) : !project.noLink ? (
                      <Link className="card-arrow" href={`/projects/${project.slug}`}>
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    ) : null}
                  </div>
                </article>
              ))}
              <article className="flex flex-col justify-between rounded-[20px] border border-[#0A5BD7]/30 bg-gradient-to-br from-[#07142B] to-[#0A5BD7] p-7 text-white shadow-[0_24px_68px_rgba(15,23,42,0.16)]">
                <div>
                  <span className="inline-flex rounded-full bg-white/15 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#FDE68A]">
                    Your Next Product
                  </span>
                  <h3 className="mt-4 text-2xl font-black leading-snug text-white">
                    Have a Custom Software, App, or AI Idea?
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-200">
                    Share your requirements with our engineering team and get a clear roadmap, timeline, and custom quote within 24 hours.
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-xs font-extrabold text-[#07142B] hover:bg-[#EFF6FF]"
                    href="/contact"
                  >
                    Start Your Project
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link
                    className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-4 py-3 text-xs font-bold text-white hover:bg-white/10"
                    href="/projects"
                  >
                    All Projects
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="tech-section relative overflow-hidden px-6 py-10 lg:px-10" data-reveal id="technologies">
        <div className="tech-glow" aria-hidden="true" />
        <div className="mx-auto max-w-[1460px]">
          <div className="tech-heading">
            <p>Technologies We Use</p>
            <h2>Modern stacks selected for speed, security, and scale.</h2>
          </div>
          <div className="tech-strip grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-12">
            {technologies.map((tech, index) => (
              <div
                className="tech-item"
                data-reveal
                key={tech.name}
                style={{ "--reveal-delay": `${index * 35}ms` } as CSSProperties}
              >
                <strong aria-hidden="true">
                  <Image
                    alt=""
                    height={28}
                    loading="lazy"
                    src={tech.logo}
                    unoptimized
                    width={28}
                  />
                  <small>{tech.fallback}</small>
                </strong>
                <span>{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="choose-section relative overflow-hidden px-6 py-12 lg:px-10" data-reveal>
        <div className="choose-glow" aria-hidden="true" />
        <div className="mx-auto max-w-[1460px]">
          <div className="choose-heading">
            <p>Why Choose Us</p>
            <h2>Why Choose TechSpiderHunter</h2>
          </div>
          <div className="choose-grid">
            {whyChooseItems.map((item, index) => (
              <article
                className="choose-card"
                data-reveal
                key={item.title}
                style={{ "--reveal-delay": `${index * 55}ms`, "--choose-index": index } as CSSProperties}
              >
                <div className="choose-card-depth" aria-hidden="true" />
                <span className="choose-icon">
                  <item.icon className="h-6 w-6" />
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="process-section relative overflow-hidden px-6 py-12 lg:px-10" data-reveal>
        <div className="process-glow" aria-hidden="true" />
        <div className="mx-auto max-w-[1460px]">
          <div className="process-heading">
            <p>Our Development Process</p>
            <h2>From idea to launch, every step is engineered with clarity.</h2>
          </div>
          <div className="process-shell">
            <div className="process-rail" aria-hidden="true" />
            <div className="process-grid">
              {processSteps.map((step, index) => (
                <article
                  className="process-card"
                  data-reveal
                  key={step.title}
                  style={{ "--reveal-delay": `${index * 70}ms` } as CSSProperties}
                >
                  <div className="process-card-shine" aria-hidden="true" />
                  <div className="process-topline">
                    <span className="process-number">{String(index + 1).padStart(2, "0")}</span>
                    <span className="process-icon">
                      <step.icon className="h-5 w-5" />
                    </span>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="solutions-section relative overflow-hidden px-6 py-12 lg:px-10" data-reveal id="solutions">
        <div className="solutions-glow" aria-hidden="true" />
        <div className="mx-auto max-w-[1460px]">
          <div className="solutions-heading">
            <p>Featured Solutions & Products</p>
            <h2>Ready-to-scale products shaped around your business model.</h2>
          </div>
          <div className="solutions-showcase">
            <div className="solutions-orbit-panel" data-reveal>
              <div className="solutions-orbit-grid" aria-hidden="true" />
              <div className="solutions-console">
                <span>Product Suite</span>
                <strong>10+</strong>
                <p>Digital systems for operations, sales, automation, commerce, and cloud growth.</p>
              </div>
              <div className="solutions-ring" aria-hidden="true">
                {featuredSolutions.slice(0, 6).map((solution, index) => (
                  <span
                    className={`solutions-ring-node solutions-ring-node-${index + 1}`}
                    key={solution.title}
                  >
                    <solution.icon className="h-4 w-4" />
                  </span>
                ))}
              </div>
            </div>

            <div className="solutions-stack">
              {featuredSolutions.map((solution, index) => (
                <article
                  className="solution-tile"
                  data-reveal
                  key={solution.title}
                  style={{ "--reveal-delay": `${index * 45}ms`, "--solution-index": index } as CSSProperties}
                >
                  <span className="solution-index">{String(index + 1).padStart(2, "0")}</span>
                  <span className="solution-icon">
                    <solution.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3>{solution.title}</h3>
                    <p>{solution.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="case-section relative overflow-hidden px-6 py-12 lg:px-10" data-reveal>
        <div className="case-glow" aria-hidden="true" />
        <div className="mx-auto max-w-[1460px]">
          <div className="case-heading">
            <p>Case Studies</p>
            <h2>Real business outcomes shaped through focused engineering.</h2>
          </div>
          <div className="case-board">
            <div className="case-impact-panel" data-reveal>
              <div className="case-impact-grid" aria-hidden="true" />
              <span>Selected Work</span>
              <strong>4</strong>
              <p>Transformation stories across commerce, AI support, ERP automation, and mobile service delivery.</p>
              <div className="case-impact-metrics" aria-hidden="true">
                <span>Automate</span>
                <span>Scale</span>
                <span>Support</span>
              </div>
            </div>

            <div className="case-stack">
              {caseStudies.map((study, index) => (
                <article
                  className="case-card"
                  data-reveal
                  key={study.title}
                  style={{ "--reveal-delay": `${index * 80}ms`, "--case-index": index } as CSSProperties}
                >
                  <div className="case-card-sheen" aria-hidden="true" />
                  <div className="case-card-topline">
                    <span className="case-number">{String(index + 1).padStart(2, "0")}</span>
                    <span className="case-icon">
                      <study.icon className="h-5 w-5" />
                    </span>
                  </div>
                  <h3>{study.title}</h3>
                  <p>{study.text}</p>
                  <div className="case-result">
                    <Rocket className="h-4 w-4" />
                    {study.result}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="testimonial-section mx-auto max-w-[1460px] px-6 pb-8 lg:px-10" data-reveal>
        <div className="testimonial-band">
          <div className="testimonial-heading">
            <span>Client Testimonials</span>
            <h2>Trusted by teams building better digital systems.</h2>
          </div>
          <div className="testimonial-showcase">
            {testimonials.map((item, index) => (
              <article
                className="testimonial-card"
                data-reveal
                key={item.name}
                style={{ "--reveal-delay": `${index * 90}ms`, "--card-index": index } as CSSProperties}
              >
                <div className="testimonial-card-glow" aria-hidden="true" />
                <Quote aria-hidden="true" className="testimonial-quote-icon h-12 w-12" />
                <p>{item.quote}</p>
                <div className="testimonial-bottom">
                  <div className="testimonial-person">
                    <div className="avatar">{item.name.charAt(0)}</div>
                    <div>
                      <strong>{item.name}</strong>
                      <span>{item.role}</span>
                    </div>
                  </div>
                  <div className="testimonial-metric">{item.metric}</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* <section className="blog-section mx-auto max-w-[1460px] px-6 pb-10 lg:px-10" data-reveal id="blog">
        <div className="blog-shell">
          <div className="blog-glow" aria-hidden="true" />
          <SectionHeader title="From Our Blog" action="View All Articles" />
          <div className="blog-grid grid gap-6 lg:grid-cols-3">
            {blogPosts.map((post, index) => (
              <article
                className={`blog-card blog-tone-${post.accent}`}
                data-reveal
                key={post.title}
                style={{ "--reveal-delay": `${index * 80}ms` } as CSSProperties}
              >
                <div className="blog-visual">
                  <div className="blog-visual-grid" aria-hidden="true" />
                  <div className="blog-visual-orbit" aria-hidden="true" />
                  <post.icon className="h-16 w-16" />
                </div>
                <div className="p-5">
                  <p className="blog-category">{post.category}</p>
                  <h3 className="mt-2 text-lg font-black text-[#07142B]">{post.title}</h3>
                  <p className="blog-excerpt">{post.excerpt}</p>
                  <div className="blog-meta">
                    <span>
                      <CalendarDays className="h-3.5 w-3.5" />
                      {post.date}
                    </span>
                    <span>
                      <Clock3 className="h-3.5 w-3.5" />
                      {post.readTime}
                    </span>
                  </div>
                  <a className="blog-link" href="#">
                    Read More
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section> */}

      <section className="faq-section relative overflow-hidden px-6 py-12 lg:px-10" data-reveal>
        <div className="faq-glow" aria-hidden="true" />
        <div className="mx-auto max-w-[1460px]">
          <div className="faq-shell">
            <div className="faq-intro" data-reveal>
              <div className="faq-intro-grid" aria-hidden="true" />
              <span>Frequently Asked Questions</span>
              <h2>Clear answers before we start building.</h2>
              <p>
                A quick guide to our services, process, technologies, timelines, and support.
              </p>
              <div className="faq-help-card" aria-hidden="true">
                <Headphones className="h-6 w-6" />
                <strong>Need more clarity?</strong>
                <span>Schedule a consultation</span>
              </div>
            </div>

            <div className="faq-list">
              {faqs.map((faq, index) => (
                <article
                  className="faq-item"
                  data-reveal
                  key={faq.question}
                  style={{ "--reveal-delay": `${index * 65}ms`, "--faq-index": index } as CSSProperties}
                >
                  <span className="faq-number">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{faq.question}</h3>
                    <p>{faq.answer}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="contact-cta-section relative overflow-hidden px-6 py-12 lg:px-10" data-reveal id="contact">
        <div className="contact-cta-glow" aria-hidden="true" />
        <div className="mx-auto max-w-[1460px]">
          <div className="contact-cta-shell">
            <div className="contact-cta-copy" data-reveal>
              <p>Call to Action</p>
              <h2>Let&apos;s Build Something Amazing Together</h2>
              <span>
                Ready to transform your ideas into powerful digital solutions? Whether you&apos;re a startup, growing business, or enterprise, <strong>TechSpiderHunter</strong> is here to help you innovate, scale, and succeed.
              </span>
              <strong>
                Let&apos;s discuss your project and create technology that drives real business growth.
              </strong>
              <div className="contact-direct-list" aria-label="Direct contact options">
                <a href="https://wa.me/918305546538" target="_blank" rel="noreferrer">
                  <MessageCircle className="h-5 w-5" />
                  <span>
                    WhatsApp
                    <strong>+91 83055 46538</strong>
                  </span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a href="tel:+918305546538">
                  <PhoneCall className="h-5 w-5" />
                  <span>
                    Call
                    <strong>+91 83055 46538</strong>
                  </span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a href="mailto:techmayank75@gmail.com">
                  <Mail className="h-5 w-5" />
                  <span>
                    Email
                    <strong>techmayank75@gmail.com</strong>
                  </span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
              <div className="contact-cta-actions">
                <Link className="contact-cta-primary" href="/contact">
                  Get Started Today
                  <ArrowUpRight className="h-5 w-5" />
                </Link>
                <Link href="/contact">
                  Request a Free Consultation
                </Link>
                <Link href="/contact">
                  Get a Custom Quote
                </Link>
                <Link href="/contact">
                  Contact Our Team
                </Link>
              </div>
            </div>

            <div className="contact-cta-visual" data-reveal>
              <div className="contact-cta-grid" aria-hidden="true" />
              <div className="contact-cta-orbit" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <div className="contact-cta-console">
                <Rocket className="h-9 w-9" />
                <span>Project Launch</span>
                <strong>Ready</strong>
                <p>Consultation, strategy, quote, and roadmap aligned for your next digital product.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="mx-auto mb-8 max-w-[1460px] px-6 lg:px-10" data-reveal>
        <div className="footer-shell">
          <div className="footer-cta">
            <span>
              <Rocket className="h-9 w-9" />
            </span>
            <div>
              <h2>Ready to Start Your Next Project?</h2>
              <p>Let’s build something amazing together.</p>
              <a href="#contact">
                Get Free Consultation <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
          <FooterColumn title="Navigation" items={footerNavItems} />
          <FooterColumn title="Projects" items={footerProjectItems} />
          <div>
            <Image
              alt="TechSpiderHunter"
              className="h-16 w-16 rounded-xl bg-white p-1 object-contain shadow-md"
              height={128}
              src="/techspiderhunter-logo.png"
              width={128}
            />
            <h3 className="mt-3 text-2xl font-black">TechSpiderHunter</h3>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-white/70">
              Tech Solutions
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}

function SectionHeader({ title, action, href = "#" }: { title: string; action: string; href?: string }) {
  return (
    <div className="mb-5 flex items-center justify-between">
      <p className="text-center text-xs font-black uppercase tracking-wider text-[#0A3674]">
        {title}
      </p>
      <Link
        className="hidden items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-black text-[#07142B] shadow-sm sm:flex"
        href={href}
      >
        {action}
        <ArrowUpRight className="h-4 w-4" />
      </Link>
    </div>
  );
}

function ProjectVisual({ image, title, type }: { image?: string; title: string; type: string }) {
  return (
    <div className={`project-visual visual-${type} ${image ? "has-project-image" : ""}`}>
      <span className="project-orbit project-orbit-one" />
      <span className="project-orbit project-orbit-two" />
      <div className="project-depth-grid" />
      {image ? (
        <Image
          alt={title}
          className="project-visual-image"
          fill
          sizes="(min-width: 1280px) 280px, (min-width: 768px) 50vw, 100vw"
          src={image}
        />
      ) : (
        <div className="visual-panel">
          {type === "dashboard" ? <Gauge className="h-12 w-12" /> : null}
          {type === "mobile" ? <Smartphone className="h-12 w-12" /> : null}
          {type === "website" ? <Laptop className="h-12 w-12" /> : null}
          {type === "chat" ? <Bot className="h-12 w-12" /> : null}
        </div>
      )}
      <div className="project-visual-dock">
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}

function FooterColumn({ title, items }: { title: string; items: { label: string; href: string }[] }) {
  return (
    <div className="footer-link-box">
      <h3 className="text-sm font-black uppercase tracking-wider text-white">{title}</h3>
      <div className="mt-4 space-y-2">
        {items.map((item) => (
          <Link className="block text-sm font-medium text-white/70 hover:text-white" href={item.href} key={item.label}>
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
