<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="art/banner-dark.svg" />
  <img src="art/banner-light.svg" alt="Rian Joy Mascarenhas — Full-Stack Web Engineering and Applied Machine Learning" width="100%" />
</picture>

<br /><br />

<h1>Hey there, I'm Rian Joy Mascarenhas</h1>

<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="art/intro-mobile-dark.svg" />
  <source media="(max-width: 600px)" srcset="art/intro-mobile-light.svg" />
  <source media="(prefers-color-scheme: dark)" srcset="art/intro-dark.svg" />
  <img src="art/intro-light.svg" alt="Typing animation: MCA Candidate at MIT Manipal, India; Building Full-Stack Web Apps and ML Tools; Python, Flask, scikit-learn, PHP, C++" width="100%" />
</picture>

<p>
  <a href="https://github.com/Rian-Joy-Mascarenhas?tab=followers">
    <img src="https://img.shields.io/github/followers/Rian-Joy-Mascarenhas?style=for-the-badge&color=216e39&labelColor=f6f8fa" alt="GitHub followers" />
  </a>
  <a href="https://github.com/Rian-Joy-Mascarenhas?tab=repositories">
    <img src="https://img.shields.io/github/stars/Rian-Joy-Mascarenhas?affiliations=OWNER&style=for-the-badge&color=216e39&labelColor=f6f8fa" alt="GitHub repository stars" />
  </a>
  <img src="https://komarev.com/ghpvc/?username=Rian-Joy-Mascarenhas&style=for-the-badge&color=216e39&label=Profile+Views" alt="GitHub profile views" />
</p>

</div>

---

## About Me

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="art/log-dark.svg" />
  <img src="art/log-light.svg" alt="" width="100%" />
</picture>

<table width="100%">
  <tr>
    <td valign="top">
      <p>
        I'm a <strong>Master of Computer Applications (MCA)</strong> candidate at
        <strong>Manipal Institute of Technology (MIT), MAHE</strong> in India, building on a BCA foundation.
        I enjoy following features end to end—from relational and document database schemas through backend APIs
        and machine learning pipelines to clean, accessible browser interfaces.
      </p>
      <ul>
        <li><strong>What I build:</strong> Full-stack web applications (Flask, MongoDB, PHP, MariaDB) and calibrated ML dashboards (<code>scikit-learn</code>, Streamlit).</li>
        <li><strong>Academic &amp; research focus:</strong> C++ OOP, Oracle SQL &amp; PL/SQL, Web Technologies, and research methodology work on deep learning for 3D–2D medical image registration (<a href="https://github.com/Rian-Joy-Mascarenhas/MCA">MCA</a>).</li>
        <li><strong>Ongoing practice:</strong> Solving algorithmic and relational database problems in C++ and SQL (<a href="https://github.com/Rian-Joy-Mascarenhas/leetcode-solutions">leetcode-solutions</a>).</li>
        <li><strong>Open to:</strong> Software engineering internships, full-stack or applied ML projects, and technical collaborations.</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td align="center">
      <img src="art/portrait.webp" alt="Portrait of Rian Joy Mascarenhas" width="230" />
    </td>
  </tr>
</table>

---

## Featured Projects

<table width="100%">
<tr><td>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="art/matchday-dark.svg" />
  <img src="art/matchday-light.svg" alt="" width="100%" />
</picture>

### [Matchday — International Football Match Predictor](https://github.com/Rian-Joy-Mascarenhas/world-cup-predictor) · [Live Demo](https://rian-joy-mascarenhas-world-cup-predicto-appstreamlit-app-crma0r.streamlit.app/)

Interactive Streamlit dashboard for forecasting international football match outcomes, comparing head-to-head records, inspecting team form, and simulating World Cup fixtures—built for analysts and fans exploring matchup probabilities.

- **Technical detail:** Combines a soft-voting `scikit-learn` ensemble (`LogisticRegression` + `HistGradientBoostingClassifier`) with chronological Elo ratings, 10-match rolling form, tournament weights, and historical FIFA rankings using strict pre-match date cutoffs (`bisect_left` in `FIFARankings`) to avoid same-day ranking leakage; evaluated on rolling 2016–2021 folds and a 4,249-match 2022–2025 out-of-time benchmark (`60.16%` accuracy, `0.8756` log loss), backed by 9 `unittest` / Streamlit `AppTest` checks and Playwright + `axe-core` WCAG A/AA audits.

</td></tr>
</table>

