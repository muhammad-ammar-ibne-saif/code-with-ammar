import type { Metadata } from "next";
import { Calendar } from "@/components/calendar";
import { ContactForm } from "@/components/contact-form";
import { CopyEmail } from "@/components/copy-email";
import { Rise } from "@/components/rise";
import { WhatsAppIcon } from "@/components/whatsapp";
import { calLink, phone, site, whatsapp } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book a call with Ammar Ibne Saif or send a message about a website, business system, mobile app or automation.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <>
      <div className="velvet">
        <div className="wrap top grid gap-6">
          <h1>
            <Rise text="Let's talk about your project" />
          </h1>
          <p>{calLink ? "Pick a time that suits you, or send a message and I will reply by email." : "Send a message with a few details, and add a time if you would like a call."}</p>
        </div>
      </div>
      {calLink && (
        <section aria-labelledby="book" className="wrap pt-(--section)">
          <h2 id="book" className="mb-8 text-step-3">
            Book a call
          </h2>
          <Calendar link={calLink} />
        </section>
      )}
      <div className="wrap grid gap-14 py-(--section) lg:grid-cols-[7fr_4fr] lg:gap-24">
        <section aria-labelledby="write">
          <h2 id="write" className="mb-8 text-step-3">
            Send a message
          </h2>
          <ContactForm askForTime={!calLink} />
        </section>
        <aside className="grid content-start gap-8" data-reveal="group">
          <div>
            <h2 className="text-step-1">Email</h2>
            <p className="mt-2 flex items-center gap-3">
              <a className="link py-2 break-all" href={`mailto:${site.email}`}>
                {site.email}
              </a>
              <CopyEmail email={site.email} />
            </p>
          </div>
          <div>
            <h2 className="text-step-1">WhatsApp</h2>
            <p className="mt-2">
              <a className="link inline-flex items-center gap-2.5 py-2" href={whatsapp("Hi Ammar, I would like to talk about a project.")} target="_blank" rel="noopener">
                <WhatsAppIcon className="size-5" />
                {phone.shown}
              </a>
            </p>
          </div>
          <div>
            <h2 className="text-step-1">Based in</h2>
            <p className="mt-2 text-(--quiet)">Lahore, Pakistan (UTC+5). I work with clients in the UK and elsewhere online.</p>
          </div>
          <div>
            <h2 className="text-step-1">Helpful to include</h2>
            <p className="mt-2 text-(--quiet)">What your business does, what is not working today, and when you need it.</p>
          </div>
        </aside>
      </div>
    </>
  );
}
