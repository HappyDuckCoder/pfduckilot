import Image from "next/image";
import Link from "next/link";
import BarChart from "@/components/site/BarChart";
import ContactFooter from "@/components/site/ContactFooter";
import portrait from "@/assets/portrait.jpg";
import duck from "@/assets/duck.jpg";
import highfive from "@/assets/highfive.jpg";
import {
  SITE_URL,
  experience,
  facts,
  profile,
  projects,
  skills,
} from "@/lib/portfolio";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  alternateName: [profile.handle, "HappyDuckCoder"],
  jobTitle: "AI and full-stack engineer",
  url: SITE_URL,
  sameAs: [profile.github, profile.linkedin],
};

const Home = () => (
  <div className="site">
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
    />

    <header className="band" id="home">
      <div className="in">
        <h1>
          <span>HI THERE -</span> <span>I&apos;M DUCKILOT</span>
        </h1>
        <div className="hero">
          <div className="portrait">
            <Image
              src={portrait}
              alt="Tran Hai Duc outdoors at sunset"
              sizes="(max-width: 620px) 92vw, (max-width: 900px) 38vw, 290px"
              priority
            />
          </div>
          <div className="intro">
            <p>
              <strong>Tran Hai Duc, AI and full-stack engineer</strong>I build
              AI products end to end: retrieval, RAG and model serving, plus the
              web and desktop apps people use them in. I work part-time at
              OptimAI Network and study Computer Vision at HCMUS.
            </p>
            <p className="soft">
              Looking for an AI engineering role. Based in Ho Chi Minh City.
            </p>
            <div className="row">
              <a className="btn main" href={profile.cv} download>
                Download CV
              </a>
              <a className="btn" href="#contact">
                Get in touch
              </a>
            </div>
          </div>
          <div className="patch">
            <Image
              src={duck}
              alt="Duckilot, a felt duck in a pilot's cap and red scarf"
              sizes="240px"
              priority
            />
          </div>
        </div>
        <dl className="facts">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.value}</dt>
              <dd>{fact.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </header>

    <main>
      <section className="band dark" id="work">
        <div className="in">
          <div className="head">
            <h2>Selected work</h2>
            <p className="soft">
              Four projects, what I did on each, and what changed.
            </p>
          </div>
          {projects
            .filter((project) => project.featured)
            .map((project) => (
              <article className="job" key={project.slug}>
                <div className="visual">
                  {project.image ? (
                    <Image
                      src={project.image.src}
                      alt={project.image.alt}
                      sizes="(max-width: 900px) 92vw, 700px"
                    />
                  ) : (
                    <BarChart charts={project.charts ?? []} />
                  )}
                </div>
                <div>
                  <p className="meta">{project.meta}</p>
                  <h3>
                    <Link href={`/project/${project.slug}`}>
                      {project.title}
                    </Link>
                  </h3>
                  <p className="text">{project.summary}</p>
                  <p className="meta">{project.tech.join(", ")}</p>
                  <p className="links">
                    <Link
                      href={`/project/${project.slug}`}
                      aria-label={`How ${project.title} works`}
                    >
                      How it works
                    </Link>
                    <a href={project.link.href}>{project.link.label}</a>
                  </p>
                </div>
              </article>
            ))}
          <ul className="small">
            {projects
              .filter((project) => !project.featured)
              .map((project) => (
                <li key={project.slug}>
                  <b>{project.title}</b>
                  <span className="soft">{project.summary}</span>
                  <Link
                    href={`/project/${project.slug}`}
                    aria-label={`How ${project.title} works`}
                  >
                    How it works
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      </section>

      <section className="band" id="experience">
        <div className="in">
          <div className="head">
            <h2>Flight log</h2>
            <p className="soft">
              One year at OptimAI Network, a decentralized platform for AI agent
              data, alongside my degree.
            </p>
          </div>
          <ol className="path">
            {experience.map((stop) => (
              <li className="stop" key={stop.title}>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                >
                  <path d="M50 0C-10 35 110 65 50 100" />
                </svg>
                <div>
                  <h3>{stop.title}</h3>
                  <p className="soft">
                    {stop.place}
                    <br />
                    {stop.period}
                  </p>
                </div>
                <ul>
                  {stop.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band dark" id="awards">
        <div className="in">
          <h2>Awards</h2>
          <div className="wins">
            <article>
              <div className="pic ledger">
                <b>2nd</b>
                <p>of 1,500+ participants</p>
                <ul aria-label="Who BelieveLedger connects">
                  <li>Small business</li>
                  <li>BelieveLedger</li>
                  <li>Bank</li>
                </ul>
              </div>
              <h3>2nd place, Attacker 2026</h3>
              <p>
                Fintech competition with entrants from about 92 universities.
                Our team of 4 built BelieveLedger, a credit platform for small
                businesses. I wrote the first backend API and redesigned the
                bank portal.
              </p>
              <a href="https://uel.edu.vn/sinh-vien-uel-chinh-phuc-giai-nhat-cuoc-thi-attacker-2026">
                Results, team MegaMind (Vietnamese)
              </a>
            </article>
            <article>
              <Image
                className="pic"
                src={highfive}
                alt="Team High Five on stage with the first-place trophy"
                sizes="(max-width: 620px) 92vw, 590px"
              />
              <h3>1st place, HCMUS AI Innovation 2024</h3>
              <p>
                Smart glasses that warn visually impaired people of hazards,
                read text and recognize faces. Built by a team of 5.
              </p>
              <a href="https://www.facebook.com/fit.hcmus/photos/nh%C3%B3m-high-five-g%E1%BB%93m-5-th%C3%A0nh-vi%C3%AAn-nguy%E1%BB%85n-anh-th%C6%B0-ch%C6%B0%C6%A1ng-tr%C3%ACnh-ch%E1%BA%A5t-l%C6%B0%E1%BB%A3ng-cao-nguy%E1%BB%85/917549670408163/">
                Faculty announcement (Vietnamese)
              </a>
            </article>
          </div>
        </div>
      </section>

      <section className="band" id="about">
        <div className="in about">
          <div>
            <h2>Behind the goggles</h2>
            <p>
              Duckilot is duck plus pilot. I like owning a feature the whole
              way: the model, the API it runs behind, and the screen someone
              clicks.
            </p>
            <p>
              I trust numbers over demos. When a part of a model doesn&apos;t
              help, I take it out: in my{" "}
              <Link href="/project/video-summarization">
                video summarization project
              </Link>
              , dropping temporal attention improved the result.
            </p>
          </div>
          <dl className="skills">
            {skills.map((skill) => (
              <div key={skill.title}>
                <dt>{skill.title}</dt>
                <dd className="soft">{skill.items}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </main>

    <ContactFooter />
  </div>
);

export default Home;
