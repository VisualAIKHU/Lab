---
layout: home
title: Visual AI Lab
permalink: /
nav: false
scroll_animations: true
---

<!-- ======= Hero Section ======= -->
<section class="hero-section hero-full hero-photo">

  <div class="hero-background">
    <img src="{{ '/assets/img/home/campus1.jpeg' | relative_url }}" class="hero-bg-image" alt="" aria-hidden="true">
  </div>

  <div class="hero-title" data-aos="fade-up" data-aos-delay="100">
    <h1>Visual AI Lab.</h1>
    <p class="hero-subtitle">Kyung Hee University, Korea</p>
  </div>

  <a href="#recent-publications" class="hero-scroll-down" aria-label="Scroll down">
    <i class="bi bi-chevron-down"></i>
  </a>

</section>
<!-- End Hero Section -->

<!-- ======= Recent Publications Section ======= -->
<section id="recent-publications" class="recent-pubs-section">

  <div class="recent-pubs-inner">

    <div class="section-title" data-aos="fade-up">
      <h2>Publications</h2>
      <div><span>Recent</span> <span class="description-title">Publications</span></div>
    </div>

    <div class="pub-carousel" data-aos="fade-up" data-aos-delay="100" aria-roledescription="carousel" aria-label="Recent publications">
      <div class="pub-carousel-track">
        {% for pub in site.data.recent_publications %}
        <a href="{{ '/publications/' | relative_url }}" class="pub-slide{% if forloop.first %} is-active{% endif %}">
          <div class="pub-slide-figure">
            <img src="{{ pub.image | relative_url }}" alt="{{ pub.title | escape }}"{% unless forloop.first %} loading="lazy"{% endunless %}>
          </div>
          <div class="pub-slide-caption">
            <span class="pub-slide-venue">{{ pub.venue }}</span>
            <h3>{{ pub.title }}</h3>
            {% if pub.tags %}
            <div class="pub-slide-tags">{% for tag in pub.tags %}<span>#{{ tag }}</span>{% endfor %}</div>
            {% endif %}
          </div>
        </a>
        {% endfor %}
      </div>
      <button type="button" class="pub-carousel-nav prev" aria-label="Previous publication"><i class="bi bi-chevron-left"></i></button>
      <button type="button" class="pub-carousel-nav next" aria-label="Next publication"><i class="bi bi-chevron-right"></i></button>
      <div class="pub-carousel-dots"></div>
    </div>

    <div class="recent-pubs-more" data-aos="fade-up" data-aos-delay="150">
      <a href="{{ '/publications/' | relative_url }}">View All Publications <i class="bi bi-arrow-right"></i></a>
    </div>

  </div>

</section>
<!-- End Recent Publications Section -->

<!-- ======= News Section ======= -->
<section class="news-section">

  <div class="news-inner">

    <div class="section-title" data-aos="fade-up">
      <h2>News</h2>
      <div><span>Our Latest</span> <span class="description-title">Updates</span></div>
    </div>

    <div data-aos="fade-up" data-aos-delay="100">
      <div class="news-content">
        <ul class="news-list">
          {% assign sorted_news = site.news | sort: "date" | reverse %}
          {% for item in sorted_news %}
          <li class="news-card">
            <div class="news-date">
              <span class="month">{{ item.date | date: "%b" }}</span>
              <span class="year">{{ item.date | date: "%Y" }}</span>
            </div>
            <div class="news-details">
              {% if item.inline %}
                {{ item.content }}
              {% else %}
                <a href="{{ item.url | relative_url }}">{{ item.title }}</a>
              {% endif %}
            </div>
          </li>
          {% endfor %}
        </ul>
      </div>

      <div class="news-expand">
        <button id="news-toggle-btn" class="btn-news-toggle">Show More</button>
      </div>
    </div>

  </div>

</section>
<!-- End News Section -->

<!-- ======= Join Section ======= -->
<section id="join" class="join-section">

  <div class="join-inner join-split">
    <div class="join-col">

      <div class="info-card" data-aos="fade-up">
        <div class="info-badge">About Us</div>
        <h3>We Build AI that Sees and Understands the World.</h3>
        <p>Our lab builds intelligent systems that perceive, reason, and act in the real world.</p>
        <div class="info-tags">
          <a href="{{ '/research/' | relative_url }}">#Multimodal AI</a>
          <a href="{{ '/research/' | relative_url }}">#Agentic AI</a>
          <a href="{{ '/research/' | relative_url }}">#Autonomous Driving</a>
        </div>
      </div>

      <div class="info-card" data-aos="fade-up" data-aos-delay="80">
        <div class="info-badge">Opportunities</div>
        <h3>We Are Recruiting Students &amp; Interns</h3>
        <p>
          We are looking for highly motivated <strong>MS / PhD students</strong> and <strong>research interns</strong>
          passionate about computer vision and multimodal AI. Send us your CV and research interests.
        </p>
        <div class="info-actions">
          <a href="mailto:{{ site.email }}" class="btn-info-primary">
            <i class="bi bi-envelope"></i>
            Contact Us
          </a>
          <a href="{{ '/contact/' | relative_url }}" class="btn-info-secondary">
            Learn More
          </a>
        </div>
      </div>

    </div>
    <div class="pub-carousel gallery-carousel" data-aos="fade-up" data-aos-delay="100" aria-roledescription="carousel" aria-label="Gallery">
      <div class="pub-carousel-track">
        {% comment %} First slide is the featured album; the rest follow in gallery order. {% endcomment %}
        {% assign featured_title = "2026 벚꽃놀이" %}
        {% assign featured = site.data.gallery | where: "title", featured_title %}
        {% assign others = site.data.gallery | where_exp: "album", "album.title != featured_title" %}
        {% assign albums = featured | concat: others %}
        {% for album in albums limit: 10 %}
        <a href="{{ '/gallery/' | relative_url }}" class="pub-slide{% if forloop.first %} is-active{% endif %}">
          <img src="{{ album.cover | relative_url }}" alt="{{ album.title | escape }}"{% unless forloop.first %} loading="lazy"{% endunless %}>
          <div class="gallery-caption">
            <span class="pub-slide-venue">Gallery</span>
            <h3>{{ album.title }}</h3>
          </div>
        </a>
        {% endfor %}
      </div>
      <button type="button" class="pub-carousel-nav prev" aria-label="Previous photo"><i class="bi bi-chevron-left"></i></button>
      <button type="button" class="pub-carousel-nav next" aria-label="Next photo"><i class="bi bi-chevron-right"></i></button>
      <div class="pub-carousel-dots"></div>
    </div>
  </div>

</section>
<!-- End Join Section -->
