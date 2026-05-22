# FloodGuard — Features Summary

A features-only snapshot of what the FloodGuard website currently does. No styling, no colors, no design tokens — just functionality, content, and page-by-page capability.

---

## 1. What FloodGuard is

A climate-risk intelligence platform for India, organized into two product systems:

- **Risk Horizon** — forward-looking climate risk projections (flood, drought, heatwave) for India's 726 districts, with a 1972 historical baseline, projections to 2100, at 30m spatial resolution.
- **Pulse** — real-time, operational early-warning monitoring for the same three hazards, refreshed on per-hazard cadences (flood every 3–6 hours, heatwave hourly, drought weekly).

Audience: government, disaster management, insurance, infrastructure, real estate, agriculture, financial institutions, urban planners, researchers, community/resilience networks.

---

## 2. Site map

22 HTML pages total.

**Marketing & general**
- Homepage (`index-standalone-src.html`)
- How It Works (`how-it-works.html`)
- Solutions / Who We Serve (`solutions.html`)
- Who This Is For — sector breakdown (`who-its-for.html`)
- Use Cases by sector (`floodguard_usecases_page.html`)
- Pricing & Plans (`pricing.html`)
- About / team / mission (`about.html`)
- Contact (`contact.html`)
- Book a Demo (`demo.html`)
- API & Developers (`developers.html`)
- Insights / research index (`insights.html`)
- Blog index + detail (`floodguard_blog_page.html`)

**Risk Horizon product pages**
- Flood Risk (`flood-risk.html`)
- Drought Risk (`drought-risk.html`)
- Heatwave Risk (`heatwave-risk.html`)

**Pulse product pages**
- Flood Pulse wireframe (`floodguard_pulse_wireframe.html`)
- Drought Pulse wireframe (`drought_pulse_wireframe.html`)
- Heatwave Pulse wireframe (`heatwave_pulse_wireframe.html`)
- Unified Pulse (`pulse_unified.html`)

**Bundle**
- `FloodGuard.html` — single self-contained bundled build at project root.

---

## 3. Cross-site features (appear on most/all pages)

- Sticky top nav with logo, dropdown menus (Products → Risk Horizon / Pulse → per-hazard pages; Learn → How It Works / Who This Is For; Developers → API / Pricing; Resources → Blog / Use Cases), About, and a "Book a Demo" CTA.
- Footer with: company entity, tagline, location (Hyderabad, India · Est. 2025), and 3 link columns (Risk Horizon, Pulse, Company) + bottom copyright bar.
- Standard CTA strip near the bottom of every marketing page: lead headline + supporting copy + dual buttons ("Join the Waitlist" + "Book a Demo") + a bulleted capability list.
- "Launching on World Environment Day — June 5" launch pill on the homepage hero (animated indicator).
- A live disaster ticker / alert chip strip on Pulse pages.

---

## 4. Homepage features

**Hero (split layout)**
- Tagline + headline ("See risk before it becomes loss") + intro paragraph.
- Two primary buttons: Join the Waitlist, Book a Demo.
- Animated "launch" pill (pulse animation, blinking dot, flashing text).
- Live data-source row: IMD, CWC, ISRO, ESA Sentinel, ERA5 logo strip.

**Interactive India Disaster Record (warming stripes viz)** — the marquee homepage feature.
- One vertical stripe per year, 1972–2025 (54 years of climate data).
- Each stripe color-coded by dominant hazard (flood / drought / heatwave / mixed) and warming anomaly.
- **Filter tabs:** All / Flood / Drought / Heat / Mixed — clicking dims non-matching years.
- **Hover:** floating flyout shows year, dominant disaster type, temperature anomaly vs 1971–2000, a one-line event description, and three mini severity bars (Flood %, Drought %, Heat %).
- **Click-to-lock:** clicking a stripe locks the flyout open until clicked again or another bar is selected.
- Header dynamically updates to the hovered year and its anomaly.
- 2024 stripe is visually marked as the founding year of FloodGuard.
- Per-hazard summary stats below the stripes (Flood high-risk zones %, Drought arable land %, Heat critical cities %).

