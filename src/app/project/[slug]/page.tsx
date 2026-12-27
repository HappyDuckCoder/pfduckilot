import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import BarChart from "@/components/site/BarChart";
import ContactFooter from "@/components/site/ContactFooter";
import { getProject, projects } from "@/lib/portfolio";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export const generateStaticParams = () =>
  projects.map(({ slug }) => ({ slug }));

export const generateMetadata = async ({
  params,
}: PageProps): Promise<Metadata> => {
  const project = getProject((await params).slug);
  if (!project) return {};
  const title = `${project.title} | Tran Hai Duc`;
  const url = `/project/${project.slug}`;
  return {
    title,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: project.summary,
      url,
      images: ["/og.png"],
    },
  };
};

const ProjectPage = async ({ params }: PageProps) => {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <div className="site case">
      <main>
        <header className="band">
          <div className="in">
            <Link href="/#work">Back to all work</Link>
            <h1>{project.title}</h1>
            <p className="lead">{project.problem}</p>
            <div className="row">
              <a className="btn main" href={project.link.href}>
                {project.link.label}
              </a>
              {project.extraLinks?.map((link) => (
                <a className="btn" key={link.href} href={link.href}>
                  {link.label}
                </a>
              ))}
            </div>
            <dl className="facts">
              <div>
                <dt>My role</dt>
                <dd>{project.role}</dd>
              </div>
              <div>
                <dt>Team</dt>
                <dd>{project.team}</dd>
              </div>
              <div>
                <dt>Built with</dt>
                <dd>{project.tech.join(", ")}</dd>
              </div>
            </dl>
          </div>
        </header>

        <section className="band dark">
          <div className="in">
            {project.image && (
              <Image
                className="wide"
                src={project.image.src}
                alt={project.image.alt}
                sizes="(max-width: 1240px) 92vw, 1240px"
                priority
              />
            )}
            <h2>How it works</h2>
            <ol className="steps">
              {project.steps.map((step) => (
                <li key={step.title}>
                  <h3>{step.title}</h3>
                  <p className="soft">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="band">
          <div className="in about">
            <div>
              <h2>What I did</h2>
              <ul className="did">
                {project.did.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2>What came of it</h2>
              <p>{project.outcome}</p>
              {project.charts && <BarChart charts={project.charts} />}
              {project.caveat && <p className="soft">{project.caveat}</p>}
            </div>
          </div>
          <div className="in next">
            <Link href={`/project/${next.slug}`}>Next: {next.title}</Link>
          </div>
        </section>
      </main>
      <ContactFooter />
    </div>
  );
};

export default ProjectPage;