<table width="100%">
<tr><td>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="art/warehouse-dark.svg" />
  <img src="art/warehouse-light.svg" alt="" width="100%" />
</picture>

### [Smart Warehouse & Invoice Management System](https://github.com/Rian-Joy-Mascarenhas/smart-warehouse)

Full-stack inventory, customer, sales order, and invoicing web application helping small businesses and warehouse operators manage stock movements, track orders, generate invoices, and review sales trends. *(Team project — repository owner & contributor)*

- **Technical detail & my contributions:** Built on a Flask + PyMongo REST API with JWT authentication (`Flask-JWT-Extended`, `bcrypt`), `Chart.js` analytics, and per-user isolated MongoDB tenant databases (`warehouse_user_<user_id>`). I built the invoice backend and UI (`invoice_routes.py`, `models/invoice.py`, `pdf_generator.py`, `invoice.js`) with atomic sequential `INV-YYYY-XXXXXX` numbering and `ReportLab` PDF export, implemented the SMTP OTP email service and 3-step HMAC-SHA256 password-reset flow, added input validation across API and browser forms, and updated the Windows `startup.bat` launcher.

</td></tr>
</table>

<table width="100%">
<tr><td>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="art/campus-dark.svg" />
  <img src="art/campus-light.svg" alt="" width="100%" />
</picture>

### [CampusEvent — Campus Event & Volunteer Management System](https://github.com/Ohil09/campus-event-management) · [Merged PR #8](https://github.com/Ohil09/campus-event-management/pull/8)

Role-based university portal connecting students, event organizers, volunteers, and administrators in one workflow to publish campus events, manage registrations, coordinate volunteers, and gather event feedback. *(Course team project)*

- **Technical detail & my contributions:** Built with PHP 8.2+, MariaDB/MySQL, HTML5, CSS3, and vanilla JavaScript. Across 11 commits and merged PR #8, I implemented the administrator dashboard (`admin/admin-dashboard.php`) and reporting views (`admin/administration-reports.php`) with `mysqli` prepared statements, `random_bytes`/`hash_equals` CSRF verification, and `password_hash`-backed organizer account creation, and updated login, registration, and organizer views with client/server validation.

</td></tr>
</table>

<table width="100%">
<tr><td>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="art/portfolio-dark.svg" />
  <img src="art/portfolio-light.svg" alt="" width="100%" />
</picture>

### [Personal Portfolio](https://github.com/Rian-Joy-Mascarenhas/portfolio)

Single-page developer portfolio presenting selected software projects, graduate coursework, and contact options for recruiters, engineers, and collaborators.

- **Technical detail:** Zero-dependency static site (`index.html`, `styles.css`, `script.js`) using semantic HTML landmarks, responsive CSS Grid/Flexbox layouts, self-hosted `.woff2` typography (`Manrope`, `Newsreader`, `IBM Plex Mono`), `prefers-reduced-motion` support, and progressive-enhancement clipboard copy via `navigator.clipboard`.

</td></tr>
</table>

<table width="100%">
<tr><td>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="art/coursework-dark.svg" />
  <img src="art/coursework-light.svg" alt="" width="100%" />
</picture>

### [MCA Coursework & Research Archive](https://github.com/Rian-Joy-Mascarenhas/MCA)

Curated academic archive documenting first-semester Master of Computer Applications laboratory implementations, mini-project reports, and research methodology work at MIT Manipal.

- **Technical detail:** Spans 11 weeks of C++ OOP practicals (`MCA 4142`: operator overloading, virtual base classes, runtime polymorphism, binary file serialization), 9 weeks of Oracle SQL and PL/SQL labs (`MCA 4141`: 39 analytical queries, cursors, triggers, stored procedures/functions, and a BCNF-normalized Mobile Manufacturing System mini-project report), 11 weeks of Web Technology labs (`MCA 4143`), and an RMTC research report and proposal on rigid 3D–2D medical image registration using deep learning.

</td></tr>
</table>

---

<div align="center">

<h2>Tech Stack</h2>

<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="art/stack-mobile-dark.svg" />
  <source media="(max-width: 600px)" srcset="art/stack-mobile-light.svg" />
  <source media="(prefers-color-scheme: dark)" srcset="art/stack-dark.svg" />
  <img src="art/stack-light.svg" alt="Tech Stack: Python, C++, PHP, HTML5, CSS3, JavaScript, Flask, MongoDB, MySQL, scikit-learn, Git, GitHub, VS Code, Postman" width="100%" />