**Products section** — "Two Systems. One Climate Intelligence Platform."
- **Risk Horizon** card with 3 hazard tiles (Flood / Drought / Heatwave), each with an availability status ("Available at Launch" or "Launching Soon"). Stats row: 726+ districts, 75-year horizon to 2100, 38+ risk parameters, 30m spatial resolution.
- **Pulse** card with 3 hazard tiles (Flood / Drought / Heatwave Pulse), same status pattern. Stats row: 312 districts currently live on Pulse, 3-day advance warning, 91% 3-day forecast accuracy (verified 2022–2024).
- Animated counters on stats (count up when scrolled into view).

**How It Works (brief)** — 4-step illustrated pipeline:
1. Climate & Historical Data
2. Geospatial Intelligence
3. Risk Modeling & Monitoring
4. Decision Intelligence
+ "Learn More" link to the full How It Works page.

**Who This Is For (brief)** — 6 sector cards with custom-drawn line icons:
- Governments & Urban Planning
- Disaster Management Authorities
- Infrastructure & Real Estate
- Insurance & Financial Systems
- Climate & Research Institutions
- Communities & Resilience Networks
+ "Explore Use Cases" link.

**Launch CTA strip + footer** (standard).

**Scroll-reveal animations** on most sections.

---

## 5. Risk Horizon hazard pages (Flood / Drought / Heatwave Risk)

Each page follows the same structure with hazard-specific content:

- **Hero:** badge + per-hazard headline + sub-copy + Waitlist/Demo CTAs.
- **Hazard-specific climate stripes viz** in the hero right panel (e.g. Flood: severity stripes 1972–2025 with legend Extreme / Severe / Moderate / Low).
- **Key Insights** strip (3 stats): e.g. "68% flood risk rising by 2050 under current scenarios", "493 districts already past natural variability", "91% model validated against real events".
- **Dashboard preview** mockup: "Risk Horizon · Flood Dashboard" with district explorer, scenario toggle, and export tools (visual mockup, not interactive).
- **District insights table** — Top 10 districts by risk increase, with: rank, district + state, risk-increase percentage bar, % change vs 1990–2020 baseline, and severity badge (Critical / High / Elevated). Scenario indicator (e.g. "RCP 4.5 · 2050").
- **Advanced features triptych** — three side-by-side columns:
  - **Flood Risk Modeling:** multi-return-period analysis (2yr / 5yr / 10yr / 25yr / 50yr / 200yr exposure tiers).
  - **Event Intelligence:** flash flood persistence, multi-day inundation, cascading events, compound rainfall.
  - **Risk Intelligence Outputs:** flood risk scoring, exposure hotspot ID, terrain/drainage vulnerability, population & infrastructure exposure, climate-adjusted intensity, district-level intelligence layers.
- **CTA strip** with hazard-specific capability bullets (726 districts, 38+ parameters, baseline to 1972, projections to 2100 under RCP 4.5 & 8.5, 30m resolution, TCFD-aligned outputs).

The Drought and Heatwave Risk pages mirror this skeleton with their own indicators (e.g. Drought: water stress evolution; Heatwave: heat stress + urban heat island + labour productivity).

---

## 6. Pulse hazard pages (per-hazard wireframes)

Each Pulse page (Flood / Drought / Heatwave) follows the same operational pattern:

- **Live alert ticker** at top of page — scrolling district alerts (e.g. "Maharashtra · Marathwada · SPI −2.1 · Extreme · Reservoir 14%").
- **Hero:** "Real-time [hazard] early warning" badge + headline + intro.
- **Hero data-source row:** which live feeds power it (IMD, CWC, ISRO MODIS, ERA5 SM, GRACE-FO, ECMWF, ESA Sentinel, etc).
- **Right panel — Live Stress Monitor** with active-alert count and visual stress map mockup.
- **Stats strip:** 726 districts tracked, X% detection/onset accuracy, 5+ indices fused per district.
- **Signal panel** — per-hazard signal breakdown:
  - **Drought Pulse:** 5 signals — Soil Moisture Anomaly (ERA5), SPI (rainfall deficit), NDVI (vegetation/crop health), Reservoir Fill (CWC, 130+ major + 250+ medium), GRACE-FO groundwater.
  - **Heatwave Pulse:** 4 signals — IMD temperature feeds, ERA5 humidity, wet-bulb calculations, urban heat island coefficients.
  - **Flood Pulse:** river stage from 480+ CWC gauges, satellite SAR overpass fusion, depth estimation, inundation extent.
