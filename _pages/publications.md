---
title: "Publications"
layout: page
permalink: /publications/
---

# Publications

<input type="text" class="pub-search" id="pubSearch" placeholder="Filter by title, author, or year...">

<div class="section-card" id="pubList">
<h2>Refereed Journal Articles</h2>

{% bibliography --query @article %}

<h2>Conference Proceedings</h2>

{% bibliography --query @inproceedings %}

<h2>Conference Presentations</h2>

{% bibliography --query @conference %}

<h2>Dissertation</h2>

{% bibliography --query @phdthesis %}
</div>
