import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { Project } from "@/content/projects";

export function Plate({ project, large = false }: { project: Project; large?: boolean }) {
  const size = large ? "(min-width: 60rem) 55vw, 80vw" : "(min-width: 60rem) 38vw, 75vw";
  return (
    <div className="plate" data-reveal="plate" style={{ "--plate": project.color } as CSSProperties}>
      <div className="depth">
      {project.wide && <Image className={project.phone ? "wide" : "wide solo"} src={project.wide.src} alt={project.wide.alt} sizes={size} quality={85} />}
      {project.phone && <Image className="phone" src={project.phone.src} alt={project.phone.alt} sizes="(min-width: 60rem) 15vw, 23vw" />}
      {project.phones && (
        <div className="trio">
          {project.phones.slice(0, 3).map((shot) => (
            <Image key={shot.alt} src={shot.src} alt={shot.alt} sizes="(min-width: 60rem) 14vw, 26vw" />
          ))}
        </div>
      )}
      {project.steps && (
        <ol aria-label={`How ${project.name} works`}>
          {project.steps.map((step) => (
            <li key={step.name}>{step.name}</li>
          ))}
        </ol>
      )}
      </div>
    </div>
  );
}

export function ProjectCard({ project, large }: { project: Project; large?: boolean }) {
  return (
    <article className="card">
      <Plate project={project} large={large} />
      <h3 data-reveal="up">
        <Link href={`/work/${project.slug}`}>{project.name}</Link>
      </h3>
      <p className="max-w-[34rem]" data-reveal="up">{project.summary}</p>
      <p className="text-step--1 text-(--quiet)" data-reveal="up">{project.stack.slice(0, 5).join(", ")}</p>
    </article>
  );
}
