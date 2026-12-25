---
title: About Me
subtitle: ""
metaDescription: This page is all about me
date: 2025-04-26
permalink: /about/index.html
eleventyNavigation:
  key: About
  order: 1
---
### Who am I? 

I'm Poojil Tripathi, a computer engineer who loves to code and security. 

### What do I do?

Currently, I work as a Solutions Architect at AWS with the Enterprise Greenfield team, helping customers design and optimize their cloud solutions. I also specialize in security initiatives, advising both my team and customers on data protection best practices.

I 'm interested in Cybersecurity and am constantly trying to learn new things about the industry. Most recently, AI and how to get AI models running on embedded systems and hardware with  limited capabilities has been my interest area. 



### Interest Areas

* How to influence and educate developers on security best practices. 
* Data Protection and creating security practices around how to safeguard data. 



### Hobbies

* Working out 
* Running
* Watching Cricket & F1
* Read analysis /analyze data from my favorite sports when I can.
* Music


### Socials

<ul>
{%- for social in global.socials -%}
{%- if social.url %}
<li><a href="{{ social.url }}" target="_blank" rel="noopener noreferrer">{{ social.name }}</a></li>
{%- endif -%}
{%- endfor %}
</ul>