- **Drought Index Definitions** panel (Drought Pulse only) — the science behind each fused index, with source + cadence + resolution.
- **Crop Stress Risk table** (Drought) — current season, by crop, with NDVI / SPI / risk badge.
- **Alert Tier System** (Heatwave) — four tiers with wet-bulb / dry-bulb thresholds and prescribed responses for health, labour, and infrastructure teams.
- **Highest-Risk Cities Live table** (Heatwave) — ranked cities with state, severity bar, and risk badge.
- **72-Hour Forecast Timeline** (Flood/Unified Pulse) — visual timeline of how alert levels evolve across hazards over 72 hours, refreshed each ECMWF cycle.
- **Community Intelligence — Field reporting form**:
  - Lets users report ground-truth (flood event / crop stress / health impact, etc).
  - Form fields include hazard type, location, crop (Drought), severity, photo upload.
  - Reports fused into the Pulse score, weighted by reliability.
- **How It Works** (per hazard) — short 4-step grid (signal → fusion → district score → alert delivery).
- **Developer Access (per-hazard API)** — sample endpoints, sample JSON response, scopes (SPI/NDVI/soil/reservoir + 60-day crop failure for Drought; wet-bulb + heat index + 48-hr forecast for Heatwave; flood depth + inundation + 3-day forecast for Flood).
- **CTA strip** — "Subscribe to alerts" / "Book a Demo".

**Unified Pulse page** combines all three hazards in one dashboard view: one pulse, three hazards, district map, active-alert feed, common 72-hour timeline.

---

## 7. How It Works page

- Hero: "From raw data to risk decision" + stats (200ms API response, 30m spatial resolution, 6+ data pipelines).
- 5-step "process at a glance" pill rail (Ingest → Fuse → Run hazard algorithms → Score exposure & vulnerability → Deliver decision-ready output).
- Deep pipeline breakdown by layer:
  - **Layer 1 — Data Ingestion:** satellite + gauge fusion (40+ live feeds), incl. ISRO SAR, IMD rain gauges, CWC river stations, ERA5 reanalysis. Quality-checked and gap-filled.
  - **Layer 2 — Climate Modelling:** CMIP6 downscaling using IITM Pune's bias-corrected framework, 12-model ensemble, BCSD statistical downscaling to 30m, RCP 2.6 / 4.5 / 8.5 outputs, hindcast validated 1972–2025, monsoon variability correction, TCFD-aligned 2050/2100 outputs.
  - **Layer 3 — Hazard Algorithms:** per-hazard pipelines — Flood: HEC-RAS hydrodynamic + SAR validation. Drought: SPEI-3 / SPI-6 + reservoir + NDVI. Heatwave: WBGT + UHI coefficient + excess mortality index.
  - **Layer 4 — Delivery:** REST API (200ms, Python/JS/R SDKs), interactive dashboard, bulk data exports, GIS-ready raster tiles, source provenance attached.
- **Data Pipeline visual** — 4-node flow (Observation Sources → Processing & QC → Hazard Modelling → Delivery) with icons and source lists at each node.

---

## 8. Solutions / Who This Is For / Use Cases

- **Solutions:** top-level audience pitch — "Built for decisions that can't afford uncertainty." Lists the broad decision contexts FloodGuard powers (infrastructure planning to 2050, underwriting today, active-event response).
- **Who This Is For:** per-sector card grid. Each sector tile links to a deeper use-case section.
- **Use Cases by sector:** detailed use-case tiles per sector. Examples:
  - District-level alerts 6 hours before peak discharge (DM offices).
  - Flood-proof your next master plan (urban planning — RCP-overlaid GIS).
  - Mortgage risk scoring at origination (insurance/finance).
  - Portfolio climate dashboard for TCFD reporting.
  - Last-mile community alert mobile app.
- **Sector brochures CTA** — downloadable per-sector PDFs (insurance, infrastructure, agriculture, government, etc.) summarising capability + worked case study + data sources.

---

## 9. Pricing page

- **Pricing hero** ("Transparent plans. No surprises.").
- **Monthly / Annual billing toggle** with "Save 20%" badge — toggling rewrites prices live via JS.
- **3 plan cards** side-by-side:
  - **Starter** — ₹15,000 / month. Flood risk scores, India coverage, basic features.
  - **Professional (featured)** — ₹45,000 / month. Full Horizon suite, India + South Asia coverage, more API calls.
  - **Enterprise** — Custom pricing. Everything in Professional + global/custom geography, unlimited API, custom model training, on-prem deploy, dedicated climate scientist, 99.9% SLA, SSO/LDAP, custom integrations.
