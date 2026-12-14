---
title: "G3co"
slug: "g3co"
description: "Web app for designing 3D-printable business cards with QR codes and NFC chips."
pubDate: "Oct 24 2026"
heroImage: "./assets/g3co/thumbnail.png"
badge: "Featured"
featured: true
tags: ["React", "Next.js", "TypeScript", "Three.js", "Tailwind", "Open Source"]
---

> [Try this project live!](https://g3co.robruizr.dev/) or [see the code on GitHub](https://github.com/Axolodev/g3co)

G3co (pronounced "Gecko" 🦎) is a web app for designing business cards that you can 3D print. You adjust the card in a form, see the result in 3D right away, and download it as an `.stl` file.

I created it to learn more about managing 3D objects with React Three Fiber. The project is in alpha.

## Features

- **Custom cards**: Change the size, thickness, and rounded corners of the card, and add your own text.
- **QR code**: Turn a link or any other text into a raised QR code, with control over its size, border, and error correction.
- **NFC slot**: Leave a space inside the card for an NFC chip. The slot is cut out of the card's 3D model.
- **Downloads**: Get the whole card as a single `.stl` file, or a `.zip` with the card, text, and QR code as separate models.
- **Personalization**: Use the app in English or Spanish, and choose from ten themes. Your design is saved in the browser, so you can continue later.

## Outcome

More than 50 people used G3co in the first few weeks after its launch. I also used it to design and print my own business card:

![A hand holding a white 3D-printed business card with raised black text and a QR code. The text says: Roberto Reyes, He/him, Software Eng., UX Researcher.](./assets/g3co/printed-card.png)

My own business card, designed with G3co and 3D printed

## Tech stack

- **Frontend**: React, Next.js, TypeScript, Tailwind CSS, DaisyUI
- **3D**: Three.js, React Three Fiber
- **State management**: Zustand
- **Translations**: next-intl
- **Testing**: Vitest, Testing Library, Storybook

## Images

![G3co's editor. A form with the card's measurements and text is on the left, and a preview of the card with a QR code is on the right.](./assets/g3co/editor.png)

Card editor

![The same editor with the card rotated in the preview, which shows the raised text and QR code.](./assets/g3co/preview-3d.png)

The preview can be rotated to see the card from any angle
