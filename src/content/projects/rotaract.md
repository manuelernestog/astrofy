---
title: "Rotaract Sarape Saltillo"
slug: "rotaract-sarape-saltillo"
description: "Website I designed and developed for a community service club in Saltillo, Mexico."
pubDate: "Dec 11 2026"
heroImage: "./assets/rotaract/thumbnail.png"
badge: "Featured"
featured: true
tags: ["UX", "Astro", "TypeScript", "Tailwind", "Figma"]
---

> [Visit the live site](https://rotaract-sarape.netlify.app/) or [see the code on GitHub](https://github.com/Axolodev/rotaract)

Rotaract Club Sarape Saltillo organizes volunteer work in Saltillo, Mexico. This is the club's website: a single page, in Spanish, that introduces the club, shows its projects, and invites people to join.

I'm a member of the club, and creating a website for it was my idea. I designed it in Figma and then developed it. The design has a scrapbook look, where photos are taped over rotated sheets of colored paper.

## Highlights

- **Scrapbook photos**: Every photo on the site comes from one reusable component that handles the paper, the tape, and an optional polaroid frame with a caption.
- **Animated collage**: The seven photos in the header change independently, each one after a random wait of three to five seconds.
- **Control over motion**: Visitors can turn the animations off from the page, and the site also respects the reduced motion setting of their device.
- **Ready to grow**: All the text lives outside the components, so new languages can be added. Sveltia CMS is also set up, although it's not in use yet. The next step is to connect the content to it, so the club can edit the site on its own.

## Tech stack

- Astro
- TypeScript
- Tailwind CSS
- DaisyUI
- Sveltia CMS
- Figma
- Netlify

## Images

![Home page. A collage of volunteer photos, taped over colored paper, surrounds a purple card with the club's name and a button to take action.](./assets/rotaract/home.png)

Home page

![Projects section. It has one large card for the current project, and a smaller one for a past project.](./assets/rotaract/projects.png)

Projects section