</picture>

<p>
  <strong>Also used across projects:</strong>
  <code>Streamlit</code> · <code>pandas</code> · <code>NumPy</code> · <code>SciPy</code> · <code>ReportLab</code> · <code>Oracle SQL / PL/SQL</code> · <code>Chart.js</code> · <code>Playwright</code> · <code>axe-core</code>
</p>

</div>

---

<div align="center">

<h2>GitHub Activity &amp; Stats</h2>

<p>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://github-readme-stats.vercel.app/api?username=Rian-Joy-Mascarenhas&show_icons=true&bg_color=0d1117&title_color=39d353&icon_color=26a641&text_color=ffffff&border_color=30363d" />
    <img src="https://github-readme-stats.vercel.app/api?username=Rian-Joy-Mascarenhas&show_icons=true&bg_color=ffffff&title_color=216e39&icon_color=26a641&text_color=1f2328&border_color=d0d7de" alt="Rian Joy Mascarenhas GitHub Stats" />
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://streak-stats.demolab.com?user=Rian-Joy-Mascarenhas&background=0d1117&border=30363d&stroke=30363d&ring=26a641&fire=26a641&currStreakNum=ffffff&sideNums=ffffff&currStreakLabel=39d353&sideLabels=8b949e&dates=8b949e" />
    <img src="https://streak-stats.demolab.com?user=Rian-Joy-Mascarenhas&background=ffffff&border=d0d7de&stroke=d0d7de&ring=26a641&fire=26a641&currStreakNum=1f2328&sideNums=1f2328&currStreakLabel=216e39&sideLabels=57606a&dates=57606a" alt="Rian Joy Mascarenhas GitHub Streak" />
  </picture>
</p>

<p>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://github-profile-summary-cards.vercel.app/api/cards/profile-details?username=Rian-Joy-Mascarenhas&theme=github_dark" />
    <img src="https://github-profile-summary-cards.vercel.app/api/cards/profile-details?username=Rian-Joy-Mascarenhas&theme=vue" alt="Rian Joy Mascarenhas GitHub Contribution Summary Graph" />
  </picture>
</p>

</div>

---

<div align="center">

<h2>Contributions</h2>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://ghchart.rshah.org/39d353/Rian-Joy-Mascarenhas" />
  <img src="https://ghchart.rshah.org/216e39/Rian-Joy-Mascarenhas" alt="Rian Joy Mascarenhas GitHub Contribution Calendar" />
</picture>

<!--
  Contribution Snake (GitHub Action Setup):
  To replace or pair the chart above with an animated contribution snake:
  1. Add `.github/workflows/snake.yml` using `Platane/snk@v3` targeting `outputs: dist/github-contribution-grid-snake.svg` and `dist/github-contribution-grid-snake-dark.svg` on branch `output`.
  2. Run the workflow once under Actions, then uncomment the <picture> block below:

  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Rian-Joy-Mascarenhas/Rian-Joy-Mascarenhas/output/github-contribution-grid-snake-dark.svg" />
    <img src="https://raw.githubusercontent.com/Rian-Joy-Mascarenhas/Rian-Joy-Mascarenhas/output/github-contribution-grid-snake.svg" alt="GitHub Contribution Snake Animation" />
  </picture>
-->

</div>

---

<div align="center">

<h2>Connect</h2>

<p>
  <a href="mailto:riyanmascarenhas2@gmail.com">
    <picture>
  <source media="(prefers-color-scheme: dark)" srcset="art/email-dark.svg" />
  <img src="art/email-light.svg" alt="Email riyanmascarenhas2@gmail.com" width="180" />
</picture>
  </a>
  <a href="https://github.com/Rian-Joy-Mascarenhas/portfolio">
    <picture>
  <source media="(prefers-color-scheme: dark)" srcset="art/contact-portfolio-dark.svg" />
  <img src="art/contact-portfolio-light.svg" alt="Personal Portfolio Repository" width="180" />
</picture>
  </a>
  <a href="https://github.com/Rian-Joy-Mascarenhas">
    <picture>
  <source media="(prefers-color-scheme: dark)" srcset="art/github-dark.svg" />
  <img src="art/github-light.svg" alt="GitHub Profile" width="180" />
</picture>
  </a>
</p>

<br />

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="art/footer-dark.svg" />
  <img src="art/footer-light.svg" alt="" width="100%" />
</picture>

</div>
