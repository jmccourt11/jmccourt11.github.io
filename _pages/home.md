---
title: "Home"
layout: homelay
permalink: /
---

<h1 class="home-hero">{{ site.name }}</h1>
<p class="home-hero-sub">{{ site.title }}, {{ site.institution }}</p>

<div class="chip-container" markdown="0">
{% for interest in site.data.research_interests %}
<a href="{{ '/research/' | relative_url }}" class="chip">{{ interest }}</a>
{% endfor %}
</div>

Ph.D. physicist and Scientist at [Lila Sciences](https://www.lila.ai){:target="_blank" rel="noopener noreferrer"}, with 8+ years of experience in experimental and computational research specializing in X-ray diffraction, scattering, and imaging. Expertise in AI-driven characterization workflows, GPU-accelerated data analysis, and instrument development for advanced materials discovery. Proven track record of leading research projects, optimizing data pipelines, and mentoring students.

Currently building AI-driven workflows for accelerating scientific discovery at Lila Sciences, with a focus on applying machine learning and automation to X-ray characterization and data analysis pipelines.

{% capture selected %}{% bibliography --query @*[selected=true] %}{% endcapture %}
{% if selected contains "pub-entry" %}
## Selected publications

<div class="section-card selected-pubs" markdown="0">
{{ selected }}
<p style="margin: var(--space-4) 0 0;"><a href="{{ '/publications/' | relative_url }}">All publications &rarr;</a></p>
</div>
{% endif %}
