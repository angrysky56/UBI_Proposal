# MV‑UBI Pilot for Long‑Haul Truckers on the I‑80 Corridor

**Package contents**
1) Draft brief for a **Public Benefit Trust** (mandated to serve displaced transportation workers).
2) Sample **Escalator Statute** with logistics‑specific automation proxies and coefficients.
3) Public **Outcomes Dashboard Specification** tailored to a mobile, multi‑state workforce.

---

## 1) Draft Brief — I‑80 Transportation Workers Dividend Trust ("TWD Trust")

### Mission & Mandate
**Purpose.** Provide a subsistence‑level, cash‑based dividend (MV‑UBI) to long‑haul trucking workers operating along the I‑80 corridor who are displaced or at material risk of displacement due to automation and related logistics efficiencies; protect recipient dignity; and ensure that productivity gains from automation and commons assets are shared, not concentrated.

**Geography.** Initial five‑state compact: **California, Nevada, Utah, Wyoming, Nebraska** (Phase 1). Designed for rapid accession by **Iowa, Illinois** (Phase 1b) and national scale (Phase 2).

**Population.** Primary: CDL‑A holders with ≥12 months verifiable OTR experience in the prior 36 months and ≥30,000 I‑80 corridor miles (ELD/IFTA/dispatch verified). Secondary: dock/yard/dispatch workers materially tied to corridor freight movements (verified via payroll/HRIS + hours share).

**Benefit.** Subsistence MV‑UBI equal to **50% of the corridor‑weighted single‑adult poverty line**, disbursed **weekly**, for a minimum of **24 months**, portable across states, with no means test, no work requirement, and no restrictions on spending.

**Escalator.** On day one, benefit includes a rule‑based **Automation/Commons Surplus Escalator** (see Statute) with transparent weights (α, β, γ), capped by inflation guardrails.

### Governance
- **Form.** Independent **Public Benefit Trust** created by multi‑state compact statute, recognized as an instrumentality of the compact states; fiduciary duty to beneficiaries and the public interest.
- **Board.** 11 voting members: (3) worker representatives selected via sortition from eligible CDL‑A recipients; (2) logistics/operations experts; (2) labor economists; (2) public interest/civil rights; (1) state comptroller/auditor designee (rotating); (1) safety/AV engineering expert. Non‑voting: inspector general (IG), chief data officer (CDO).
- **Independence.** Board members serve staggered 4‑year terms; removal only for cause. Rule changes to escalator parameters require **supermajority (8/11)** + **citizens’ jury** concurrence (120 randomly selected recipients, ⅔ vote).

### Funding Stack (Pilot)
1. **Carbon Dividend Fund** — corridor‑level fee‑and‑dividend (fuel importers/refiners; upstream permits) remitted to the Trust.
2. **Automation Efficiency Fee** — narrow‑base levy on **autonomous freight operations** over public roads in pilot states (per **autonomous vehicle‑miles** and **autonomous ton‑miles**; see proxies). Transitional, review every 3 years.
3. **Commons Rents** — share of **spectrum auction renewals**, **public right‑of‑way permits**, **state logistics facility concessions**, and **state land value capture increments** adjacent to I‑80 freight nodes.
4. **Anchor Contributions** — voluntary tithe/MOUs from AV trucking firms, cloud/AI providers, and major carriers in exchange for reputational credits and regulatory stability pledges.

### Delivery & Operations
- **Identity & Eligibility.** Government ID + CDL‑A + **privacy‑preserving proof** of corridor exposure (ZK attestations over ELD/dispatch data to prevent doxxing). Periodic re‑attestation every 6 months.
- **Payment Rails.** Open‑source **public wallet** (bank‑linked) + offline‑capable debit card. Weekly disbursements with instant settlement; dispute hotline 24/7.
- **Data Stewardship.** CDO oversees differential privacy releases, API access for auditors/evaluators, and zero‑knowledge compliance proofs.
- **Anti‑Capture Pairings.** Parallel policy bundle at state/local level: (a) **service wage multipliers** (1.5–2.0×) for essential 3D work; (b) by‑right infill + ADUs near logistics hubs; (c) procurement/R&D prizes for sanitation, repair, and roadside‑assist robotics.

### Evaluation & Transparency
- **Design.** Stepped‑wedge rollout across ZIPs/depots **or** lottery within oversubscribed cohorts for clean identification.
- **Metrics.** Poverty gap, debt delinquency, health utilization, job transitions, crash/safety outcomes, macro price signals (see Dashboard Spec).
- **Reporting.** Quarterly public reports; annual audited financials; independent replication grants.

---

## 2) Sample Escalator Statute (Model Language)

> **Section 1. Short Title.** This Act may be cited as the *Transportation Workers Dividend Escalator Act*.

