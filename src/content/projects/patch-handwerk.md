---
title: "PATCH Handwerk"
slug: "patch-handwerk"
description: "Microlearning web app that teaches crafts businesses digital skills in tasks under 15 minutes. UX research, design and frontend lead for my MSc thesis."
pubDate: "Sep 08 2026"
heroImage: "./assets/patch/thumbnail.png"
badge: "Featured"
featured: true
tags: ["UX", "Next.js", "TypeScript", "Lead", "Figma", "Case study"]
---

> [Try the live demo](https://thesis-frontend-app-psi.vercel.app/digitalisation) or [see the frontend code on GitHub](https://github.com/Axolodev/thesis-frontend-app). The backend is offline, so some links in the demo are disabled.

## At a glance

- **The problem:** Crafts and trade businesses make up almost 30% of companies in Germany, but they are among the slowest to go digital. They're short on time, and most digital training doesn't fit around a workday.
- **My role:** UX researcher and lead engineer in a team of three, from May 2025 to August 2026. This was my MSc thesis project at the University of Siegen.
- **What I built:** The learning module of PATCH Handwerk. It is a bilingual (German and English) web app in Next.js that breaks digital skills into short tasks a craftsperson can finish in under 15 minutes, for example between jobs or while a machine is running.
- **The result:** 9 people evaluated it, and every round of feedback changed the design. In the craftspeople's tests, one participant failed 2 of 3 tasks because of a navigation problem. After the fixes, both people in a follow-up check completed every task.

**Stack:** Next.js 16, TypeScript, React, Material UI, MDX, Sveltia CMS, next-intl, Jest, Storybook, Vercel, and Figma for design.

## The problem

Digital tools could save a crafts business real time, for example by ordering materials by email or online instead of on paper. But 99.5% of crafts businesses in Germany are small or medium-sized, and they face barriers bigger companies don't: little time and money, cultural resistance to change, and gaps in digital skills. Support programmes exist, but they haven't worked well for this group.

My question was whether you could teach digital skills to craftspeople in pieces small enough to fit their day, and design the app so that people who aren't comfortable with technology can use it.

## My role and the team

PATCH Handwerk was a team project. This case study covers the part I owned.

**What I did:**

- All the user research for the learning module: interviews, expert reviews and usability tests
- The learning strategy and the design of the learning module, from paper sketches to the high-fidelity Figma prototype
- The frontend of the learning module: architecture, the base codebase, and the rules the AI coding agents worked by
- Supervising and reviewing every change, testing, deploying, and the follow-up changes after each test round

**What my teammates did:**

- One teammate built the NestJS backend.
- The other teammate led the main product design, outside the learning module.

## How I approached it

I worked in two phases, using a research method called *design science research*. In short: build something, test it with real people, learn, and improve it, then write down what worked so others can reuse it.

![Diagram of the two project phases. Phase one: research the problem through interviews and a literature review, design the app and learning strategy, review it with a digitalisation expert, then run a heuristic evaluation with UX experts. Phase two: redesign based on feedback, a demo usability test with a craftsperson, usability tests with more craftspeople, and a final reflection.](./assets/patch/research-process.png)

## Listening first

Before designing anything, I interviewed three craftspeople about how they work and what gets in their way. I grouped their answers in an *affinity diagram*: a board where you cluster notes until patterns appear.

The patterns were clear:

- Everyone named **time and task management** as an area where digital tools could help.
- Most mentioned **knowledge transfer**, meaning how know-how passes between colleagues.
- Communication through a **strict top-down hierarchy** slowed their work.
- All three described **resistance to change** in their trade. The literature on the subject agreed.
- Two said the most important thing about any app for craftspeople is a **simple, intuitive interface**.

Together with a literature review, these findings became eight requirements for the project, in three groups:

- **Learning:** short lessons, a flexible starting point, and building the skills of the employees, not just the business.
- **App:** easy for people with little tech experience, works on phones and desktops, copes with a weak network, and runs on low-end devices.
- **First focus:** knowledge transfer inside the business.

## Turning digital skills into 15-minute tasks

*Microlearning* means teaching in very small, self-contained lessons, each with a single goal. To decide what those lessons should be, I combined three things:

1. A framework that splits a crafts service business into its phases (getting customers, planning, doing the work, and follow-up), so each lesson matches real work.
2. The European Union's digital competence framework, DigComp 3.0, so each lesson builds a recognised digital skill.
3. *Microlearning maps*: a planning table that sets each lesson's task, how success is checked, its goal, what motivates the learner, and the format.

I took real tasks from those phases, sorted them by difficulty, and paired each with a matching digital skill. Then I broke them into tasks of under 15 minutes, each with one goal and one learning outcome.

![Microlearning map table for the skill "Collaborating through digital technologies". The task is to compare three email providers, create an account, send an email and reply to a chain. Success is checked by placing a test order to a provided email address. The motivation is seeing how much faster orders are by email. Methods: informal text, a comparison table and a simulation.](./assets/patch/microlearning-map.png)

The prototype focused on one path, **Material Procurement**. Its first levels teach skills like setting up a business email account, sending orders by email and attaching files. These skills are the groundwork for later levels about online ordering and automation.

## From paper to prototype

I studied how existing learning platforms organise their courses, then sketched the structure on paper: areas, paths, levels and short activities.

![Hand-drawn paper prototype with five screens connected by arrows: choose an area of focus, an area with sub-paths, a path with requirements and topics like email and inventory, a project with activities of 5 to 10 minutes each, and an activity page with text, an image and a quiz.](./assets/patch/paper-prototype.jpeg)

I mapped how a craftsperson would move through the app. The key question was whether someone coming back wants to continue where they stopped, or pick something new.

![User flow diagram. The user starts on the digitalisation homepage and chooses an area. If they want to continue previous work they go straight to a task. Otherwise they choose a level and then a task. After each task, they either pick the next task or stop.](./assets/patch/user-flow.png)

I then built a high-fidelity, clickable prototype in Figma with seven screens. Three were for navigation, and four tested different lesson formats: text, images, video and quizzes. It combined an existing Material Design system with custom components I made for the learning module. Before testing with users, I walked a digitalisation expert through it to check that the learning approach made sense.

![Overview of the first Figma prototype: seven connected screens, from the digitalisation paths overview to a path page, a level page, and four task pages with text, video, a quiz and an infographic. Blue lines show the clickable connections between them.](./assets/patch/prototype-v1.png)

## What three UX experts found

Before putting the prototype in front of craftspeople, I ran a *heuristic evaluation*. Three UX experts went through the prototype and flagged anything that broke well-known usability rules, such as "always show the user where they are" or "don't make people remember things the screen could show them".

They left **38 comments**. I clustered them per screen:

![Affinity diagram of the expert feedback, grouped by screen: digitalisation paths, material procurement, level 2, task 1, task 2 and task 3. Pink summary notes read "Messaging isn't clear", "It isn't obvious that links are links", "Level and state clarity needs improvements", "Text blocks are hard to consume", "Navigation between tasks needs improvement" and "Navigating back and finishing level need improvement".](./assets/patch/expert-findings.jpeg)

The biggest theme was **navigation**, with 14 of the 38 comments. The most common rule broken was showing the user where they are (6 comments). Two of the three experts named moving between tasks as the most harmful problem. Another expert pointed out that states like "completed" or "locked" were shown only through icons and colours, which is hard to read for people who aren't used to apps.

The redesign answered those comments directly:

![The redesigned components, numbered. 1: a card at the top saying "You are currently on Level 2" with a "Continue from Level 2, Task 3" button. 2: "Start here" and "Coming up" markers between groups of levels. 3: status labels with text, like "Completed", "Currently doing" and "Unlocked". 4: a "Table of Tasks" side panel. 5: underlined links.](./assets/patch/redesign-components.png)

1. A **"continue where you left off"** card, which one expert had suggested.
2. **"Start here" and "Coming up" markers**, because two experts couldn't tell where a craftsperson should begin.
3. **Status labels with text**, not just an icon or colour.
4. A **table of tasks** on every task page, showing each task's status.
5. **Underlined links**, so links look like links.

I also made task names consistent across pages, and increased the contrast, line spacing and font size of lesson text.

![Redesigned Material Procurement page in Figma. A card at the top shows the current level with a "Continue from Level 2, Task 3" button. Below it, a "Start here" marker leads into the Apprentice section, which lists three levels with status labels: Completed, Currently doing and Unlocked. A "Coming up" marker follows. The user's avatar is blurred.](./assets/patch/figma-path-redesign.png)

## Building it

### Architecture

![Architecture diagram. MDX and Markdown content flows through Sveltia CMS into Next.js. next-intl feeds English and German content files into Next.js. Below Next.js are the logos of Jest, TypeScript, Material UI and Storybook.](./assets/patch/architecture.png)

I built the learning module in Next.js with TypeScript, hosted on Vercel.

### Decisions and tradeoffs

**Lessons are files, not database rows.** Each lesson is a Markdown/MDX file, edited through Sveltia, a Git-based content editor (CMS). I chose this so non-technical team members could write and edit lessons in a friendly editor from day one, without us building a custom CMS backend and frontend. MDX also lets an author place interactive pieces, like quizzes, anywhere in a lesson. *Tradeoff:* it was a deliberately simple first step. Content lives in the repository rather than in the backend, which works for a small set of lessons but would need revisiting as the platform grows.

**Material UI over a fully custom design system.** We wanted to move fast, and Material UI gave us ready-made components to build on. I combined them with custom components for the learning-specific pieces, like task cards, status labels and the table of tasks.

**German first.** The audience is German craftspeople, so German is the default language and there's a switcher for English. My own German wasn't strong enough for production text, so I wrote the interface text in English and machine-translated it into German with Claude Code. *Tradeoff:* a craftsperson in testing spotted spelling and translation errors. I've flagged these for review by native speakers.

**AI agents with a strict brief.** I built features with Claude Code agents running in loops. A setup called *Loop Engineering* gives agents tasks from a shared board, instead of me prompting them one by one. Before any agent wrote code, I set up the base codebase myself: the architecture, page layouts, routing and navigation rules, testing standards and preferred libraries. I also gave each task specific acceptance criteria, so the result matched the design I had in mind. This worked well. The main gap was visual polish: agents would skip some visual details, and I fine-tuned those by hand.

**Every change on its own branch.** Each change was a pull request with its own Vercel preview deployment. I tested it on its own, merged it, then tested it again on the main branch. Jest covered automated tests, and Storybook let me check components in isolation. Before the first user test, I did a full manual test of the whole app.

![The finished level page in the live app. Its header reads "Level 2: Management of Orders via Email & Online File Services". Below is a card saying "You are currently on Task 2" with a "Continue With Task 1" button, and a table of tasks listing each task's status, duration and format: article, video or quiz.](./assets/patch/app-level.png)

![A task page in the live app: "Task 1: Creation of an Email account & Selection of Provider", with a 5-minute duration, a photo, and step-by-step text comparing email providers. A table of tasks sits on the right side.](./assets/patch/app-task.png)

## Testing with craftspeople, and what changed

### Round 1: a demo test with one craftsperson

I first ran a *usability test* with one craftsperson: they tried to complete real tasks while thinking aloud, and I watched where they got stuck. Their feedback led to four changes:

- **Larger lesson text.** I compared font sizes on reading-heavy platforms and matched them.
- **Task numbers in titles** ("Task 1: …"), because some elements were hard to find by name.
- **A "Congratulations" screen** at the end of each level. It summarises the skills the person just gained. The craftsperson also suggested it could help show colleagues what they learned.
- **A note in the CMS** reminding authors to add visuals to text-heavy lessons, since lesson content itself wasn't being tested.

![The "Congratulations!" screen in the live app: "You finished Material Procurement level 2!", with a party popper and confetti. Below, a "You can now…" list of three new skills, such as creating an email account and sending emails with attachments, and a button back to the Material Procurement page.](./assets/patch/celebration-screen.png)

### Round 2: usability tests with craftspeople

Next, I tested the updated app with two more craftspeople. Each did the same set of three assignments as in the demo test.

One completed all three. The other **failed 2 of the 3 assignments**. The app let them move to the next task without marking the current one as completed, and nothing warned them. They believed they'd finished the first assignment, and then couldn't finish the second.

My fix was a confirmation dialog. If you try to leave a task without completing it, the app asks what you want to do:

![A dialog titled "Continue without completing?" over a task page. It explains that the user is moving to another task without marking the current one as completed, and offers three choices: "Complete and Continue", "Continue without Completing" and "Cancel".](./assets/patch/completion-modal.png)

One participant also asked for a dark mode, because the bright screen tired their eyes. Building it would have cost too much before the deadline, so I recorded it for a future version.

## Results

After all the fixes, I ran a short follow-up check with two more people who aren't craftspeople. They did the same three assignments as the craftspeople, on the final version of the app. **Both completed every assignment.** That's a small check, not proof, but the exact problem that blocked a craftsperson in round 2 didn't come back.

In total, 9 people evaluated the app: 3 UX experts, 1 digitalisation expert, 3 craftspeople and 2 follow-up testers. Each round led to concrete design changes.

What the craftspeople said also backed up the core idea:

- One said they'd use it in the short gaps while a machine is running, which is exactly what the 15-minute task size is for.
- Each participant wanted to start in a different area, which supports letting businesses choose their own starting point.

**What happened next:** PATCH didn't adopt the platform. The people responsible for the educational content never created it, so the app still runs on the placeholder lessons I wrote for testing.

## What I'd do differently

**Get the content owners committed from day one.** I invited them into the process, but writing lessons was never a real priority for them. Without real lessons, you can test whether people can *use* a learning app, but not whether they *learn* from it. That's also why one requirement, a first focus on knowledge transfer inside the business, was never validated. Next time I'd make content a shared deliverable with deadlines, not something to add later.

**Test with more craftspeople, and more German speakers.** Three craftspeople, with mostly English-speaking participants overall, was enough to find serious problems, but not enough to make general claims. I'd recruit earlier and run sessions in German.
