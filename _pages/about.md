---
layout: home
title: Visual AI Lab
permalink: /
nav: false
---

<!-- ======= Hero Section ======= -->
<section class="hero-section hero-full">

  <div class="hero-background">
    <img src="{{ '/assets/img/research/multimodal_light.png' | relative_url }}" class="hero-bg-image" alt="" aria-hidden="true">
  </div>

  <div class="hero-title" data-aos="fade-up" data-aos-delay="100">
    <h1>Visual AI Lab.</h1>
    <p class="hero-subtitle">Kyung Hee University</p>
  </div>

  <a href="#about" class="hero-scroll-down" aria-label="Scroll down">
    <i class="bi bi-chevron-down"></i>
  </a>

</section>
<!-- End Hero Section -->

<!-- ======= About Section ======= -->
<section id="about" class="about-section light-background">

  <div class="about-inner">

    <div class="about-col-text" data-aos="fade-up" data-aos-delay="200">
      <div class="section-badge">About Us</div>
      <h2>We Build AI that Sees and Understands the World.</h2>
      <p class="lead">
        Our lab builds intelligent systems that perceive, reason, and act in the real world.
        Driven by advanced Computer Vision and AI, our research spans three core directions:
        <strong style="color:#9c1717;">Multimodal AI</strong> for joint understanding across vision, language, and audio,
        <strong style="color:#9c1717;">Agentic AI</strong> for adaptive reasoning, planning, and autonomous task execution,
        and <strong style="color:#9c1717;">Autonomous Driving</strong> for robust perception including trajectory prediction, 3D object detection, and pedestrian detection.
        Through these core technologies, we build intelligence that perceives, reasons, and interacts with the world.
      </p>
    </div>

    <div class="about-col-image" data-aos="fade-up" data-aos-delay="300">
      <div class="about-single-image">
        <img src="{{ '/assets/img/home/home.jpg' | relative_url }}" alt="Campus">
      </div>
    </div>

  </div>

</section>
<!-- End About Section -->

<!-- ======= News Section ======= -->
<section class="news-section">

  <div class="news-inner">

    <div class="section-title" data-aos="fade-up">
      <h2>News</h2>
      <div><span>Our Latest</span> <span class="description-title">Updates</span></div>
    </div>

    <div data-aos="fade-up" data-aos-delay="100">
      <div class="news-content">
        <table class="news-table">
          <tbody>
            {% assign sorted_news = site.news | sort: "date" | reverse %}
            {% for item in sorted_news %}
            <tr>
              <td class="news-date">
                <span class="month">{{ item.date | date: "%b" }}</span>
                <span class="year">{{ item.date | date: "%Y" }}</span>
              </td>
              <td class="news-details">
                {% if item.inline %}
                  {{ item.content }}
                {% else %}
                  <a href="{{ item.url | relative_url }}">{{ item.title }}</a>
                {% endif %}
              </td>
            </tr>
            {% endfor %}
          </tbody>
        </table>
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

  <div class="join-inner">
    <div class="cta-banner" data-aos="fade-up">
      <div class="cta-text">
        <div class="cta-badge">Opportunities</div>
        <h3>We Are Recruiting Students &amp; Interns</h3>
        <p>
          We are looking for highly motivated <strong>MS / PhD students</strong> and <strong>research interns</strong>
          passionate about computer vision and multimodal AI research.
          Send your CV, transcripts, and a brief description of your research interests.
        </p>
      </div>
      <div class="cta-actions">
        <a href="mailto:{{ site.email }}" class="btn-cta-primary">
          <i class="bi bi-envelope"></i>
          Contact Us
        </a>
        <a href="{{ '/contact/' | relative_url }}" class="btn-cta-secondary">
          Learn More
        </a>
      </div>
    </div>
  </div>

</section>
<!-- End Join Section -->
