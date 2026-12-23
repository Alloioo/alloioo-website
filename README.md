# Alloioo website

The Alloioo company website: Home, About us, Services, Resources and Contact us. Built with [Astro](https://astro.build) from the Figma file "Alloioo Website".

## Run it

You need Node.js 22.23.4 or newer.

```
npm install
npm run dev
```

Open http://localhost:4321. `npm run build` makes the finished site in `dist/`.

## Change the content

| To change | Edit |
| --- | --- |
| Phone, email, social links, team, projects, gallery, events, services | `src/data/site.ts` |
| Other words on a page | the page in `src/pages/` |
| Colours, type and spacing | `src/styles/global.css` |
| Photos | add them to `public/images/`, then write the path in `src/data/site.ts` |

## Before going live

- [ ] Facebook and YouTube addresses (the links stay hidden until these are filled in)
- [ ] Team names, roles and portraits
- [ ] Two projects, three gallery photos and the events
- [ ] The map on the contact page, once the street address is confirmed

## How the contact form works

The site has no server. "Send message" opens WhatsApp with the message already written, and "Send it by email" does the same in the visitor's email app. The visitor presses send there.

## Publish

On [Vercel](https://vercel.com), import the repository and accept the defaults. `vercel.json` adds the security headers. On another host, set `SITE_URL` to the site's address when building, and add the same headers there.
