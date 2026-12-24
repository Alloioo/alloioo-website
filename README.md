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

## Hidden until ready

These are off the site for now. In `src/data/site.ts`, fill in each one and delete `hidden: true` to show it.

- [ ] Check that the Facebook page opens for people who are signed out
- [ ] Team names, roles and portraits
- [ ] Two projects, three gallery photos and the events
- [ ] The map on the contact page: add a picture of the map and write its path in `contact.map`

## How the contact form works

The site has no server. "Send message" opens WhatsApp with the message already written, and "Send it by email" does the same in the visitor's email app. The visitor presses send there.

## Publish

On [Vercel](https://vercel.com), import the repository and accept the defaults. `vercel.json` adds the security headers. On another host, add the same headers there.

The site's main address is set in `astro.config.mjs`. Change it there when Alloioo gets its own domain.
