# code-with-ammar.com

Portfolio of Muhammad Ammar Ibne Saif. Next.js 16, React 19, TypeScript, Tailwind CSS 4.

## Run

```
npm install
npm run dev
```

Before publishing: `npm run typecheck`, `npm run lint`, `npm run build`, then `npm start` and `npm run qa -- http://localhost:3000`.

## Edit

| What | Where |
|---|---|
| Projects, services, client list | `src/content/projects.ts` |
| Events, facts and gallery photos | `src/content/leadership.ts` |
| Tools on the About page | `src/content/tools.ts` |
| Free website check questions and fixes | `src/content/check.ts` |
| Email, WhatsApp number, menu, profile links | `src/content/site.ts` |
| Colours and type sizes | `src/styles/tokens.css` |
| Logo and portrait files | `brand/` |

## Contact system

Copy `.env.example` to `.env.local` and fill it in. On Vercel, add the same names under Environment Variables, then deploy again.

- **Calendar:** make a free account at cal.com, connect Google Calendar, create an event such as 30min, then set `NEXT_PUBLIC_CAL_LINK` to `your-name/30min`. Until then the form asks for a good time instead.
- **Form:** make an account at resend.com with the address that should receive messages, create an API key and set `RESEND_API_KEY`. Until then the form opens the visitor's email app with the message filled in.
