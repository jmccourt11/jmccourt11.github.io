---
title: "Home"
layout: default
permalink: /
---

<section class="home-intro" markdown="0">
<div>
<h1>Hi, I’m Joey.</h1>
<p class="home-lead">I’m a physicist who likes building things. I spent years running X-ray experiments. Now, at <a href="https://www.lila.ai" target="_blank" rel="noopener noreferrer">Lila Sciences</a>, I build AI tools that take some of the tedious work out of them.</p>
<p class="home-aside">Away from work, I’m usually watching baseball or playing games (board or video).</p>
</div>
<img src="{{ site.photo | prepend: '/images/' | relative_url }}" class="home-photo" alt="{{ site.name }}" width="290" height="290" fetchpriority="high">
</section>

{% include wave.html %}

<div class="home-links" markdown="0">
<a href="{{ '/research/' | relative_url }}"><strong>What I work on</strong> X-ray imaging, machine learning and the tools in between.</a>
<a href="{{ '/publications/' | relative_url }}"><strong>Papers</strong> Publications and talks, with full citations.</a>
<a href="{{ '/about/' | relative_url }}"><strong>About me</strong> Where I’ve worked, and what I do outside of it.</a>
</div>