> **Section 2. Definitions.**
> (a) **"Trust"** means the I‑80 Transportation Workers Dividend Trust.
> (b) **"Eligible Beneficiary"** means an individual meeting eligibility criteria set by the compact and Trust rules.
> (c) **"Automation Surplus"** means measured gains in logistics productivity attributable to autonomous or AI‑enhanced operations over public rights‑of‑way and related facilities.
> (d) **"Autonomous Vehicle‑Mile (AV‑mile)"** means one mile traveled on a public roadway by a commercial motor vehicle operating at SAE Level 3+ without continuous human driving.
> (e) **"Autonomous Ton‑Mile (AV‑ton‑mile)"** means one ton of freight moved one mile by a vehicle accruing AV‑miles.
> (f) **"Labor Displacement Index (LDI)"** means a composite indicator of reduced human driver hours per revenue ton‑mile attributable to automation, constructed by the Trust’s CDO from ELD logs, carrier payroll, and DOT reports.
> (g) **"Carbon Revenue"** means net proceeds from corridor carbon fees after administrative costs.
> (h) **"Commons Rents"** means net proceeds from spectrum renewals, public ROW concessions, and designated land value capture increments.

> **Section 3. Dividend Formula.**
> (1) The **per‑capita monthly dividend** shall be set as:
> \[\boxed{\text{UBI}_t = \text{Base}_t + \alpha\cdot \text{CarbonRev}_t + \beta\cdot \text{AutoSurplus}_t + \gamma\cdot \text{CommonsRents}_t}\]
> where each term is expressed on a per‑eligible‑beneficiary basis and smoothed via a 3‑quarter moving average.
>
> (2) **Base** equals 50% of the corridor‑weighted single‑adult poverty line divided by 12 and indexed annually to CPI‑U‑R‑S.
>
> (3) **Coefficients**. Initial values: \(\alpha=0.65\), \(\beta=0.35\), \(\gamma=0.50\). Coefficients may be adjusted no more than ±0.10 per review, not to exceed caps set by Section 7, upon 8/11 Board vote and ⅔ citizens’ jury concurrence.

> **Section 4. Automation Surplus Measurement.**
> (a) **Primary Proxies (weighted sum):**
>  • **P1 — AV‑ton‑miles per quarter** on public roads within pilot states (weight 0.40).
>  • **P2 — Reduction in human driver hours per revenue ton‑mile** (ELD/payroll derived) (weight 0.35).
>  • **P3 — Logistics Total Factor Productivity (TFP) growth** in NAICS 484/488 modal subsectors adjusted for fuel (weight 0.15).
>  • **P4 — Safety Externality Delta**: crash rates (injury/fatal) for AV vs. human‑operated heavy trucks; positive deltas boost surplus, negative deltas reduce it (weight 0.10).
>
> (b) The **Automation Surplus** equals the weighted, normalized index of P1–P4 multiplied by the audited **Automation Revenue Base** (sum of automation fees and earmarked anchor contributions) divided by eligible beneficiary count.
>
> (c) **Data Sources.** DOT/State AV pilot reports; carrier‑provided telemetry; certified third‑party auditors; ELD/IFTA datasets under data‑sharing MOUs; FMCSA crash data.

> **Section 5. Inflation & Price Guardrails.**
> (a) If corridor **core CPI** exceeds the synthetic control by **>0.5 percentage points** for **two consecutive quarters**, the escalator component shall be **dampened by 50%** until convergence.
> (b) If **median rent‑to‑income** rises by **>2 pp** relative to control, the Trust shall recommend housing supply actions; absent action within 2 quarters, the **γ** component is reallocated 50% to **targeted rental assistance**.

> **Section 6. Floors, Caps, and Portability.**
> (a) Floor: UBI_t shall not fall below Base_t.
> (b) Cap: Quarterly growth in \(\alpha,\beta,\gamma\) terms shall not exceed **+15%** quarter‑over‑quarter.
> (c) Portability: Payments follow the worker across compact states; beneficiaries retain eligibility during training or temporary non‑driving periods up to 12 months.

> **Section 7. Governance & Review.**
> (a) **Triennial Review** by independent evaluators; public hearing; publication of methodology and code.
> (b) **Audit.** Annual financial and data audits by the Inspector General; all aggregate flows published via open APIs with differential privacy.
> (c) **Sunset/Snapback.** Sections 3–5 sunset in 6 years unless reauthorized; absent reauthorization, escalator components snap back to \(\alpha=0.40, \beta=0.20, \gamma=0.30\) for two years while the legislature deliberates.

> **Section 8. Anti‑Substitution & Non‑Interference.** UBI shall not be used to reduce statutory workers’ comp, unemployment insurance, or safety standards. Employers are prohibited from conditioning employment on assignment of UBI.

> **Section 9. Severability.** If any provision is held invalid, remaining provisions remain in effect.

---

## 3) Outcomes Dashboard — Public Specification

### Objectives
Provide policymakers, workers, and the public a **real‑time, privacy‑preserving** view of whether the MV‑UBI pilot is meeting its aims: (a) household stability, (b) safe and orderly labor transitions, (c) macro stability, and (d) fair sharing of automation gains.

### KPI Framework (with definitions & sources)

