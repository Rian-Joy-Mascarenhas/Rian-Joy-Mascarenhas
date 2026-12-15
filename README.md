# Rian Joy Mascarenhas

Master of Computer Applications (MCA) candidate at Manipal Institute of Technology (MIT), MAHE, based in India. I build full-stack web applications and applied machine learning tools—following features from database schemas and backend APIs through predictive pipelines to clean, accessible interfaces.

Explore my selected public projects below, along with the technologies I use across them and ongoing graduate coursework and algorithm practice.

## Featured Projects

### [Matchday — International Football Match Predictor](https://github.com/Rian-Joy-Mascarenhas/world-cup-predictor) · [Live Demo](https://rian-joy-mascarenhas-world-cup-predicto-appstreamlit-app-crma0r.streamlit.app/)

Interactive Streamlit dashboard for forecasting international football match outcomes, comparing head-to-head histories, inspecting team form, and simulating World Cup fixtures—built for analysts and fans exploring matchup probabilities.

- **Technical detail:** Pairs a soft-voting `scikit-learn` ensemble (`LogisticRegression` + `HistGradientBoostingClassifier`) with chronological Elo ratings, 10-match rolling form, tournament weights, and historical FIFA rankings using strict pre-match date cutoffs (`bisect_left` in `FIFARankings`) to avoid same-day ranking leakage; evaluated on rolling 2016–2021 folds and a 4,249-match 2022–2025 out-of-time benchmark (`60.16%` accuracy, `0.8756` log loss), backed by 9 `unittest` / Streamlit `AppTest` checks and Playwright + `axe-core` WCAG A/AA scans.

### [Smart Warehouse & Invoice Management System](https://github.com/Rian-Joy-Mascarenhas/smart-warehouse)

Full-stack inventory, customer, sales order, and invoicing web application helping small businesses and warehouse operators manage stock movements, track orders, generate invoices, and review sales trends. *(Team project — repository owner & contributor)*

- **Technical detail & my contributions:** Powered by a Flask + PyMongo REST API with JWT authentication (`Flask-JWT-Extended`, `bcrypt`), `Chart.js` analytics, and per-user isolated MongoDB tenant databases (`warehouse_user_<user_id>`). I built the invoice backend and UI (`invoice_routes.py`, `models/invoice.py`, `pdf_generator.py`, `invoice.js`) with atomic sequential `INV-YYYY-XXXXXX` numbering and `ReportLab` PDF export, implemented the SMTP OTP email service and 3-step HMAC-SHA256 password-reset flow, added input validation across API and browser forms, and updated the Windows `startup.bat` launcher.

### [CampusEvent — Campus Event & Volunteer Management System](https://github.com/Ohil09/campus-event-management) · [Merged PR #8](https://github.com/Ohil09/campus-event-management/pull/8)

Role-based university portal connecting students, event organizers, volunteers, and administrators in one workflow to publish campus events, manage registrations, coordinate volunteers, and gather event feedback. *(Course team project)*

- **Technical detail & my contributions:** Built with PHP 8.2+, MariaDB/MySQL, HTML5, CSS3, and vanilla JavaScript. Across 11 commits and merged PR #8, I implemented the administrator dashboard (`admin/admin-dashboard.php`) and reporting views (`admin/administration-reports.php`) with `mysqli` prepared statements, `random_bytes`/`hash_equals` CSRF verification, and `password_hash`-backed organizer account creation, and updated login, registration, and organizer views with client/server validation.

### [Personal Portfolio](https://github.com/Rian-Joy-Mascarenhas/portfolio)

Single-page developer portfolio presenting selected software projects, graduate coursework, and contact options for recruiters, engineers, and collaborators.

- **Technical detail:** Zero-dependency static site (`index.html`, `styles.css`, `script.js`) using semantic HTML landmarks, responsive CSS Grid/Flexbox layouts, self-hosted `.woff2` typography (`Manrope`, `Newsreader`, `IBM Plex Mono`), `prefers-reduced-motion` support, and progressive-enhancement clipboard copy via `navigator.clipboard`.

### [MCA Coursework & Research Archive](https://github.com/Rian-Joy-Mascarenhas/MCA)

Curated academic archive documenting first-semester Master of Computer Applications laboratory implementations, mini-project reports, and research methodology work at MIT Manipal.

- **Technical detail:** Spans 11 weeks of C++ OOP practicals (`MCA 4142`: operator overloading, virtual base classes, runtime polymorphism, binary file serialization), 9 weeks of Oracle SQL and PL/SQL labs (`MCA 4141`: 39 analytical queries, cursors, triggers, stored procedures/functions, and a BCNF-normalized Mobile Manufacturing System mini-project report), 11 weeks of Web Technology labs (`MCA 4143`), and an RMTC research report and proposal on rigid 3D–2D medical image registration using deep learning.

## Technologies by Use

- **Backend & APIs:** Python (`Flask`, `Flask-JWT-Extended`, `bcrypt`, `ReportLab`), PHP (`8.2+`, `mysqli` prepared statements, session & CSRF protection)
- **Data & Machine Learning:** `pandas`, `NumPy`, `scikit-learn` (`LogisticRegression`, `HistGradientBoostingClassifier`, `VotingClassifier`), `SciPy`, `Streamlit`
- **Databases:** MongoDB (`PyMongo`, per-tenant database isolation, atomic counters), MariaDB / MySQL, Oracle SQL & PL/SQL (cursors, triggers, stored procedures)
- **Frontend & UI:** Semantic HTML5, responsive CSS3 (Grid, Flexbox, custom properties), vanilla JavaScript (`Fetch API`, DOM, `Chart.js`)
- **Systems & Core CS:** C++ (OOP, virtual inheritance, binary file I/O)
- **Testing & Tooling:** `unittest`, `streamlit.testing.v1`, Playwright & `@axe-core/playwright`, Git & GitHub, Apache / XAMPP

## Current Work & Practice

- **Graduate Studies & Research:** Pursuing an MCA at MIT Manipal (MAHE), building on a BCA foundation and continuing research methodology work in deep learning for 3D–2D medical image registration ([`MCA`](https://github.com/Rian-Joy-Mascarenhas/MCA)).
- **Algorithms & SQL Practice ([`leetcode-solutions`](https://github.com/Rian-Joy-Mascarenhas/leetcode-solutions)):** Solving C++ and SQL problems across arrays, hash tables, linked lists, strings, stacks, tries, two pointers, and relational queries.
- **Active Project Iteration:** Refining chronological validation, testing, and accessibility on [`world-cup-predictor`](https://github.com/Rian-Joy-Mascarenhas/world-cup-predictor) alongside updates to [`portfolio`](https://github.com/Rian-Joy-Mascarenhas/portfolio).

## Contact

- **Email:** [riyanmascarenhas2@gmail.com](mailto:riyanmascarenhas2@gmail.com)
- **GitHub:** [github.com/Rian-Joy-Mascarenhas](https://github.com/Rian-Joy-Mascarenhas)
- **Portfolio Source:** [Rian-Joy-Mascarenhas/portfolio](https://github.com/Rian-Joy-Mascarenhas/portfolio)

Open to software engineering internships, full-stack or applied ML projects, and technical collaborations.
