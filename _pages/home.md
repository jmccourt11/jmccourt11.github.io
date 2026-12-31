---
title: "Home"
layout: default
permalink: /
full_width: true
---

<section class="home-hero" markdown="0">
<div class="home-intro">
<div>
<h1>Hi, I’m Joey.</h1>
<p class="home-lead">I’m a physicist at <a href="https://www.lila.ai" target="_blank" rel="noopener noreferrer">Lila Sciences</a>. I spent years running X-ray experiments, and now I work on bringing AI tools into that workflow.</p>
<p class="home-aside">Away from work, I’m usually watching baseball or playing games (board or video).</p>
</div>
<img src="{{ site.photo | prepend: '/images/' | relative_url }}" class="home-photo" alt="{{ site.name }}" width="300" height="300" fetchpriority="high">
</div>
{% include wave.html %}
</section>

<section class="home-physics" markdown="0">
<div>
<h2>What is X-ray physics?</h2>
<p>X-rays can show us things far too small to see with ordinary light. Shine them through a material and they scatter into a pattern, and that pattern holds clues about the shapes inside. My work is about reading those clues.</p>
<p>This is a simplification, but it’s a useful guide to the things I think about.</p>
<p><a href="{{ '/scattering/' | relative_url }}">See more shapes and crystals &rarr;</a></p>
</div>
{% include scattering.html scenes="shapes" label="Animation of a shape changing" %}
</section>

<div class="home-links" markdown="0">
<a href="{{ '/research/' | relative_url }}"><strong>What I work on</strong> AI workflows and automation for experiments and data analysis, with a focus on X-ray related experiments/analysis.</a>
<a href="{{ '/publications/' | relative_url }}"><strong>Papers</strong> Publications and talks, with full citations.</a>
<a href="{{ '/about/' | relative_url }}"><strong>About me</strong> My work so far, and what I do outside it.</a>
</div>

<script src="{{ '/assets/js/scattering.js' | relative_url }}" defer></script>
