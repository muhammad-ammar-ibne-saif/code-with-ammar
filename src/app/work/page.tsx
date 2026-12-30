import type { Metadata } from "next";
import Image from "next/image";
import type { CSSProperties } from "react";
import { ProjectCard } from "@/components/project-card";
import { Rise } from "@/components/rise";
import { WorkList } from "@/components/work-list";
import { kinds, moreSites, moreWork, projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Work",
  description: "Websites, business systems, mobile apps and automation built by Ammar Ibne Saif, with the need, the build and the stack behind each one.",
  alternates: { canonical: "/work" },
};

export default function Work() {
  return (
    <>
      <div className="velvet">
        <div className="wrap top grid gap-6">
          <h1>
            <Rise text="Work" />
          </h1>
          <p>Eight projects in detail. Each one explains what was needed, what I built and what it runs on.</p>
        </div>
      </div>
      <div className="wrap py-(--section)">
        <h2 className="sr-only">Projects</h2>
        <WorkList kinds={kinds} items={projects.map((project) => ({ id: project.slug, kinds: project.kinds, card: <ProjectCard project={project} /> }))} />
      </div>
      <section aria-labelledby="more" className="bg-(--mist)">
        <div className="wrap py-(--section)">
          <h2 id="more" className="mb-8 text-step-2" data-reveal="up">
            More sites I have worked on
          </h2>
          <ul className="mb-12 grid gap-x-8 gap-y-10 md:grid-cols-3">
            {moreSites.map((item) => (
              <li key={item.name} className="card">
                <div className="plate" data-reveal="plate" style={{ "--plate": item.color } as CSSProperties}>
                  <div className="depth">
                    <Image className="wide solo" src={item.src} alt={item.alt} sizes="(min-width: 48rem) 26vw, 75vw" />
                  </div>
                </div>
                <h3>
                  <a href={item.href}>{item.name}</a>
                </h3>
                <p className="text-(--quiet)">{item.what}</p>
              </li>
            ))}
          </ul>
          <ul className="grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3" data-reveal="group">
            {moreWork.map((item) => (
              <li key={item.name} className="py-3">
                <a className="link font-semibold" href={item.href}>
                  {item.name}
                </a>
                <span className="block text-(--quiet)">{item.what}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
