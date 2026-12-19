import { ArrowUpRight, Search, Sparkles } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { AnimationRuntime } from "@/app/components/AnimationRuntime";
import { SiteHeader } from "@/app/components/SiteHeader";
import { projects } from "@/app/projects/project-data";

export const metadata: Metadata = {
  title: "Projects Portfolio",
  description:
    "Explore TechSpiderHunter projects across e-commerce, AI chatbots, Chrome extensions, CRM software, gaming apps, and automation frameworks.",
  keywords: [
    "TechSpiderHunter projects",
    "software development portfolio",
    "e-commerce mobile app",
    "AI chatbot platform",
    "CRM development",
    "Chrome extension development",
    "Flutter app development",
  ],
};

export default function ProjectsPage() {
  return (
    <main className="page-shell project-page-shell min-h-svh bg-[#F6F8FC] text-[#07142B]">
      <AnimationRuntime />
      <SiteHeader />

      <section className="projects-list-hero relative overflow-hidden px-6 py-14 lg:px-10" data-reveal>
        <div className="projects-list-glow" aria-hidden="true" />
        <div className="mx-auto grid max-w-[1460px] gap-8 lg:grid-cols-[0.86fr_1.14fr]">
          <div className="projects-list-hero-copy">
            <p>Our Project Portfolio</p>
            <h1>SEO-friendly project stories built for real business outcomes.</h1>
            <span>
              Explore detailed software, mobile app, AI, CRM, extension, and automation case pages with technology stacks, features, categories, and implementation context.
            </span>
            <div className="projects-list-actions">
              <a href="mailto:techmayank75@gmail.com">
                Start a Similar Project
                <ArrowUpRight className="h-5 w-5" />
              </a>
              <Link href="/">
                Back to Home
              </Link>
            </div>
          </div>

          <div className="projects-list-hero-panel" aria-hidden="true">
            <div className="projects-list-panel-grid" />
            <div className="projects-list-panel-card">
              <Sparkles className="h-8 w-8" />
              <span>Featured Work</span>
              <strong>{projects.length}</strong>
              <p>Product pages ready for discovery, sharing, and conversion.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="projects-directory-section relative overflow-hidden px-6 py-12 lg:px-10" data-reveal>
        <div className="mx-auto max-w-[1460px]">
          <div className="projects-directory-heading">
            <p>Project Directory</p>
            <h2>Open a project to view features, stack, categories, and scope.</h2>
          </div>
          <div className="projects-directory-grid">
            {projects.map((project, index) => (
              <article
                className="portfolio-project-card"
                data-reveal
                key={project.slug}
                style={{ "--reveal-delay": `${index * 70}ms`, "--portfolio-index": index } as CSSProperties}
              >
                <div className="portfolio-project-visual">
                  {project.image ? (
                    project.liveUrl ? (
                      <a href={project.liveUrl} rel="noreferrer" target="_blank" className="block h-full w-full">
                        <Image
                          alt={project.title}
                          className="portfolio-project-image"
                          fill
                          sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                          src={project.image}
                        />
                      </a>
                    ) : (
                      <Image
                        alt={project.title}
                        className="portfolio-project-image"
                        fill
                        sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                        src={project.image}
                      />
                    )
                  ) : (
                    <div className="portfolio-project-icon">
                      <project.icon className="h-12 w-12" />
                    </div>
                  )}
                </div>
                <div className="portfolio-project-body">
                  <p>{project.eyebrow}</p>
                  <h3>{project.title}</h3>
                  <span>{project.summary}</span>
                  <div className="portfolio-category-row">
                    {project.categories.slice(0, 4).map((category) => (
                      <small key={category}>{category}</small>
                    ))}
                  </div>
                  {!project.noLink && (
                    <div className="flex flex-wrap items-center gap-3">
                      {project.liveUrl ? (
                        <a
                          className="portfolio-open-link"
                          href={project.liveUrl}
                          rel="noreferrer"
                          target="_blank"
                        >
                          {project.liveLabel || "Live App"}
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      ) : (
                        <Link className="portfolio-open-link" href={`/projects/${project.slug}`}>
                          <Search className="h-4 w-4" />
                          Open Project
                          <ArrowUpRight className="h-4 w-4" />
                        </Link>
                      )}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
