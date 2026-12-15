<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="art/banner-dark.svg" />
  <img src="art/banner-light.svg" alt="Rian Joy Mascarenhas — Full-Stack Web Engineering and Applied Machine Learning" width="100%" />
</picture>

<br /><br />

<h1>Hey there, I'm Rian Joy Mascarenhas</h1>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://readme-typing-svg.demolab.com?font=Manrope&weight=600&size=22&pause=1000&color=DCE7CD&center=true&vCenter=true&width=600&lines=MCA+Candidate+at+MIT+Manipal%2C+India;Building+Full-Stack+Web+Apps+%26+ML+Tools;Python+%C2%B7+Flask+%C2%B7+scikit-learn+%C2%B7+PHP+%C2%B7+C%2B%2B" />
  <img src="https://readme-typing-svg.demolab.com?font=Manrope&weight=600&size=22&pause=1000&color=202F25&center=true&vCenter=true&width=600&lines=MCA+Candidate+at+MIT+Manipal%2C+India;Building+Full-Stack+Web+Apps+%26+ML+Tools;Python+%C2%B7+Flask+%C2%B7+scikit-learn+%C2%B7+PHP+%C2%B7+C%2B%2B" alt="Typing animation: MCA Candidate at MIT Manipal, India; Building Full-Stack Web Apps and ML Tools; Python, Flask, scikit-learn, PHP, C++" />
</picture>

<p>
  <a href="https://github.com/Rian-Joy-Mascarenhas?tab=followers">
    <img src="https://img.shields.io/github/followers/Rian-Joy-Mascarenhas?style=for-the-badge&color=202f25&labelColor=e9ede0" alt="GitHub followers" />
  </a>
  <a href="https://github.com/Rian-Joy-Mascarenhas?tab=repositories">
    <img src="https://img.shields.io/github/stars/Rian-Joy-Mascarenhas?affiliations=OWNER&style=for-the-badge&color=202f25&labelColor=e9ede0" alt="GitHub repository stars" />
  </a>
  <img src="https://komarev.com/ghpvc/?username=Rian-Joy-Mascarenhas&style=for-the-badge&color=202f25&label=Profile+Views" alt="GitHub profile views" />
</p>

</div>

---

## About Me

<table width="100%">
  <tr>
    <td width="65%" valign="top">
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
    <td width="35%" align="center" valign="middle">
      <img src="https://raw.githubusercontent.com/Rian-Joy-Mascarenhas/portfolio/main/assets/studio.webp" alt="Portrait of Rian Joy Mascarenhas" width="230" />
    </td>
  </tr>
</table>

---

## Featured Projects

### [Matchday — International Football Match Predictor](https://github.com/Rian-Joy-Mascarenhas/world-cup-predictor) · [Live Demo](https://rian-joy-mascarenhas-world-cup-predicto-appstreamlit-app-crma0r.streamlit.app/)

Interactive Streamlit dashboard for forecasting international football match outcomes, comparing head-to-head records, inspecting team form, and simulating World Cup fixtures—built for analysts and fans exploring matchup probabilities.

- **Technical detail:** Combines a soft-voting `scikit-learn` ensemble (`LogisticRegression` + `HistGradientBoostingClassifier`) with chronological Elo ratings, 10-match rolling form, tournament weights, and historical FIFA rankings using strict pre-match date cutoffs (`bisect_left` in `FIFARankings`) to avoid same-day ranking leakage; evaluated on rolling 2016–2021 folds and a 4,249-match 2022–2025 out-of-time benchmark (`60.16%` accuracy, `0.8756` log loss), backed by 9 `unittest` / Streamlit `AppTest` checks and Playwright + `axe-core` WCAG A/AA audits.

### [Smart Warehouse & Invoice Management System](https://github.com/Rian-Joy-Mascarenhas/smart-warehouse)

Full-stack inventory, customer, sales order, and invoicing web application helping small businesses and warehouse operators manage stock movements, track orders, generate invoices, and review sales trends. *(Team project — repository owner & contributor)*

- **Technical detail & my contributions:** Built on a Flask + PyMongo REST API with JWT authentication (`Flask-JWT-Extended`, `bcrypt`), `Chart.js` analytics, and per-user isolated MongoDB tenant databases (`warehouse_user_<user_id>`). I built the invoice backend and UI (`invoice_routes.py`, `models/invoice.py`, `pdf_generator.py`, `invoice.js`) with atomic sequential `INV-YYYY-XXXXXX` numbering and `ReportLab` PDF export, implemented the SMTP OTP email service and 3-step HMAC-SHA256 password-reset flow, added input validation across API and browser forms, and updated the Windows `startup.bat` launcher.

### [CampusEvent — Campus Event & Volunteer Management System](https://github.com/Ohil09/campus-event-management) · [Merged PR #8](https://github.com/Ohil09/campus-event-management/pull/8)

Role-based university portal connecting students, event organizers, volunteers, and administrators in one workflow to publish campus events, manage registrations, coordinate volunteers, and gather event feedback. *(Course team project)*

