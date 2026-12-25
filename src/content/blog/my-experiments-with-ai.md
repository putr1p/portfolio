---
title: "My Experiments with AI"
date: 2026-12-25
summary: "A running log of hands-on AI experiments — starting with rebuilding this site using AI coding agents and exploring AI on resource-constrained hardware."
tags:
  - AI
  - Coding Agents
  - Embedded AI
draft: true
---

This post is a running log of my hands-on experiments with AI — what actually proved useful, what needed guardrails, and what I'm testing next.

## Starting close to home: rebuilding this site with AI coding agents

My portfolio had been sitting on an older Eleventy setup with broken dependencies, leftover template copy, and a headless CMS/Identity layer I didn't need anymore. Instead of maintaining a separate CMS UI, I realized I could keep everything in Markdown and Git and let AI coding agents handle edits, upgrades, and checks directly.

Here is what that experiment covered:

- **Removing the CMS:** Stripped out Decap/Netlify CMS and the Identity widget while keeping the Netlify Forms contact form intact. Fewer moving parts, smaller attack surface.
- **Migrating the stack:** Moved from Eleventy + Nunjucks + SCSS to Astro, React, Tailwind CSS v4, and shadcn/ui (`radix-nova`, monochrome neutral dark/light mode).
- **Tightening the basics:** Updated favicons and Open Graph images, added `sitemap.xml` and `robots.txt`, and wired a hash-based Content Security Policy in `netlify.toml`.
- **Verifying automatically:** Paired every change with `astro check`, static builds, a script checking every inline `<script>` SHA-256 hash against the CSP header, and automated browser QA across desktop and mobile.

**Biggest takeaway so far:** Coding agents work best when they have a fast, objective feedback loop. Letting the build, typechecker, CSP hash check, and headless browser catch issues beats guessing by eye every time.

## Running AI on Resource-Constrained Hardware

<!-- Add notes on specific boards, models, quantization, memory/latency numbers, and what surprised you. -->

## Other Experiments & Takeaways

<!-- Add links, quick notes, what failed, and what you'd do differently next time. -->
