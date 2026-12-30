import type { Metadata } from "next";
import Image from "next/image";
import { Flame } from "@/components/marks";
import { PhotoLoop } from "@/components/photo-loop";
import { Rise } from "@/components/rise";
import { events, facts, gallery } from "@/content/leadership";

export const metadata: Metadata = {
  title: "Leadership",
  description: "How Ammar Ibne Saif led IDRAAK 2.0, an all-Pakistan literary festival, and IN'IKAAS, the first magazine of the COMSATS Literary Society.",
  alternates: { canonical: "/leadership" },
};

export default function Leadership() {
  return (
    <>
      <div className="velvet">
        <div className="wrap top grid gap-6">
          <h1>
            <Rise text="Leading people, budgets and deadlines" />
          </h1>
          <p>I am president of the COMSATS Literary Society for 2026-27. With a student team, I have taken a national festival and a magazine from idea to opening night.</p>
          <dl className="facts mt-8" data-reveal="group">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt data-count>{fact.value}</dt>
                <dd>{fact.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="wrap grid gap-(--section) py-(--section)">
        {events.map((event) => (
          <section key={event.name} className="event">
            <div className="pic pane" data-reveal="wipe">
              <Image src={event.photo.src} alt={event.photo.alt} sizes="(min-width: 60rem) 50vw, 90vw" />
            </div>
            <div className="words grid gap-5" data-reveal="group">
              <div>
                <h2 className="text-step-2">{event.name}</h2>
                <p className="mt-3 text-(--quiet)">
                  {event.role}
                  <br />
                  {event.when}
                </p>
              </div>
              <p>{event.text}</p>
              <ul className="checks">
                {event.did.map((item) => (
                  <li key={item}>
                    <Flame />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>

      <section aria-labelledby="photos" className="velvet py-(--section)">
        <h2 id="photos" className="wrap mb-10 text-step-3" data-reveal="up">
          On the night
        </h2>
        <PhotoLoop photos={gallery} />
      </section>

      <section aria-labelledby="same" className="wrap grid gap-x-16 gap-y-6 py-(--section) lg:grid-cols-[5fr_7fr]">
        <h2 id="same" className="text-step-3" data-reveal="up">
          What this means for your project
        </h2>
        <div className="grid max-w-[40rem] gap-5" data-reveal="group">
          <p>You get someone who plans the work, keeps people informed and is used to a date that cannot move. I write things down, agree who does what, and say early when something is at risk.</p>
          <p className="text-(--quiet)">I also speak in public: Model UN, where I earned a Special Mention, declamation, and bait-bazi, the Urdu verse contest.</p>
        </div>
      </section>
    </>
  );
}