**A. Household Stability**
- **A1. Poverty Gap Reduction (%)**: change in average gap between household income and poverty threshold. *Source:* tax/benefits microsim + survey panel.
- **A2. Food Insecurity (%)**: 6‑item USDA module quarterly. *Source:* panel survey.
- **A3. Debt Delinquency Rate (%)**: 60+ day delinquency among recipients vs. control. *Source:* credit bureau (tokenized), DP protected.
- **A4. Health Utilization**: ER visits and mental‑health crisis encounters per 1,000 recipients. *Source:* HIE claims (de‑identified).

**B. Labor Transition & Dynamism**
- **B1. Employment Volatility**: month‑to‑month separations/hires rate. *Source:* payroll/HRIS (tokenized).
- **B2. Training/Upskilling Uptake**: certifications completed in logistics, maintenance, AV safety ops. *Source:* education partners.
- **B3. New Business Formation**: EIN registrations per 10,000 recipients. *Source:* state filings.
- **B4. Time‑to‑Placement**: median days from displacement to next role (including non‑driving). *Source:* UI + HRIS.

**C. Safety & Externalities**
- **C1. Heavy‑Truck Crash Rate**: injury/fatal crashes per 100M VMT, AV vs. human. *Source:* FMCSA/State DOT.
- **C2. Roadside Violations**: HOS/maintenance violations per 10k inspections. *Source:* roadside inspection data.
- **C3. Emissions Intensity**: grams CO₂e per ton‑mile (fleet‑weighted). *Source:* carrier telemetry + fuel data.

**D. Macro/Price Stability**
- **D1. Core CPI Delta**: corridor CPI minus synthetic control (pp). *Source:* BLS + custom index.
- **D2. Rent‑to‑Income Ratio**: median share for recipients vs. control (pp). *Source:* rental panel + survey.
- **D3. Local Small‑Biz Revenues**: card‑present sales within trucker‑dense ZIPs vs. control. *Source:* payment processors (aggregated).

**E. Program Integrity & Equity**
- **E1. Payment Reliability**: failed/late disbursements per 10k. *Source:* wallet logs.
- **E2. Fraud/Breach Incidents**: confirmed cases per 10k; time‑to‑resolution. *Source:* IG reports.
- **E3. Take‑Up Rate**: eligible vs. enrolled (%), by state and demographic. *Source:* Trust admin data.
- **E4. Distribution Equity**: Gini/Palma for total transfers across subgroups; disparity flags. *Source:* admin + survey.

### Data Architecture & Privacy
- **Identity**: KYC with salted hashes; CDL verification via DMV/ELD providers; corridor exposure attested via ZK proofs over ELD/dispatch records.
- **Pipelines**: streaming ingestion to a privacy layer (DP budgets; k‑anonymity), then to an analytics warehouse; reproducible code published.
- **Access**: Public dashboard (aggregates), researcher tier (DP query interface), auditor tier (secure room access to raw under legal authority).

### Visualization & UX (public portal)
- **Topline**: Four dials (A–D) with green/yellow/red status vs. targets.
- **Trends**: Time‑series charts for each KPI with confidence bands and control comparisons.
- **Map**: Corridor map with state/ZIP overlays for eligibility, take‑up, and local outcomes.
- **Equity Lens**: Toggle to display subgroup disparities and whether gaps are narrowing.
- **Fiscal Panel**: Real‑time inflows/outflows, per‑capita amounts, and coefficient contributions (α, β, γ).
- **Methods Tab**: Plain‑language explanations; downloadable code and data dictionary.

### Targets & Triggers (publicly pre‑committed)
- **Household**: A1 ≥ −30%; A2 ≥ −25%; A3 ≥ −20%; A4 ≥ −10% within 12 months.
- **Labor**: B1 volatility ↓ ≥10%; B2 ↑ ≥15%; B4 time‑to‑placement ↓ ≥20%.
- **Safety**: C1 AV advantage ≥10% lower crash rate; C2 violations ↓ ≥10%.
- **Macro**: D1 ≤ +0.3 pp; D2 stable or ↓.
- **Integrity**: E1 failures < 3/10k; E2 < 0.5/10k; E3 take‑up ≥ 75%.
- **Scaling Trigger**: Hit ≥70% of targets for 3 consecutive quarters **and** stay within Macro guardrails → expand cohort coverage 3–5× and increase β by +0.05 (within caps).

### Implementation Timeline (Pilot)
- **Months 0–3**: MOUs (states, carriers, ELD providers), Trust setup, data architecture.
- **Months 4–6**: Enrollment drive, first disbursements, dashboard beta.
- **Months 7–12**: First public report; guardrail monitoring; parameter tuning if needed.
- **Months 13–24**: Independent evaluation, replication grants, scale decision.

---

### Appendices (optional for the full package)
- **A. Model MOU** (carriers/ELD providers → privacy‑preserving data sharing).
- **B. Public Wallet Technical Spec** (APIs, settlement, offline mode, accessibility).
- **C. Evaluation Protocol** (pre‑registered outcomes, identification strategy, ethics).
- **D. Housing Supply Lock Toolkit** (model zoning amendments near logistics hubs).

