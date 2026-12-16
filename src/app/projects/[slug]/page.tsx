import { ArrowLeft, ArrowUpRight, CheckCircle2, Layers3, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { AnimationRuntime } from "@/app/components/AnimationRuntime";
import { SiteHeader } from "@/app/components/SiteHeader";
import { getProjectBySlug, projects } from "@/app/projects/project-data";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.title,
    description: project.summary,
    keywords: project.categories,
    openGraph: {
      title: `${project.title} | TechSpiderHunter`,
      description: project.summary,
      images: project.image ? [project.image] : undefined,
      type: "article",
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const relatedProjects = projects.filter((item) => item.slug !== project.slug).slice(0, 3);

  return (
    <main className="page-shell project-page-shell min-h-svh bg-[#F6F8FC] text-[#07142B]">
      <AnimationRuntime />
      <SiteHeader />

      <section className="project-detail-hero relative overflow-hidden px-6 py-14 lg:px-10" data-reveal>
        <div className="project-detail-glow" aria-hidden="true" />
        <div className="mx-auto grid max-w-[1460px] gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="project-detail-copy">
            <Link className="project-back-link" href="/projects">
              <ArrowLeft className="h-4 w-4" />
              Back to Projects
            </Link>
            <p>{project.eyebrow}</p>
            <h1>{project.title}</h1>
            <span>{project.summary}</span>
            <div className="project-detail-actions">
              {project.liveUrl ? (
                <a href={project.liveUrl} rel="noreferrer" target="_blank">
                  {project.liveLabel || "View Live App"}
                  <ArrowUpRight className="h-5 w-5" />
                </a>
              ) : null}
              <Link href="/contact">
                Build Similar Project
                <ArrowUpRight className="h-5 w-5" />
              </Link>
              <Link href="/projects">
                View All Projects
              </Link>
            </div>
          </div>

          <div className="project-detail-visual">
            <div className="project-detail-visual-grid" aria-hidden="true" />
            {project.image ? (
              <Image
                alt={project.title}
                className="project-detail-image"
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                src={project.image}
              />
            ) : (
              <div className="project-detail-icon-panel">
                <project.icon className="h-20 w-20" />
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="project-story-section relative overflow-hidden px-6 py-12 lg:px-10" data-reveal>
        <div className="mx-auto grid max-w-[1460px] gap-8 lg:grid-cols-[0.72fr_1.28fr]">
          <aside className="project-story-sidebar" data-reveal>
            <span>Project Category</span>
            <div>
              {project.categories.map((category) => (
                <small key={category}>{category}</small>
              ))}
            </div>
          </aside>
          <article className="project-story-content" data-reveal>
            <p>Long Description</p>
            <h2>Project overview and business value</h2>
            {project.description.map((paragraph) => (
              <span key={paragraph}>{paragraph}</span>
            ))}
          </article>
        </div>
      </section>

      <section className="project-features-section relative overflow-hidden px-6 py-12 lg:px-10" data-reveal>
        <div className="mx-auto max-w-[1460px]">
          <div className="project-page-heading">
            <p>Key Features</p>
            <h2>Everything needed for a production-ready digital product.</h2>
          </div>
          <div className="project-feature-grid">
            {project.features.map((feature, index) => (
              <div
                className="project-feature-item"
                data-reveal
                key={feature}
                style={{ "--reveal-delay": `${index * 25}ms` } as CSSProperties}
              >
                <CheckCircle2 className="h-4 w-4" />
                {feature}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="project-stack-section relative overflow-hidden px-6 py-12 lg:px-10" data-reveal>
        <div className="mx-auto max-w-[1460px]">
          <div className="project-page-heading">
            <p>Technology Stack</p>
            <h2>Modern tools selected for performance, security, and scale.</h2>
          </div>
          <div className="project-stack-grid">
            {project.techGroups.map((group, index) => (
              <article
                className="project-stack-card"
                data-reveal
                key={group.title}
                style={{ "--reveal-delay": `${index * 55}ms` } as CSSProperties}
              >
                <div>
                  <Layers3 className="h-5 w-5" />
                  <h3>{group.title}</h3>
                </div>
                <div>
                  {group.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="project-related-section relative overflow-hidden px-6 py-12 lg:px-10" data-reveal>
        <div className="mx-auto max-w-[1460px]">
          <div className="project-page-heading">
            <p>More Projects</p>
            <h2>Explore related work from TechSpiderHunter.</h2>
          </div>
          <div className="project-related-grid">
            {relatedProjects.map((item) => (
              <Link className="project-related-card" href={`/projects/${item.slug}`} key={item.slug}>
                <ShieldCheck className="h-5 w-5" />
                <span>{item.eyebrow}</span>
                <strong>{item.title}</strong>
                <small>Open Project</small>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
