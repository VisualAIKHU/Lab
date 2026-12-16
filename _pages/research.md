---
layout: home
title: Research
permalink: /research/
nav: false
scroll_animations: true
---

<section class="research section">

  <div class="lab-container section-title" data-aos="fade-up">
    <h2>Research</h2>
    <div><span>Our</span> <span class="description-title">Research Interests</span></div>
  </div>

  <div class="lab-container">

    <p class="research-intro" data-aos="fade-up">
      Our research focuses on <strong>Multimodal AI</strong>, <strong>Agentic AI</strong>, and <strong>Autonomous Driving</strong>,
      building intelligent systems that perceive, reason, and act across vision, language, and audio.
      We develop models that generalize across tasks and domains — from video understanding and multi-agent reasoning
      to robust perception for autonomous vehicles.
    </p>

    <!-- Area cards: click a card (or one of its tasks) to show the related works below. Data: _data/research.yml -->
    <div class="research-grid">
      {% for area in site.data.research %}
      <div class="research-item" data-area="{{ area.id }}" role="button" tabindex="0" data-aos="fade-up" data-aos-delay="{{ forloop.index | times: 50 }}">
        <div class="item-image" style="padding:0;">
          <img src="{{ area.image | relative_url }}" alt="{{ area.title }}" style="position:absolute; inset:0; width:100%; height:100%; object-fit:cover; z-index:0;">
        </div>
        <div class="item-content">
          <h3>{{ area.title }}</h3>
          <ul>
            {% for task in area.tasks %}
            <li data-task="task-{{ area.id }}-{{ forloop.index }}"><i class="bi bi-check2-circle"></i> {{ task.name }}</li>
            {% endfor %}
          </ul>
        </div>
      </div>
      {% endfor %}
    </div><!-- end research-grid -->

    <div class="research-panels">
      {% for area in site.data.research %}
      <div class="research-panel" id="area-{{ area.id }}" data-area="{{ area.id }}">
        <h3 class="panel-title">{{ area.title }}</h3>
        {% for task in area.tasks %}
        <div class="research-task" id="task-{{ area.id }}-{{ forloop.index }}">
          <h4>{{ task.name }}</h4>
          {% if task.papers.size > 0 %}
          <div class="research-papers">
            {% for paper in task.papers limit: 3 %}
            <a class="research-paper" href="{{ '/publications/' | relative_url }}#{{ paper.anchor }}">
              <div class="paper-figure">
                {% if paper.image != "" %}<img src="{{ paper.image | relative_url }}" alt="{{ paper.title | escape }}" loading="lazy">{% endif %}
              </div>
              <div class="paper-body">
                <span class="paper-venue">{{ paper.venue }}</span>
                <h5>{{ paper.title }}</h5>
              </div>
            </a>
            {% endfor %}
          </div>
          {% else %}
          <p class="research-empty">Related works will be added soon.</p>
          {% endif %}
        </div>
        {% endfor %}
      </div>
      {% endfor %}
    </div><!-- end research-panels -->

  </div>
</section>

<script>
(function() {
  var cards = document.querySelectorAll('.research .research-item[data-area]');
  var panels = document.querySelectorAll('.research .research-panel');
  var wrap = document.querySelector('.research .research-panels');
  if (!cards.length || !panels.length) return;

  /* With JS available, show one area at a time */
  wrap.classList.add('is-tabbed');

  function show(areaId, target, scroll) {
    cards.forEach(function(c) { c.classList.toggle('is-active', c.dataset.area === areaId); });
    panels.forEach(function(p) { p.classList.toggle('is-active', p.dataset.area === areaId); });
    if (scroll) {
      var el = (target && document.getElementById(target)) || document.getElementById('area-' + areaId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  cards.forEach(function(card) {
    card.addEventListener('click', function(e) {
      var li = e.target.closest('li[data-task]');
      show(card.dataset.area, li ? li.dataset.task : null, true);
    });
    card.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(card.dataset.area, null, true); }
    });
  });

  show(cards[0].dataset.area, null, false);
})();
</script>