- **Full Feature Comparison table** — every capability across all 3 plans, side-by-side.
  - Compare across: data products, geography, custom uploads, monthly API call quotas, support tier, SLAs, etc.
- **Add-ons grid** — paid extensions (Custom Integration, etc.).
- **Enterprise band** — section pitching national-scale resilience programs (custom model calibration on your basins/gauges/land use).
- **Pricing FAQ** — accordion-style:
  - Trial available? (14-day Starter free trial, no card).
  - How is location query volume counted?
  - Mid-cycle upgrades? (yes, prorated; downgrades next cycle).
  - INR vs USD pricing? (INR for India, USD international/enterprise).
  - Government procurement support? (GeM portal, rate contracts).
  - What is "Dedicated Climate Scientist Support"?

---

## 10. Demo / Book-a-Demo page

- Hero: "See your risk live. In 45 minutes."
- 3 badges: Free / Climate scientist on every call / Available within 48 hours.
- Live demo dashboard preview mockup.
- "What you'll see" — 3 numbered cards mapped to demo timeline:
  - Minutes 0–15: Live risk analysis on YOUR geography.
  - Minutes 15–30: Product walkthrough.
  - Minutes 30–45: Q&A with the climate scientist.
- **Request a Demo form** — fields: name, work email, organisation, role, sector, geography, use case (textarea). Privacy note. Submit → "We'll reach out within 4 hours".
- **Demo FAQ:** length, who's on the call, scheduling speed, can I bring technical team, etc.

---

## 11. Contact page

- Hero: "Let's build resilience together."
- Multi-purpose contact form (Sales / Government / Partnerships / Research / Press / API support routing).
- Sidebar — direct team contacts (named people + role + email).
- Office info block:
  - Headquarters: Bengaluru, Karnataka.
  - Operating geography: India · Bangladesh · Sri Lanka · Nepal · Vietnam (pilot).
  - Working hours: Mon–Fri, 9am–6pm IST; emergency support 24/7.
- "What happens next" — expectations after submitting the form.

---

## 12. About page

- Hero / company intro.
- **Vision:** "A world where no decision is made blind to climate risk."
- **Mission:** "Turning uncertainty into intelligence." (Long-form prose included.)
- **5 values:**
  1. Science, first
  2. Built for India
  3. Decision-ready
  4. Reliability in real time
  5. Honest about uncertainty
- **Our Science** section — how risk intelligence is built (links to How It Works).
- **Data Sources** section — list of trusted source organizations powering the platform.
- **The Team** grid:
  - Dhanya Bulla — founder lead (LinkedIn link).
  - Vasuprada Pottumuttu — geospatial / mapping lead (LinkedIn link).
  - Team Focus card — listed disciplines: hydrology & climate modeling, AI/ML for real-time prediction, geospatial analysis & remote sensing.
  - Unified Intelligence team focus.

---

## 13. Developers / API page

- Hero: "Build on top of FloodGuard." Buttons: Get API Access / View Endpoints.
- **Capabilities grid:**
  - Real-Time Alerts (webhook-based).
  - REST API with JSON.
  - Climate Scenario Projections (RCP scenarios + time horizons).
  - Historical Events database.
- **Endpoint reference** — clickable left-nav listing endpoints, each opening a detail panel on the right:
  - `GET /risk/flood` — Flood Risk Score by coordinate + optional scenario projection. Full parameter table (lat, lon, scenario, horizon_year, etc.), sample response JSON.
  - `POST /risk/polygon` — Polygon Risk Aggregation (GeoJSON polygon → exposure distribution, avg depth, affected area).
  - `GET /pulse/active` — Active Flood Alerts (bounding box or admin region; refreshed every 15 minutes from satellite + gauge fusion).
  - `POST /pulse/subscribe` — Subscribe webhook to a geography for real-time alerts (polygon / bbox / district code targeting).
  - `GET /horizon/scenarios` — Climate Scenario Projections across multiple RCPs and time horizons.
  - `GET /events/historical` — Validated historical flood event database (30+ years, event boundaries, durations, peak depths, affected populations).
