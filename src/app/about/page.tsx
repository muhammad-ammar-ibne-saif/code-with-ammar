import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import portrait from "@/assets/portrait.webp";
import { Flame } from "@/components/marks";
import { Rise } from "@/components/rise";
import { tools } from "@/content/tools";

export const metadata: Metadata = {
  title: "About",
  description: "Ammar Ibne Saif is a full-stack engineer in Lahore, co-founder of Cloudrika Technologies and founder of TechOnSkills.",
  alternates: { canonical: "/about" },
};

const roles = [
  { name: "Cloudrika Technologies", what: "Co-founder and CEO", detail: "Websites, booking and growth for clinics" },
  { name: "TechOnSkills", what: "Founder", detail: "Online school for web, mobile, design and AI courses" },
  { name: "COMSATS Literary Society", what: "President, 2026-27", detail: "National festival, magazine and student team" },
  { name: "Bureau of Statistics, Punjab", what: "Intern", detail: "Official statistics and data work" },
];

export default function About() {
  return (
    <>
      <div className="velvet">
        <div className="wrap grid items-end gap-10 lg:grid-cols-[7fr_4fr]">
          <div className="top grid gap-6">
            <h1>
              <Rise text="I build software and the companies around it" />
            </h1>
            <p>I am a full-stack engineer in Lahore. I like the whole job: understanding the business, designing the product, writing the code and looking after it once it is live.</p>
          </div>
          <div className="figure">
            <Flame />
            <div>
              <Image src={portrait} alt="Ammar, in glasses and a black shirt" sizes="(min-width: 60rem) 26rem, 23rem" quality={85} />
            </div>
          </div>
        </div>
      </div>

      <section aria-labelledby="roles" className="wrap py-(--section)">
        <h2 id="roles" className="mb-10 text-step-3" data-reveal="up">
          Where I work
        </h2>
        <ul>
          {roles.map((role) => (
            <li key={role.name} className="service" data-reveal="row">
              <h3 className="text-step-2">{role.name}</h3>
              <p>{role.what}</p>
              <p className="text-(--quiet)">{role.detail}</p>
            </li>
          ))}
        </ul>
        <div className="mt-14 grid max-w-[44rem] gap-4" data-reveal="group">
          <h2 className="text-step-2">Education and recognition</h2>
          <p>BS Statistics (Data Science), COMSATS University Lahore, in progress.</p>
          <p>Winner, Web Development Competition, Nexskill, 2024.</p>
        </div>
      </section>

      <section aria-labelledby="tools" className="bg-(--mist)">
        <div className="wrap py-(--section)">
          <h2 id="tools" className="mb-4 text-step-3" data-reveal="up">
            Tools I use
          </h2>
          <p className="mb-12 max-w-[40rem] text-(--quiet)" data-reveal="up">
            I pick the tool that fits the job, from hand-written code to the site builder a client already knows.
          </p>
          <dl className="tools">
            {tools.map((group) => (
              <div key={group.name} data-reveal="row">
                <dt className="text-step-1 font-semibold">{group.name}</dt>
                <dd>
                  <ul data-reveal="group">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-12">
            <Link className="link py-2 font-semibold" href="/work">
              See them in real projects
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
