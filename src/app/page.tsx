import {
  ArrowUpRight,
  Bot,
  ChevronDown,
  Cloud,
  Code2,
  Gauge,
  Headphones,
  Laptop,
  Megaphone,
  MonitorSmartphone,
  Rocket,
  ShieldCheck,
  Smartphone,
  Smile,
  Star,
  Users,
} from "lucide-react";
import Image from "next/image";
import type { CSSProperties } from "react";
import { AnimationRuntime } from "@/app/components/AnimationRuntime";
import { TechOrbit } from "@/app/components/TechOrbit";

const navItems = [
  { label: "Home", active: true },
  { label: "About Us" },
  { label: "Services", menu: true },
  { label: "Solutions", menu: true },
  { label: "Projects" },
  { label: "Technologies" },
  { label: "Blog" },
];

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

const projects = [
  {
    type: "CRM Solution",
    title: "Smart Customer Relationship & Notification Management System",
    tags: ["Next.js", "NestJS", "MySQL"],
    visual: "dashboard",
    image: "/project-crm.png",
  },
  {
    type: "Gaming Platform",
    title: "Multi-Game Mobile Application - Ludo, Sudoku & Casual Gaming Platform",
    tags: ["Laravel", "Next.js", "Flutter", "Firebase", "Dart"],
    visual: "mobile",
  },
  {
    type: "AI Automation",
    title: "AI Chatbot Assistant - Intelligent Customer Support & Business Automation Platform",
    tags: ["Python", "AI", "Machine Learning", "Next.js"],
    visual: "chat",
    image: "/project-ai-chatbot.png",
  },
  {
    type: "Chrome Extension",
    title: "LinkedIn AI Comment Assistant - Smart Engagement & Job Search Automation",
    tags: ["JavaScript", "AI Integration", "Chrome APIs"],
    visual: "website",
    image: "/project-linkedin-ai-comment.png",
  },
  {
    type: "E-Commerce App",
    title: "E-Commerce Mobile App - Smart Online Shopping & Order Management Platform",
    tags: ["Next.js", "Laravel", "Flutter"],
    visual: "mobile",
    image: "/project-ecommerce-mobile.png",
  },
];

const technologies = [
  { icon: "R", name: "React" },
  { icon: "N", name: "Next.js" },
  { icon: "F", name: "Flutter" },
  { icon: "JS", name: "Node.js" },
  { icon: "PY", name: "Python" },
  { icon: "L", name: "Laravel" },
  { icon: "AWS", name: "AWS" },
  { icon: "G", name: "Google Cloud" },
  { icon: "SQL", name: "MySQL" },
  { icon: "PG", name: "PostgreSQL" },
  { icon: "D", name: "Docker" },
  { icon: "NEST", name: "NestJS" },
];

const testimonials = [
  {
    quote:
      "Anmay Tech Solutions delivered a powerful platform that transformed our business. Their team is professional and highly skilled.",
    name: "Rohit Sharma",
    role: "CEO, FinEdge Solutions",
  },
  {
    quote:
      "Excellent communication, on-time delivery, and amazing support throughout the project. Highly recommended.",
    name: "Priya Mehta",
    role: "Founder, HealthPlus",
  },
  {
    quote:
      "They understood our requirements perfectly and built a solution that exceeded our expectations.",
    name: "Amit Verma",
    role: "CTO, LogiStack",
  },
];

const blogPosts = [
  {
    category: "AI Automation",
    title: "How AI Automation is Transforming Businesses in 2024",
    icon: Bot,
  },
  {
    category: "Web Development",
    title: "Top 10 Web Development Trends to Watch",
    icon: Code2,
  },
  {
    category: "Cloud Computing",
    title: "Why Cloud Solutions are Essential for Startups",
    icon: Cloud,
  },
];

