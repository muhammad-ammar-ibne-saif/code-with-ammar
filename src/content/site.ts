// On Vercel this is the live address, and it becomes your own domain once that is connected.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "code-with-ammar.com";

export const site = {
  url: `https://${host}`,
  name: "Muhammad Ammar Ibne Saif",
  email: "ammaribnesaif@gmail.com",
  title: "Ammar Ibne Saif, full-stack software engineer",
  description:
    "Full-stack software engineer in Lahore. I build websites, business systems, mobile apps and automation with Next.js, React, Node.js and React Native.",
};

/** Your Cal.com booking link, such as "ammar/30min". Set NEXT_PUBLIC_CAL_LINK to turn the calendar on. */
export const calLink = process.env.NEXT_PUBLIC_CAL_LINK ?? "";

/** Opens a WhatsApp chat with the message already written. */
export const phone = { shown: "+92 324 0631513", digits: "923240631513" };
export const whatsapp = (message: string) => `https://wa.me/${phone.digits}?text=${encodeURIComponent(message)}`;

export const nav = [
  { href: "/work", label: "Work" },
  { href: "/leadership", label: "Leadership" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const profiles = [
  { label: "GitHub", href: "https://github.com/muhammad-ammar-ibne-saif" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/muhammad-ammar-ibne-saif/" },
  { label: "Upwork", href: "https://www.upwork.com/freelancers/~016468afd7e9f7ab25" },
  { label: "Fiverr", href: "https://www.fiverr.com/mammar6058" },
  { label: "Instagram", href: "https://www.instagram.com/ammar_ibne_saif/" },
  { label: "Medium", href: "https://medium.com/@muhammad-ammar-ibne-saif" },
];
