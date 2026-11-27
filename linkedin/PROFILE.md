# LinkedIn overhaul - Venkat Sundaraneedi

Source: `0xgsvs.dev`, `public/venkat-sundaraneedi-cv.pdf`, and the repo's project data.
Skill used: `li-profile` from Jakeschincariol/linkedin-agent-skill. All copy is run through `/li-human`.

Positioning: **Rust / Solana engineer who builds on-chain programs and the tooling that audits them.**
Audience: recruiters and hiring managers for Rust backend and Solana security roles, remote or Hyderabad.

**Nothing here was posted to LinkedIn.** LinkedIn has no API for profile edits, and automating the site breaches its User Agreement (account restriction risk). Paste each block yourself.

---

## Status of the live profile

I could not read your current profile: linkedin.com answers an authwall to unauthenticated requests, and no browser bridge is installed on this machine. So there is no honest score out of 100 yet.

Paste your current headline and About (or screenshot the top card) and I will score the live version against the 12-part rubric and show the delta.

What the rewrite below is built to fix, in rubric order: headline (12), about opening (10), about body (10), current role (10), experience (8), featured (8), skills (6), contact (6), banner (6).

---

## 1. Name and headline

Name field: set it to **Venkat Sundaraneedi**. That matches your CV, GitHub, and site, and recruiters search it. Your legal name can stay in the account settings.

Pick one headline (limit 220 characters):

**A - security-forward (recommended)**

```
Rust / Solana engineer: I build on-chain programs, then try to break them | Freight Delay on devnet, 38 LiteSVM tests | Open to Rust and security roles · 0xgsvs.dev
```
164 characters

**B - recruiter keyword stack**

```
Rust engineer moving into Solana security | 1 year of production Rust at Codezeros | solana-guard, svm-fuzz, svm-range | Available now, open to remote · 0xgsvs.dev
```
163 characters

**C - builder voice**

```
I write Rust that survives production and review | Supra chain indexer at Codezeros | Solana security tooling: static analysis, invariant fuzzing, exploit ranges | 0xgsvs.dev
```
174 characters

---

## 2. About

Limit is 2,600 characters. This is 1,400, at the length that keeps it readable. First two lines are what shows before "see more".

```
Your Solana program can pass its whole test suite and still lose funds in an audit. Bugs don't have to be clever to do it: a missing signer check, an owner nobody's checked, an account closed while something still points at it.

I work on both sides of that line. I write Solana programs in Rust, and the tooling that finds those bugs before an auditor does.

At Codezeros I owned a blockchain indexer for the Supra chain in Rust. Uptime, data correctness, recovery when it broke. A year of production work on a service that had to stay up.

Then I went deeper into Solana. Freight Delay (Trana Protocol) is a parametric freight-delay indemnity protocol: providers fund a USDC pool, shippers buy policies, and settlement pays out permissionlessly when an attested arrival lands past the quoted time. Every payout is collateralised, with 38 LiteSVM tests and a full devnet run.

Now I'm in the Rektoff security cohort. The work's public:

- solana-guard: static analyzer, six account-validation rules, SARIF output
- svm-fuzz: invariant fuzzer that shrank a real is_signer bug from 7 steps to 1
- svm-range: three vulnerable programs with exploits, patches, and write-ups

I maintain Solana packaging in nixpkgs: 22 PRs, anchor and solana-cli kept current.

I'm open to Rust, Solana, and security engineering roles, in Hyderabad or remote. Available now.

0xgsvs.dev · venkat.subrahmanyam.34@gmail.com
```

---

## 3. Experience

**Role 1 - current**

Title: `Rust / Solana Engineer (Independent)`
Company: `Self-employed`
Dates: `Aug 2026 - Present`
Location: `Hyderabad, Telangana, India (Remote)`

Description:

```
Protocol and open-source work between roles: the Turbin3 capstone, Solana security tooling, and nixpkgs maintenance.

- Shipped Freight Delay (Trana Protocol) to Solana devnet: USDC-backed indemnity pools, permissionless settlement, 38 LiteSVM tests plus an end-to-end devnet run.
- Built solana-guard (six-rule static analyzer with SARIF output), svm-fuzz (invariant fuzzer), and svm-range (three vulnerable programs with exploits and patches).
- 22 pull requests to NixOS/nixpkgs, packaging and maintaining Solana tooling: surfpool, solana-platform-tools, spl-token-cli, cargo-build-sbf, anchor, solana-cli.
```

**Role 2 - Codezeros**

Title: `Rust Developer (Backend & Indexing)`
Company: `Codezeros`
Dates: `Jul 2025 - Aug 2026`
Location: `Hyderabad, Telangana, India`

Description:

```
Joined as a blockchain developer and moved to the Rust backend team, where I owned a Supra chain indexer end to end.

- Kept the Supra chain indexer running: uptime, data correctness, and recovery when it stalled.
- Built and maintained Rust API services and WebSocket systems on top of the indexed data.
- Instrumented services with Prometheus and Grafana metrics.
```

Do not add "Freight Delay" as a job title. It is a project, and it sits in Projects and Featured.

---

## 4. Projects

Add these under **Projects** in the profile. Five entries, each with the repo link.

**solana-guard** - Static analyzer for Solana programs. Six account-validation rules (missing signer, missing owner, unchecked account, init_if_needed, unsafe close, arbitrary CPI target), reported with file, line, column, severity, and a stable rule id. Emits text, JSON, or SARIF 2.1.0 for GitHub code scanning. Six vulnerable and six fixed fixtures cover every rule.
Link: https://github.com/0xgsvs/solana-guard

