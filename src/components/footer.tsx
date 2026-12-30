import Image from "next/image";
import Link from "next/link";
import { CopyEmail } from "@/components/copy-email";
import { profiles, site } from "@/content/site";
import sketch from "../../brand/portrait-sketch-night.svg";

export function Footer() {
  return (
    <footer className="velvet foot">
      <div className="wrap grid items-end gap-12 pt-(--section) lg:grid-cols-[7fr_4fr]">
        <div className="grid justify-items-start gap-8 pb-10 lg:pb-(--section)">
          <h2 className="ask text-step-3">Have a project in mind?</h2>
          <p className="ask max-w-[32rem] text-step-1 leading-normal">Tell me what your business needs to run better. A few sentences are enough to start.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link className="ask button" href="/contact">
              Book a call
            </Link>
            <span className="flex items-center gap-3">
              <a className="link py-2 font-medium" href={`mailto:${site.email}`}>
                {site.email}
              </a>
              <CopyEmail email={site.email} />
            </span>
          </div>
          <ul className="flex flex-wrap gap-x-7">
            {profiles.map((profile) => (
              <li key={profile.label}>
                <a className="link inline-block py-2.5" href={profile.href} rel="me">
                  {profile.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <Image src={sketch} alt="Line drawing of Ammar with candlelight in one lens" unoptimized className="mx-auto h-auto w-full max-w-76" />
      </div>
    </footer>
  );
}
