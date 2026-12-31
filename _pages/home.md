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

<div class="home-links" markdown="0">
<a href="{{ '/research/' | relative_url }}"><strong>What I work on</strong> AI workflows and automation for experiments and data analysis.</a>
<a href="{{ '/publications/' | relative_url }}"><strong>Papers</strong> Publications and talks, with full citations.</a>
<a href="{{ '/about/' | relative_url }}"><strong>About me</strong> My work so far, and what I do outside it.</a>
<a href="{{ '/scattering/' | relative_url }}"><strong>Shape to scattering</strong> Short animations of how X-rays reveal tiny shapes.</a>
</div>