export default function Home() {
  return (
    <main className="page-shell min-h-svh bg-[#F6F8FC] text-[#07142B]">
      <AnimationRuntime />
      <header className="site-header sticky top-0 z-50 px-4 py-2" data-site-header>
        <nav className="site-nav mx-auto grid h-[68px] max-w-[1480px] grid-cols-[220px_1fr_auto] items-center gap-8 px-5 lg:px-7">
          <a className="header-logo-link flex items-center" href="#">
            <Image
              alt="Anmay Tech Solutions logo"
              className="header-logo h-auto w-[190px] object-contain object-left"
              height={412}
              unoptimized
              priority
              src="/anmay-header-logo-premium.png"
              width={1566}
            />
          </a>

          <div className="nav-menu hidden items-center justify-center gap-1 text-sm font-bold text-[#07142B] lg:flex">
            {navItems.map((item) => (
              <a
                className={`nav-link group relative flex items-center gap-1.5 transition-colors hover:text-[#C99317] ${
                  item.active ? "text-[#C99317]" : ""
                }`}
                href="#"
                key={item.label}
              >
                {item.label}
                {item.menu ? <ChevronDown className="h-4 w-4" /> : null}
                <span
                  className={`absolute bottom-4 left-0 h-0.5 rounded-full bg-[#C99317] transition-all duration-300 ${
                    item.active ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </a>
            ))}
          </div>

          <a className="nav-contact hidden items-center gap-3 md:flex" href="mailto:info@anmaytech.com">
            Contact Us
            <ArrowUpRight className="h-5 w-5" />
          </a>
        </nav>
      </header>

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

            <div className="hero-sequence mt-7 flex flex-col gap-4 sm:flex-row" style={{ "--hero-delay": "500ms" } as CSSProperties}>
              <a className="primary-btn magnetic-btn" data-magnetic href="#services">
                Explore Our Services
                <ArrowUpRight className="h-5 w-5" />
              </a>
              <a className="secondary-btn" href="mailto:info@anmaytech.com">
                Get Free Consultation
                <Headphones className="h-5 w-5" />
              </a>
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
                    alt="Anmay logo"
                    className="h-7 w-7 object-contain"
                    height={56}
                    src="/anmay-logo.png"
                    width={56}
                  />
                  ANMAY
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
            <p>About Anmay Tech Solutions</p>
            <h2>Technology partners for scalable digital transformation.</h2>
          </div>
          <div className="about-content" data-reveal>
            <p>
              <strong>Anmay Tech Solutions</strong> is a technology-driven software development company dedicated to helping businesses transform ideas into innovative digital solutions. We specialize in building high-performance web applications, mobile apps, enterprise software, AI-powered solutions, and cloud-based platforms tailored to meet modern business needs.
            </p>
            <p>
              Our team combines technical expertise, creative thinking, and industry best practices to deliver scalable, secure, and user-friendly software. From startups to established enterprises, we partner with clients to create digital products that drive growth, improve efficiency, and enhance customer experiences.
            </p>
            <p>
              At Anmay Tech Solutions, we believe in quality, transparency, and long-term partnerships. Every project is approached with a focus on innovation, reliability, and delivering measurable business value.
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
                <strong
                  data-count={Number.parseFloat(stat.value)}
                  data-count-display={stat.value}
                  data-suffix={stat.value.replace(/[0-9.]/g, "")}
                >
                  0{stat.value.replace(/[0-9.]/g, "")}
                </strong>
                <p>{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="projects-section relative overflow-hidden px-6 py-12 lg:px-10" data-reveal>
        <div className="projects-glow" aria-hidden="true" />
        <div className="mx-auto max-w-[1460px]">
          <SectionHeader title="Our Recent Projects" action="View All Projects" />
          <div className="projects-carousel" aria-label="Recent projects carousel">
            <div className="projects-grid">
              {[...projects, ...projects].map((project, index) => {
                const isDuplicate = index >= projects.length;

                return (
                  <article
                    aria-hidden={isDuplicate}
                    className="project-card"
                    data-reveal
                    key={`${project.title}-${index}`}
                    style={{ "--reveal-delay": `${(index % projects.length) * 80}ms` } as CSSProperties}
                  >
                    <ProjectVisual image={project.image} title={project.title} type={project.visual} />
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
                      <a className="card-arrow" href="#" tabIndex={isDuplicate ? -1 : undefined}>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="tech-section relative overflow-hidden px-6 py-10 lg:px-10" data-reveal>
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
                <strong aria-hidden="true">{tech.icon}</strong>
                <span>{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1460px] px-6 pb-8 lg:px-10" data-reveal>
        <div className="testimonial-band">
          <p className="mb-6 text-center text-xs font-black uppercase tracking-wider">
            What Our Clients Say
          </p>
          <div className="testimonial-track">
            {[...testimonials, ...testimonials].map((item, index) => (
              <article className="testimonial-card" key={`${item.name}-${index}`}>
                <div className="avatar">{item.name.charAt(0)}</div>
                <p>{item.quote}</p>
                <strong>{item.name}</strong>
                <span>{item.role}</span>
                <div className="stars">★★★★★</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1460px] px-6 pb-10 lg:px-10" data-reveal>
        <SectionHeader title="From Our Blog" action="View All Articles" />
        <div className="grid gap-6 lg:grid-cols-3">
          {blogPosts.map((post, index) => (
            <article className="blog-card" data-reveal key={post.title} style={{ "--reveal-delay": `${index * 80}ms` } as CSSProperties}>
              <div className="blog-visual">
                <post.icon className="h-16 w-16" />
              </div>
              <div className="p-5">
                <p className="text-xs font-black uppercase text-[#0A5BD7]">{post.category}</p>
                <h3 className="mt-2 text-lg font-black text-[#07142B]">{post.title}</h3>
                <p className="mt-3 text-xs font-semibold text-slate-500">
                  May 15, 2024 • 5 min read
                </p>
                <a className="mt-4 inline-flex items-center gap-2 text-sm font-black text-[#0A3674]" href="#">
                  Read More <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </article>
          ))}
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
              <a href="mailto:info@anmaytech.com">
                Get Free Consultation <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
          <FooterColumn title="Company" items={["About Us", "Our Team", "Careers", "Contact Us"]} />
          <FooterColumn title="Services" items={["Web Development", "Mobile Apps", "AI Automation", "Cloud Solutions", "Digital Marketing"]} />
          <FooterColumn title="Solutions" items={["Startup Solutions", "Enterprise Solutions", "SaaS Development", "DevOps Services"]} />
          <div>
            <Image
              alt="Anmay Tech Solutions"
              className="h-16 w-16 object-contain"
              height={128}
              src="/anmay-logo.png"
              width={128}
            />
            <h3 className="mt-3 text-2xl font-black">ANMAY</h3>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-white/70">
              Tech Solutions
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}

function SectionHeader({ title, action }: { title: string; action: string }) {
  return (
    <div className="mb-5 flex items-center justify-between">
      <p className="text-center text-xs font-black uppercase tracking-wider text-[#0A3674]">
        {title}
      </p>
      <a
        className="hidden items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-black text-[#07142B] shadow-sm sm:flex"
        href="#"
      >
        {action}
        <ArrowUpRight className="h-4 w-4" />
      </a>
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

function FooterColumn({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="text-sm font-black uppercase tracking-wider text-white">{title}</h3>
      <div className="mt-4 space-y-2">
        {items.map((item) => (
          <a className="block text-sm font-medium text-white/70 hover:text-white" href="#" key={item}>
            {item}
          </a>
        ))}
      </div>
    </div>
  );
}
