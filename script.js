@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap');

:root {
  --background: #f7f4ed;
  --cream: #eee9df;
  --card: #fcfaf6;
  --text: #292820;
  --muted: #777368;
  --border: #ded8cc;
  --navy: #172a4a;
  --accent: #8b7460;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  background: var(--background);
  color: var(--text);
  font-family: 'DM Sans', sans-serif;
  line-height: 1.7;
}

a {
  text-decoration: none;
  color: inherit;
}

.navbar {
  width: 100%;
  padding: 18px 7%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 25px;
  border-bottom: 1px solid var(--border);
  background: var(--background);
}

.brand,
.footer-brand {
  display: flex;
  align-items: center;
  gap: 12px;
}

.brand img {
  width: 52px;
  height: 52px;
  object-fit: contain;
}

.brand-name {
  display: block;
  font-weight: 700;
  color: var(--navy);
  line-height: 1.2;
}

.brand-subtitle {
  display: block;
  font-size: 12px;
  color: var(--muted);
}

.navbar nav {
  display: flex;
  align-items: center;
  gap: 26px;
}

.navbar nav a {
  font-size: 13px;
  color: var(--muted);
  transition: color 0.2s;
}

.navbar nav a:hover {
  color: var(--text);
}

.nav-cta {
  border: 1px solid var(--navy);
  color: var(--navy);
  padding: 9px 18px;
  font-size: 13px;
  border-radius: 3px;
}

.hero {
  padding: 105px 7% 75px;
  min-height: 600px;
  background: var(--background);
}

.hero-content {
  max-width: 850px;
}

.eyebrow {
  font-size: 11px;
  letter-spacing: 2.5px;
  font-weight: 700;
  color: var(--accent);
  margin-bottom: 18px;
}

.hero h1,
.section-heading h2,
.guidance-inner h2,
.contact-info h2 {
  font-family: 'Playfair Display', serif;
  font-weight: 600;
  line-height: 1.2;
}

.hero h1 {
  font-size: clamp(42px, 6vw, 76px);
  letter-spacing: -1px;
}

.hero h1 span {
  color: var(--accent);
}

.hero-description {
  margin-top: 25px;
  max-width: 540px;
  color: var(--muted);
  font-size: 15px;
}

.hero-buttons {
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
  margin-top: 32px;
}

.primary-btn,
.secondary-btn {
  display: inline-block;
  padding: 13px 22px;
  font-size: 13px;
  border-radius: 3px;
  border: 1px solid var(--navy);
  cursor: pointer;
  transition: 0.2s;
}

.primary-btn {
  background: var(--navy);
  color: #fff;
}

.primary-btn:hover {
  background: #263b5c;
}

.secondary-btn {
  color: var(--navy);
  background: transparent;
}

.secondary-btn:hover {
  background: var(--cream);
}

.hero-stats {
  display: flex;
  flex-wrap: wrap;
  gap: 50px;
  margin-top: 65px;
  padding-top: 25px;
  border-top: 1px solid var(--border);
}

.hero-stats div {
  display: flex;
  flex-direction: column;
}

.hero-stats strong {
  font-size: 20px;
  color: var(--navy);
}

.hero-stats span {
  font-size: 12px;
  color: var(--muted);
}

.section {
  padding: 90px 7%;
}

.section-heading {
  max-width: 750px;
  margin-bottom: 45px;
}

.section-heading h2,
.contact-info h2,
.guidance-inner h2 {
  font-size: clamp(32px, 4vw, 48px);
}

.section-heading > p:not(.eyebrow) {
  color: var(--muted);
  margin-top: 14px;
  font-size: 14px;
}

.about-section {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 65px;
  background: var(--cream);
}

.about-content {
  max-width: 600px;
}

.about-content p {
  font-size: 14px;
  color: var(--muted);
  margin-bottom: 20px;
}

.about-highlight {
  padding: 22px;
  border-left: 2px solid var(--accent);
  margin-top: 25px;
  background: rgba(255,255,255,0.35);
}

.about-highlight span {
  font-size: 11px;
  letter-spacing: 1.5px;
  color: var(--accent);
  text-transform: uppercase;
}

.about-highlight h3 {
  font-family: 'Playfair Display', serif;
  font-size: 22px;
  margin-top: 5px;
}

.courses-section {
  background: var(--background);
}

.course-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
}

.course-card {
  background: var(--card);
  border: 1px solid var(--border);
  padding: 28px;
  min-height: 190px;
  transition: transform 0.2s;
}

.course-card:hover {
  transform: translateY(-4px);
}

.course-number {
  color: var(--accent);
  font-size: 11px;
  letter-spacing: 2px;
}

.course-card h3 {
  font-family: 'Playfair Display', serif;
  font-size: 24px;
  margin: 12px 0;
}

.course-card p {
  color: var(--muted);
  font-size: 13px;
}

.guidance-section {
  background: var(--navy);
  color: #fff;
  padding: 80px 7%;
}

.guidance-inner {
  max-width: 700px;
}

.guidance-inner .eyebrow {
  color: #d6c6b4;
}

.guidance-inner p:not(.eyebrow) {
  color: #d6d9df;
  margin: 20px 0 28px;
  font-size: 14px;
}

.guidance-inner .primary-btn {
  background: var(--background);
  color: var(--navy);
  border-color: var(--background);
}

