import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import portrait from "@/assets/portrait.webp";
import { Candlelight } from "@/components/candlelight";
import { Flame } from "@/components/marks";
import { ProjectCard } from "@/components/project-card";
import { SiteCheck } from "@/components/site-check";
import { ToolBand } from "@/components/tool-band";
import { Rise } from "@/components/rise";
import { events } from "@/content/leadership";
import { projects, services } from "@/content/projects";
import { profiles, site } from "@/content/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  email: `mailto:${site.email}`,
  jobTitle: "Full-stack software engineer",
  address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" },
  sameAs: profiles.map((profile) => profile.href),
};

export default function Home() {
  return (
    <>
      <Candlelight>
        <div className="wrap hero">
          <div className="hero-copy">
            <h1>
              <Rise text="Full-stack engineer for the systems businesses run on" />
            </h1>
            <p>I&apos;m Ammar Ibne Saif. I design and build websites, business systems, mobile apps and automation, from first sketch to live product.</p>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
              <Link className="button" href="/contact">
                Book a call
              </Link>
              <Link className="link py-2 font-semibold" href="/work">
                See the work
              </Link>
            </div>
          </div>
          <div className="figure">
            <Flame />
            <div>
              <Image src={portrait} alt="Ammar, in glasses and a black shirt" preload sizes="(min-width: 60rem) 34rem, 23rem" quality={85} />
            </div>
          </div>
        </div>
      </Candlelight>

      <section aria-labelledby="selected" className="wrap py-(--section)">
        <div className="mb-12 flex flex-wrap items-baseline justify-between gap-4" data-reveal="up">
          <h2 id="selected" className="text-step-3">
            Selected work
          </h2>
          <Link className="link py-2 font-semibold" href="/work">
            All projects
          </Link>
        </div>
        <ul className="cards lead">
          {projects.slice(0, 5).map((project, index) => (
            <li key={project.slug}>
              <ProjectCard project={project} large={index === 0} />
            </li>
          ))}
        </ul>
      </section>

      <ToolBand />

      <section aria-labelledby="services" className="bg-(--mist)">
        <div className="wrap py-(--section)">
          <h2 id="services" className="mb-10 text-step-3" data-reveal="up">
            What I build
          </h2>
          <ul>
            {services.map((service) => (
              <li key={service.name} className="service" data-reveal="row">
                <h3 className="text-step-2">{service.name}</h3>
                <p>{service.text}</p>
                <p className="text-(--quiet)">{service.tools}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="check" aria-labelledby="check-title" className="offer">
        <div className="wrap check">
          <div className="grid content-start gap-5" data-reveal="group">
            <h2 id="check-title" className="text-step-3">
              Is your website winning you work?
            </h2>
            <p className="max-w-[30rem] text-step-1 leading-normal">Take the free one-minute check. Six quick questions, then a score and the fixes to start with.</p>
            <p>No email needed. Your answers stay on this page unless you choose to send them to me.</p>
          </div>
          <SiteCheck />
        </div>
      </section>

      <section aria-labelledby="lead" className="wrap grid items-center gap-10 py-(--section) lg:grid-cols-[7fr_5fr] lg:gap-16">
        <div className="pane" data-reveal="wipe">
          <Image src={events[0].photo.src} alt={events[0].photo.alt} className="frame max-h-136 object-cover" sizes="(min-width: 60rem) 50vw, 90vw" />
        </div>
        <div className="grid justify-items-start gap-5" data-reveal="group">
          <h2 id="lead" className="text-step-3">
            I lead teams, too
          </h2>
          <p>
            As president of the COMSATS Literary Society I led a festival with 1,500 people at its mushaira and more than 150 delegates from across Pakistan. The skills are the
            same ones a project needs: planning, people, budgets and a fixed date.
          </p>
          <Link className="link py-2 font-semibold" href="/leadership">
            Read about the events
          </Link>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
    </>
  );
}