**svm-fuzz** - Invariant fuzzer for Solana programs on LiteSVM. Generates seeded instruction sequences and checks lamport conservation, protected accounts, and no unauthorised debits. Per-step account diffs, persistent corpus, delta-debugging shrinker, deterministic replay from a printed seed. Found an is_signer bug in the fixture vault and shrank it from 7 steps to 1.
Link: https://github.com/0xgsvs/svm-fuzz

**svm-range** - Vulnerable Solana program range. Three challenges, each with a vulnerable crate, a patched crate, an exploit test, and a write-up: missing signer, missing owner check, unsafe close. Every challenge fails on the vulnerable build and passes on the patched one.
Link: https://github.com/0xgsvs/svm-range

**Freight Delay (Trana Protocol)** - Parametric freight-delay indemnity protocol on Solana devnet. Liquidity providers fund a per-mint USDC pool, shippers buy policies, and settlement pays out permissionlessly when an attested arrival lands past the quoted delivery time plus a grace period. Fully collateralised at all times. 38 LiteSVM tests plus an end-to-end devnet run. Program 4BtUosFfNUySEGAGspfjvStCzLzqSRdfoc4Z3Z1uqGJs, deployed 2026-10-12.
Link: https://github.com/ChaosCore-labs/Trana_Protocol

**pgjobq** - Postgres-backed job queue in Rust. SKIP LOCKED workers, retries with exponential backoff, dead-letter queue, cron scheduling, graceful shutdown, integration tests against a real Postgres.
Link: https://github.com/0xgsvs/pgjobq

---

## 5. Education

**Rektoff - Solana Security Cohort**

School: `Rektoff`
Dates: `Oct 2026 - Present`

```
Audit-focused cohort on Solana attack surfaces: account validation, signer and owner checks, CPI safety, account revival, arithmetic. Cohort artifact is svm-range.
```

**Turbin3 - Solana Builders Program**

School: `Turbin3`
Dates: `2026`

```
Capstone was Freight Delay (Trana Protocol): designed, tested, and deployed to Solana devnet within the cohort.
```

**B.Tech, Computer Science - Lovely Professional University**

School: `Lovely Professional University`
Dates: `2020 - 2024`

---

## 6. Skills

Pin these three, in this order: **Rust, Solana, Blockchain Security**.

Then add the rest, highest relevance first:

```
Rust, Solana, Anchor, LiteSVM, SPL Token, Solana CLI, Blockchain Security, Static Analysis, Fuzzing, SARIF, Tokio, SQLx, PostgreSQL, WebSockets, REST APIs, Prometheus, Grafana, Docker, Nix, Linux, Git, TypeScript, SQL, Bash
```

Then get the top three endorsed. Ask the Codezeros team for Rust, the Turbin3 cohort for Solana, and the Rektoff cohort for Blockchain Security.

---

## 7. Featured

Add three items, in this order:

1. **Freight Delay** - https://github.com/ChaosCore-labs/Trana_Protocol (proof of shipped protocol work)
2. **svm-range** - https://github.com/0xgsvs/svm-range (proof of security work)
3. **Portfolio** - https://0xgsvs.dev (the way to reach you)

Optional fourth: your CV, https://0xgsvs.dev/venkat-sundaraneedi-cv.pdf

---

## 8. Banner

Upload `linkedin/banner.png` (1584 x 396). It uses the site palette: paper, ink, one vermilion signal.

Line of copy used on it: "Rust / Solana engineer. I build programs that are provable, not just deployable. 0xgsvs.dev"

---

## 9. Contact info and URL

```
Website: https://0xgsvs.dev
Email: venkat.subrahmanyam.34@gmail.com
GitHub: https://github.com/0xgsvs
Custom URL: linkedin.com/in/0xgsvs
```

Set the custom URL to `linkedin.com/in/0xgsvs` if it is free. It is the only handle you use everywhere else.

Turn on **Open to work** with these titles: Rust Developer, Solana Engineer, Blockchain Security Engineer. Location Hyderabad plus Remote. Start date immediately.

---

## 10. What the rewrite cannot fix

- **Photo** (6 pts): needs a real photo, face about 60% of the frame, plain background, taken in the last two years.
- **Recommendations** (8 pts): three, each naming a specific outcome.
- **Activity** (10 pts): post or comment weekly. An empty feed reads as abandoned.

Recommendation request to send:

```
Hi [name], I am rewriting my LinkedIn for Rust and Solana security roles. Could you write me a short recommendation? One specific thing is enough: what I owned at Codezeros, what shipped in the Turbin3 capstone, or what came out of the Rektoff cohort. Two or three sentences is plenty. Thanks.
```

First post: "I spent the last month building a fuzzer that found a real signer bug in a vault. Here is the 7-step sequence it shrank to 1." That is a concrete story with a number, and it proves the security claim in the headline.

---

## Paste order

1. Name, headline (A unless you prefer B or C)
2. Photo and banner
3. About
4. Experience - independent role, then Codezeros
5. Projects - five entries
6. Education - Rektoff, Turbin3, LPU
7. Skills - pin three, add the rest
8. Featured - three links
9. Contact info, custom URL, Open to work
10. Ask three people for recommendations, publish the first post
