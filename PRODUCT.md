# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Recruiters and hiring managers, developer peers, and clients or collaborators, treated as equally important. A visitor should first browse the work and follow it through to GitHub.

## Product Purpose

A personal portfolio for Venkat Sundaraneedi, a Rust and blockchain developer working in the Solana ecosystem. The visit succeeds when a visitor reviews the work and continues to GitHub to inspect it.

## Positioning

Undecided: no formal one-sentence positioning statement has been confirmed. The site leads with a printed-manual framing and verifiable work: Freight Delay on Solana devnet, public repositories, and a live contribution trace.

## Operating Context

- Built with Astro as a static site and published at https://0xgsvs.dev.
- Content lives in the repository: profile, work, stack, and MVP items in `src/data/site.ts`; posts in `src/data/posts.ts`.
- Public identity: GitHub `0xgsvs`, email `venkat.subrahmanyam.34@gmail.com`.
- Additional public work: https://github.com/ChaosCore-labs/Trana_Protocol.
- The site is also usable from a terminal: `curl -L https://0xgsvs.dev/contact.txt` returns a vCard.

## Capabilities and Constraints

- Static pages: home, career, contact, tools, writing index and article pages, guestbook, secret, and a 404 with a command-line index.
- `/career` is the recruiter surface: experience with dates, programs, projects with source links, open source, skills, education, and languages. The homepage stays personal and links to it from See also, Files, contact, and the command palette.
- The homepage includes a leisure index for games, novels, retro emulation, and homelab/self-hosting exploration.
- No backend or database. The guestbook opens a prefilled GitHub issue; there is no on-site submission or storage.
- Contribution activity is fetched client-side from a third-party GitHub contributions API; private contributions are not included.
- No RSS feed exists.
- A CV download serves the real one-page PDF at `/venkat-sundaraneedi-cv.pdf`.
- Decorative motion respects `prefers-reduced-motion`; the command palette is a native modal dialog with keyboard navigation and restored focus.
- Open: the four projects on the homepage are labelled as personal projects with public MVPs; production hardening is out of scope.
- Open: four projects are selected; see `PROJECTS.md` for scope, milestones, and proof.

## Brand Commitments

- Name: Venkat Sundaraneedi. Handle: `0xgsvs`. Domain: `0xgsvs.dev`. Role string: `Rust / Solana Engineer` in titles, the vCard, the CV, and `/career`.
- Existing voice is printed-manual framing with terminal affordances, direct and informal, with hidden routes and easter eggs.
- These identity choices come from the incumbent site; the user has not stated whether they are fixed for future work.

## Evidence on Hand

- GitHub profile `0xgsvs` with real contribution data (314 contributions in the last year at the time of writing), and the Trana Protocol repository (Freight Delay) at `ChaosCore-labs/Trana_Protocol`, deployed on Solana devnet with 38 passing LiteSVM tests and a devnet end-to-end run.
- Professional experience includes Rust API services, WebSocket systems, blockchain indexing, Docker, and metrics with Prometheus and Grafana.
- Three on-site articles under `/writing`.
- `public/contact.txt` vCard and `public/venkat-sundaraneedi-cv.pdf`, the real CV (one page, Typst build kept outside the repo).
- Absent: testimonials, case studies, and benchmarks. The four projects are personal MVPs by design, not production services.

## Product Principles

1. Lead with work and GitHub; every project entry must resolve to real, reachable proof.
2. Never present planned or aspirational projects as shipped work.
3. Keep the terminal-native experience as personality without letting it block clarity, navigation, or accessibility.
4. Keep the professional stack and personal tooling separate: the stack lives on the homepage, the terminal setup on `/tools`.
5. Serve recruiters, peers, and clients in one surface; do not optimize for one at another's expense.
6. Stay static and dependency-light: no database, no server-side state, and keep third-party runtime calls resilient to failure.
