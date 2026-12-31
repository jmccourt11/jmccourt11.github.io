---
title: "About"
layout: page
permalink: /about/
---

# About

<div class="section-card" markdown="0">
<p>I’m a physicist at <a href="https://www.lila.ai" target="_blank" rel="noopener noreferrer">Lila Sciences</a>, where I build AI-driven workflows for X-ray characterization and data analysis. Before that, I ran X-ray experiments as a postdoc at Argonne National Laboratory, and earned my Ph.D. at Northwestern University studying how molecules assemble themselves.</p>
<p>New to this? <a href="{{ '/scattering/' | relative_url }}">Here’s a short, animated answer to “What is X-ray physics?” &rarr;</a></p>
<p style="margin-bottom: 0;"><a href="{{ '/allnews.html' | relative_url }}">Recent news &rarr;</a></p>
</div>

<div class="section-card" markdown="0">
<h2>Experience</h2>
{% for job in site.data.experience %}
<div class="exp-item">
<h3 class="exp-title">{{ job.title }}</h3>
<p class="exp-meta">{% if job.url %}<a href="{{ job.url }}" target="_blank" rel="noopener noreferrer">{{ job.org }}</a>{% else %}{{ job.org }}{% endif %} &middot; {{ job.dates | replace: "-", "&ndash;" }}</p>
<p>{{ job.summary }}</p>
</div>
{% endfor %}
</div>

<div class="section-card" markdown="0">
<h2>Skills</h2>
<div class="skills-grid">
{% for group in site.data.skills %}
<div class="skill-category">
<h3>{{ group.category }}</h3>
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
<h2>Outside work</h2>
<p style="margin-bottom: 0;">I’m a big baseball fan: Red Sox growing up, then the Cubs once I moved to Chicago for grad school. I like the numbers side as much as the games. I also play a lot of games, board and video.</p>
</div>

<div class="section-card" markdown="0">
<h2>Education and awards</h2>
<ul style="margin-bottom: 0;">
<li>Ph.D., Northwestern University (2023)</li>
<li>Hierarchical Materials Science Cluster Program Fellowship</li>
<li>Center for Computation and Theory of Soft Materials (CCTSM)</li>
<li>Sigma Pi Sigma Physics Honor Society</li>
</ul>
</div>

<div class="section-card" markdown="0">
<h2>Mentoring and coaching</h2>
<div class="exp-item">
<h3 class="exp-title">Research Experience for Undergraduates (REU) Mentor</h3>
<p class="exp-meta">Mentee: Hasan Al Saeedi (Summer 2022)</p>
<p>&ldquo;A Python-Based Jupyter Notebook Guide for X-ray Diffraction Techniques&rdquo;</p>
</div>
<div class="exp-item">
<h3 class="exp-title">Baseball Coach</h3>
<p class="exp-meta">Jamaica Plain Regan Youth League &middot; April 2010 &ndash; August 2015</p>
</div>
</div>
