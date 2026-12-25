---
layout: blog.njk
title: Articles
date: 2025-04-26
pagination:
  data: collections.post
  size: 20
  generatePageOnEmptyData: true
permalink: "blog{% if pagination.pageNumber > 0 %}/page/{{ pagination.pageNumber }}{% endif %}/index.html"
metaDescription: Technical articles and notes by Poojil Tripathi on cloud security, software engineering, and embedded AI.
subtitle: Notes on cloud security, engineering, and what I'm exploring.
eleventyNavigation:
  key: Blog
  order: 2
---
