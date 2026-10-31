---
title: "About"
layout: page
permalink: /about/
---

# About

<div class="section-card">
<div class="pi-card">
<img src="{{ site.photo | prepend: '/images/' | relative_url }}" class="pi-photo" alt="{{ site.name }}" width="160" height="160">
<div>
<h2 class="pi-name">{{ site.name }}</h2>
<p style="font-style: italic; color: var(--text-secondary);">{{ site.title }}, {{ site.institution }}</p>
<div class="pi-links">
{% if site.email %}<a href="mailto:{{ site.email }}" class="icon-link" title="Email" aria-label="Email">{% include icon.html name="envelope" %}</a>{% endif %}
{% if site.links.cv and site.links.cv != "" %}<a href="{{ site.links.cv | prepend: '/' | relative_url }}" class="icon-link" title="CV" aria-label="CV">{% include icon.html name="cv" %}</a>{% endif %}
{% if site.links.google_scholar and site.links.google_scholar != "" %}<a href="{{ site.links.google_scholar }}" class="icon-link" title="Google Scholar" aria-label="Google Scholar">{% include icon.html name="google-scholar" %}</a>{% endif %}
{% if site.links.github and site.links.github != "" %}<a href="{{ site.links.github }}" class="icon-link" title="GitHub" aria-label="GitHub">{% include icon.html name="github" %}</a>{% endif %}
{% if site.links.linkedin and site.links.linkedin != "" %}<a href="{{ site.links.linkedin }}" class="icon-link" title="LinkedIn" aria-label="LinkedIn">{% include icon.html name="linkedin" %}</a>{% endif %}
</div>
{% if site.data.pi[0].education %}
<ul style="margin-top: var(--space-4);">
{% for education in site.data.pi[0].education %}
<li>{{ education | replace: "-","&#8211;" }}</li>
{% endfor %}
</ul>
{% endif %}
</div>
</div>
</div>

<div class="section-card">
<h3>Professional Summary</h3>
<p>Ph.D. physicist and Scientist at <a href="https://www.lila.ai" target="_blank" rel="noopener noreferrer">Lila Sciences</a>, with 8+ years of experience in experimental and computational research specializing in X-ray diffraction, scattering, and imaging. Expertise in AI-driven characterization workflows, GPU-accelerated data analysis, and instrument development for advanced materials discovery. Proven track record of leading research projects, optimizing data pipelines, and mentoring students.</p>
</div>

<div class="section-card" markdown="0">
<h3>Experience</h3>
{% for job in site.data.experience %}
<div class="exp-item">
<h4 class="exp-title">{{ job.title }}</h4>
<p class="exp-meta">{% if job.url %}<a href="{{ job.url }}" target="_blank" rel="noopener noreferrer">{{ job.org }}</a>{% else %}{{ job.org }}{% endif %} &middot; {{ job.dates }}</p>
{% if job.responsibilities %}
<ul>
{% for item in job.responsibilities %}
<li>{{ item }}</li>
{% endfor %}
</ul>
{% endif %}
</div>
{% endfor %}
</div>

<div class="section-card" markdown="0">
<h3>Technical Expertise</h3>
<div class="skills-grid">
{% for group in site.data.skills %}
<div class="skill-category">
<h4>{{ group.category }}</h4>
<ul>
{% for item in group.items %}
<li>{{ item }}</li>
{% endfor %}
</ul>
</div>
{% endfor %}
</div>
</div>

<div class="section-card" markdown="0">
<h3>Volunteer Work</h3>
<div class="exp-item">
<h4 class="exp-title">Research Experience for Undergraduates (REU) Mentor</h4>
<p class="exp-meta">Mentee: Hasan Al Saeedi (Summer 2022)</p>
<p>&ldquo;A Python-Based Jupyter Notebook Guide for X-ray Diffraction Techniques&rdquo;</p>
</div>
<div class="exp-item">
<h4 class="exp-title">Baseball Coach</h4>
<p class="exp-meta">Jamaica Plain Regan Youth League &middot; April 2010 &ndash; August 2015</p>
</div>
</div>

<div class="section-card" markdown="0">
<h3>Awards &amp; Organizations</h3>
<ul>
<li>Hierarchical Materials Science Cluster Program Fellowship</li>
<li>Center for Computation and Theory of Soft Materials (CCTSM)</li>
<li>Sigma Pi Sigma Physics Honor Society</li>
</ul>
</div>
