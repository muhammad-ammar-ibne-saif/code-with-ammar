import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { Flame } from "@/components/marks";
import { Plate } from "@/components/project-card";
import { Rise } from "@/components/rise";
import { WhatsAppIcon } from "@/components/whatsapp";
import { projects } from "@/content/projects";
import { whatsapp } from "@/content/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  return { title: project.name, description: project.summary, alternates: { canonical: `/work/${slug}` } };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  const project = projects[index];
  if (!project) notFound();
  const next = projects[(index + 1) % projects.length];

  return (
    <article>
      <div className="velvet">
        <div className="wrap top grid justify-items-start gap-6">
          <h1>
            <Rise text={project.name} />
          </h1>
          <p>{project.summary}</p>
          {project.link && (
            <a className="button" href={project.link.href}>
              {project.link.label}
            </a>
          )}
        </div>
      </div>

      <div className="wrap grid gap-14 py-(--section) lg:grid-cols-[7fr_4fr] lg:gap-24">
        <div className="grid gap-12">
          <section className="grid gap-4" data-reveal="up">
            <h2 className="text-step-2">The need</h2>
            <p>{project.need}</p>
          </section>
          <section className="grid gap-5" data-reveal="up">
            <h2 className="text-step-2">What I built</h2>
            <ul className="checks" data-reveal="group">
              {project.built.map((item) => (
                <li key={item}>
                  <Flame />
                  {item}
                </li>
              ))}
            </ul>
          </section>
          <section className="grid gap-4" data-reveal="up">
            <h2 className="text-step-2">Where it stands</h2>
            <p>{project.result}</p>
          </section>
        </div>
        <dl className="grid content-start gap-7" data-reveal="group">
          <div>
            <dt className="font-semibold">My part</dt>
            <dd className="text-(--quiet)">{project.role}</dd>
          </div>
          <div>
            <dt className="font-semibold">Type of work</dt>
            <dd className="text-(--quiet)">{project.kinds.join(", ")}</dd>
          </div>
          <div>
            <dt className="font-semibold">Built with</dt>
            <dd className="text-(--quiet)">{project.stack.join(", ")}</dd>
          </div>
        </dl>
      </div>

      <section aria-label="Screens" className="wrap grid gap-8 pb-(--section)">
        {(project.wide || project.phone) && <Plate project={project} large />}
        {project.extra && <Image className="frame border border-(--line)" src={project.extra.src} alt={project.extra.alt} sizes="90vw" quality={85} />}
        {project.phones && (
          <>
            <div className="rounded-(--radius) bg-(--plate) p-[6%]" data-reveal="plate" style={{ "--plate": project.color } as CSSProperties}>
              <div className="phones" data-reveal="group">
                {project.phones.map((shot) => (
                  <Image key={shot.alt} src={shot.src} alt={shot.alt} sizes="(min-width: 48rem) 26vw, 42vw" quality={85} />
                ))}
              </div>
            </div>
            <p className="text-(--quiet)">{project.phonesNote}</p>
          </>
        )}
        {project.steps && (
          <ol className="steps" data-reveal="group">
            {project.steps.map((step) => (
              <li key={step.name}>
                <b>{step.name}</b>
                <span>{step.detail}</span>
              </li>
            ))}
          </ol>
        )}
      </section>

      <section aria-labelledby="offer" className="offer">
        <div className="wrap" data-reveal="group">
          <h2 id="offer" className="text-step-3">
            {project.offer.ask}
          </h2>
          <p className="max-w-[36rem] text-step-1 leading-normal">{project.offer.text}</p>
          <div className="flex flex-wrap gap-4">
            <Link className="button" href="/contact">
              Book now
            </Link>
            <a className="button ghost" href={whatsapp(project.offer.message)} target="_blank" rel="noopener">
              <WhatsAppIcon className="mr-2.5 size-5" />
              Contact now
            </a>
          </div>
        </div>
      </section>

      <div className="border-t border-(--line)">
        <div className="wrap flex flex-wrap items-baseline justify-between gap-4 py-12">
          <Link className="link py-2 font-medium" href="/work">
            All projects
          </Link>
          <Link className="link py-2 font-display text-step-2" href={`/work/${next.slug}`}>
            Next: {next.name}
          </Link>
        </div>
      </div>
    </article>
  );
}