- **Technical detail & my contributions:** Built with PHP 8.2+, MariaDB/MySQL, HTML5, CSS3, and vanilla JavaScript. Across 11 commits and merged PR #8, I implemented the administrator dashboard (`admin/admin-dashboard.php`) and reporting views (`admin/administration-reports.php`) with `mysqli` prepared statements, `random_bytes`/`hash_equals` CSRF verification, and `password_hash`-backed organizer account creation, and updated login, registration, and organizer views with client/server validation.

### [Personal Portfolio](https://github.com/Rian-Joy-Mascarenhas/portfolio)

Single-page developer portfolio presenting selected software projects, graduate coursework, and contact options for recruiters, engineers, and collaborators.

- **Technical detail:** Zero-dependency static site (`index.html`, `styles.css`, `script.js`) using semantic HTML landmarks, responsive CSS Grid/Flexbox layouts, self-hosted `.woff2` typography (`Manrope`, `Newsreader`, `IBM Plex Mono`), `prefers-reduced-motion` support, and progressive-enhancement clipboard copy via `navigator.clipboard`.

### [MCA Coursework & Research Archive](https://github.com/Rian-Joy-Mascarenhas/MCA)

Curated academic archive documenting first-semester Master of Computer Applications laboratory implementations, mini-project reports, and research methodology work at MIT Manipal.

- **Technical detail:** Spans 11 weeks of C++ OOP practicals (`MCA 4142`: operator overloading, virtual base classes, runtime polymorphism, binary file serialization), 9 weeks of Oracle SQL and PL/SQL labs (`MCA 4141`: 39 analytical queries, cursors, triggers, stored procedures/functions, and a BCNF-normalized Mobile Manufacturing System mini-project report), 11 weeks of Web Technology labs (`MCA 4143`), and an RMTC research report and proposal on rigid 3D–2D medical image registration using deep learning.

---

<div align="center">

<h2>Tech Stack</h2>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://skillicons.dev/icons?i=python,cpp,php,html,css,js,flask,mongodb,mysql,sklearn,git,github,vscode,postman&perline=7&theme=dark" />
  <img src="https://skillicons.dev/icons?i=python,cpp,php,html,css,js,flask,mongodb,mysql,sklearn,git,github,vscode,postman&perline=7&theme=light" alt="Tech Stack: Python, C++, PHP, HTML5, CSS3, JavaScript, Flask, MongoDB, MySQL, scikit-learn, Git, GitHub, VS Code, Postman" />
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
    <source media="(prefers-color-scheme: dark)" srcset="https://github-readme-stats.vercel.app/api?username=Rian-Joy-Mascarenhas&show_icons=true&bg_color=18231c&title_color=dce7cd&icon_color=bc492b&text_color=f8f6ee&border_color=344c3d" />
    <img src="https://github-readme-stats.vercel.app/api?username=Rian-Joy-Mascarenhas&show_icons=true&bg_color=f8f6ee&title_color=202f25&icon_color=bc492b&text_color=202b23&border_color=d4d7c9" alt="Rian Joy Mascarenhas GitHub Stats" />
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://streak-stats.demolab.com?user=Rian-Joy-Mascarenhas&background=18231c&border=344c3d&stroke=344c3d&ring=bc492b&fire=bc492b&currStreakNum=f8f6ee&sideNums=f8f6ee&currStreakLabel=dce7cd&sideLabels=d4ded0&dates=d4ded0" />
    <img src="https://streak-stats.demolab.com?user=Rian-Joy-Mascarenhas&background=f8f6ee&border=d4d7c9&stroke=d4d7c9&ring=bc492b&fire=bc492b&currStreakNum=202b23&sideNums=202b23&currStreakLabel=202f25&sideLabels=505a4e&dates=505a4e" alt="Rian Joy Mascarenhas GitHub Streak" />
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
  <source media="(prefers-color-scheme: dark)" srcset="https://ghchart.rshah.org/3f7a53/Rian-Joy-Mascarenhas" />
  <img src="https://ghchart.rshah.org/202f25/Rian-Joy-Mascarenhas" alt="Rian Joy Mascarenhas GitHub Contribution Calendar" />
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
    <img src="https://img.shields.io/badge/Email-riyanmascarenhas2%40gmail.com-202f25?style=for-the-badge&logo=gmail&logoColor=f8f6ee" alt="Email riyanmascarenhas2@gmail.com" />
  </a>
  <a href="https://github.com/Rian-Joy-Mascarenhas/portfolio">
    <img src="https://img.shields.io/badge/Portfolio-Repository-202f25?style=for-the-badge&logo=github&logoColor=f8f6ee" alt="Personal Portfolio Repository" />
  </a>
  <a href="https://github.com/Rian-Joy-Mascarenhas">
    <img src="https://img.shields.io/badge/GitHub-Rian--Joy--Mascarenhas-bc492b?style=for-the-badge&logo=github&logoColor=f8f6ee" alt="GitHub Profile" />
  </a>
</p>

<br />

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:202f25,100:355240&height=110&section=footer" alt="" width="100%" />

</div>