- Each endpoint detail panel shows parameter table, request body, sample response with syntax-highlighted JSON.
- **Example applications** — what teams have built:
  - Mortgage risk scoring at origination.
  - Community flood-alert mobile app (webhook-based).
  - Portfolio climate dashboard for TCFD.
- **Python SDK section** — `floodguard-python`. Features: typed Pydantic response models, batch utilities, pandas-friendly outputs.
- **Access tiers** — Free / Starter / Pro / Enterprise developer tiers.

---

## 14. Insights / Research page

- Hero: "Insights from risk, data, and reality." with research stats.
- **Filter panel:**
  - Search box across articles & case studies.
  - Topic chips: All / Flood / Heatwave / Drought / Climate Science / Urban Risk / Policy. Clicking a chip filters the article list live (client-side JS).
- **Tab system** — Insights / Case Studies / Whitepapers.
- **Featured article card** with category badge, "Featured" tag, date, read-time, headline, excerpt, "Read the Analysis" link.
- **Article grid** — repeating cards with category badge, date, read time, title, excerpt, "Products featured" pointers (linking to Risk Horizon / Pulse pages).
- **Newsletter signup block.**
- **Case study cards** — separate visual treatment for case studies.

---

## 15. Blog page

- "Climate Intelligence Briefings" — research, climate data analysis, product deep-dives, policy perspectives.
- Same article-grid + filter + featured-post pattern as Insights, but treated as the blog/article surface.

---

## 16. Interactivity inventory

Things on the site that actually do something (not just static):

- **Homepage warming stripes:** filter, hover flyout, click-to-lock, header sync.
- **Animated counters** on homepage product stats (count up on scroll into view).
- **Scroll-reveal fade-ins** on most marketing sections.
- **Animated pulse / blink** on the launch pill and "join the waitlist" CTAs.
- **Live alert ticker** on Pulse pages.
- **Climate-stripe minis** on each Risk Horizon page (one per hazard, with legend).
- **Top-10 districts bar charts** on risk pages.
- **Per-hazard signal panels** on Pulse pages.
- **Crop Stress table** (Drought Pulse) and **Live Cities table** (Heatwave Pulse).
- **Field-report form** on each Pulse page (Community Intelligence).
- **Pricing toggle** Monthly/Annual that rewrites prices.
- **Demo request form** with multi-step structure.
- **Contact form** with routing.
- **Endpoint switcher** on the Developers page (click endpoint nav → switch detail panel).
- **Insights filters** (search + topic chips; live-filtering article cards).
- **Nav dropdowns** for Products / Learn / Developers / Resources.

---

## 17. Data sources advertised across the site

- IMD (India Meteorological Department) — temperature, rainfall, gauge networks
- CWC (Central Water Commission) — 480+ river gauges, reservoir reports
- ISRO MODIS / SAR — satellite observation
- ESA Sentinel — satellite SAR
- ERA5 (Reanalysis) — humidity, soil moisture
- GRACE-FO — groundwater anomaly
- ECMWF — operational forecast cycles
- IITM Pune — bias-corrected downscaling framework
- CMIP6 — global climate model ensemble

---

## 18. Hard numbers used across the site (canonical figures)

- 726 districts in India covered
- 1972 → 2025 historical baseline (54 years)
- Projections to 2100 (75-year horizon)
- 30m native spatial resolution
- 38+ risk parameters per district
- 312 districts live on Pulse today
- 3-day flood advance warning
- 91% flood 3-day forecast accuracy (2022–2024 validated)
- 87% drought onset detection accuracy
- 5+ drought indices fused per district
- 4 heatwave signals per district
- 500+ Indian cities monitored on Heatwave Pulse
- 480+ CWC river gauges integrated
- 130+ major + 250+ medium reservoirs tracked
- 40+ live data feeds ingested daily
- 200ms API response time
- 6+ data pipelines

---

## 19. Roadmap / launch signals on the site

- "Launching on World Environment Day — June 5" announcement on homepage hero.
- Per-module availability tags: "Available at Launch" vs "Launching Soon" — currently Flood (Risk + Pulse) is "Available at Launch"; Drought and Heatwave modules are "Launching Soon".
- Waitlist signup CTAs throughout the site for early access.

---

*End of features.md — this is purely the functional/content surface of the site. For the design system that styles it, see `design.md`.*