.directory-section {
  background: var(--cream);
}

.directory-toggle {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 22px 25px;
  border: 1px solid var(--border);
  background: var(--card);
  color: var(--text);
  font-family: 'DM Sans', sans-serif;
  font-size: 15px;
  cursor: pointer;
}

.directory-toggle #toggleIcon {
  font-size: 25px;
  color: var(--accent);
}

.directory-panel {
  padding-top: 25px;
}

.directory-controls {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 15px;
  margin-bottom: 20px;
}

.directory-controls input,
.directory-controls select {
  width: 100%;
  padding: 13px 15px;
  border: 1px solid var(--border);
  background: var(--card);
  color: var(--text);
  font-family: inherit;
  font-size: 13px;
  border-radius: 3px;
}

.directory-count {
  color: var(--muted);
  font-size: 12px;
  margin-bottom: 25px;
}

.region-heading {
  font-family: 'Playfair Display', serif;
  font-size: 27px;
  margin: 30px 0 16px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--border);
}

.college-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
}

.college-card {
  background: var(--card);
  border: 1px solid var(--border);
  padding: 22px;
  border-radius: 3px;
}

.college-card h3 {
  font-size: 16px;
  font-weight: 600;
  line-height: 1.5;
  margin-bottom: 12px;
}

.college-location {
  color: var(--muted);
  font-size: 12px;
  margin-bottom: 14px;
}

.college-label {
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  color: var(--accent);
  font-weight: 700;
  margin-top: 14px;
  margin-bottom: 5px;
}

.college-courses {
  font-size: 12px;
  color: var(--muted);
}

.college-grade {
  display: inline-block;
  margin-top: 7px;
  padding: 5px 10px;
  border: 1px solid var(--border);
  background: var(--cream);
  font-size: 12px;
  font-weight: 600;
}

.no-results {
  padding: 25px;
  text-align: center;
  color: var(--muted);
  background: var(--card);
  border: 1px solid var(--border);
}

.directory-bottom {
  margin-top: 45px;
  padding: 35px;
  background: var(--card);
  border: 1px solid var(--border);
  text-align: center;
}

.directory-bottom h3 {
  font-family: 'Playfair Display', serif;
  font-size: 25px;
}

.directory-bottom p {
  color: var(--muted);
  font-size: 13px;
  margin: 12px 0 22px;
}

.contact-section {
  background: var(--background);
}

.contact-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 70px;
}

.contact-info > p:not(.eyebrow) {
  color: var(--muted);
  font-size: 14px;
  margin: 20px 0 35px;
}

.contact-detail {
  display: flex;
  flex-direction: column;
  padding: 15px 0;
  border-bottom: 1px solid var(--border);
}

.contact-detail span {
  color: var(--muted);
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.contact-detail strong,
.contact-detail a {
  font-size: 14px;
  color: var(--navy);
  font-weight: 600;
}

.enquiry-form {
  background: var(--card);
  border: 1px solid var(--border);
  padding: 32px;
}

.enquiry-form h3 {
  font-family: 'Playfair Display', serif;
  font-size: 27px;
  margin-bottom: 22px;
}

.enquiry-form label {
  display: block;
  font-size: 12px;
  margin: 14px 0 6px;
}

.enquiry-form input,
.enquiry-form select,
.enquiry-form textarea {
  width: 100%;
  padding: 12px;
  border: 1px solid var(--border);
  background: var(--background);
  font-family: inherit;
  font-size: 13px;
  color: var(--text);
  border-radius: 3px;
}

.enquiry-form textarea {
  resize: vertical;
}

.form-submit {
  width: 100%;
  margin-top: 22px;
}

.footer {
  background: var(--cream);
  padding: 30px 7%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 25px;
  border-top: 1px solid var(--border);
}

.footer-brand img {
  width: 45px;
  height: 45px;
  object-fit: contain;
}

.footer-brand div {
  display: flex;
  flex-direction: column;
}

.footer-brand strong {
  font-size: 13px;
  color: var(--navy);
}

.footer-brand span {
  font-size: 11px;
  color: var(--muted);
}

.footer > p {
  font-size: 11px;
  color: var(--muted);
}

/* RESPONSIVE */

@media (max-width: 900px) {
  .navbar {
    flex-wrap: wrap;
  }

  .navbar nav {
    order: 3;
    width: 100%;
    justify-content: center;
    flex-wrap: wrap;
    gap: 18px;
  }

  .about-section,
  .contact-grid {
    grid-template-columns: 1fr;
    gap: 35px;
  }

  .course-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  .navbar {
    padding: 15px 5%;
  }

  .nav-cta {
    display: none;
  }

  .navbar nav {
    gap: 12px;
  }

  .navbar nav a {
    font-size: 12px;
  }

  .hero {
    padding: 70px 5% 50px;
    min-height: auto;
  }

  .hero-stats {
    gap: 25px;
  }

  .section {
    padding: 65px 5%;
  }

  .course-grid,
  .college-grid,
  .directory-controls {
    grid-template-columns: 1fr;
  }

  .guidance-section {
    padding: 60px 5%;
  }

  .enquiry-form {
    padding: 22px;
  }

  .footer {
    flex-direction: column;
    align-items: flex-start;
    padding: 25px 5%;
  }
}
