export const site = {
  name: "Venkat Sundaraneedi",
  handle: "0xgsvs",
  role: "Rust / Solana Engineer",
  email: "venkat.subrahmanyam.34@gmail.com",
  phone: "+91 85006 43748",
  location: "Hyderabad, Telangana, India",
  domain: "https://0xgsvs.dev",
  github: "https://github.com/0xgsvs",
  tagline: "Rust / Solana Engineer. I build programs that are provable, not just deployable.",
  description:
    "Rust / Solana Engineer. Freight Delay, a parametric indemnity protocol on Solana devnet. Notes on Rust, Solana, and Linux.",
  nav: [
    { label: "Work", href: "/#work" },
    { label: "Writing", href: "/writing" },
    { label: "Tools", href: "/tools" },
    { label: "Contact", href: "/contact" },
  ],
};

export const trana = {
  title: "Freight Delay",
  parent: "Trana Protocol",
  kicker: "Current build · ChaosCore Labs",
  description:
    "A parametric freight-delay indemnity protocol on Solana. Liquidity providers deposit USDC into a per-mint pool; shippers buy policies that settle permissionlessly when an attested arrival lands past the quoted delivery time plus a grace period. Fully collateralised at all times.",
  facts: [
    { key: "Cluster", value: "Solana devnet" },
    { key: "Program", value: "4BtUosFfNUySEGAGspfjvStCzLzqSRdfoc4Z3Z1uqGJs" },
    { key: "Tests", value: "38 LiteSVM · devnet e2e" },
    { key: "Deployed", value: "2026-10-12" },
  ],
  repo: "https://github.com/ChaosCore-labs/Trana_Protocol",
  explorer:
    "https://explorer.solana.com/address/4BtUosFfNUySEGAGspfjvStCzLzqSRdfoc4Z3Z1uqGJs?cluster=devnet",
};

export const repos = [
  {
    name: "solana-nix",
    url: "https://github.com/0xgsvs/solana-nix",
    description: "A pinned Nix flake for the Agave Solana toolchain, SBF builds, and SPL tokens.",
    lang: "Nix",
  },
  {
    name: "NixManager",
    url: "https://github.com/0xgsvs/NixManager",
    description: "Nix as a second package manager alongside an existing Linux install.",
    lang: "Nix",
  },
  {
    name: "treesitter-zig",
    url: "https://github.com/0xgsvs/treesitter-zig",
    description: "A custom tree-sitter grammar for Zig 0.17.0.",
    lang: "Tree-sitter",
  },
  {
    name: "dotfiles",
    url: "https://github.com/0xgsvs/dotfiles",
    description: "My config files, kept in public.",
    lang: "Shell",
  },
];

export const mvps = [
  {
    title: "pgjobq",
    note: "Postgres-backed job queue: retries, dead-letter queue, and SKIP LOCKED workers.",
    repo: "https://github.com/0xgsvs/pgjobq",
  },
  {
    title: "solana-guard",
    note: "Static analysis for Solana programs: six account-validation rules with text, JSON, and SARIF output.",
    repo: "https://github.com/0xgsvs/solana-guard",
  },
  {
    title: "svm-fuzz",
    note: "Invariant fuzzer for Solana programs on LiteSVM: corpus, shrinking, deterministic replay.",
    repo: "https://github.com/0xgsvs/svm-fuzz",
  },
  {
    title: "svm-range",
    note: "Vulnerable Solana program range: three challenges with exploits, patches, and write-ups.",
    repo: "https://github.com/0xgsvs/svm-range",
  },
];

export const tools = [
  { role: "Terminal", items: ["Ghostty"] },
  { role: "Shells", items: ["Fish", "Nushell"] },
  { role: "Editors", items: ["Neovim", "Helix"] },
  { role: "Multiplexer", items: ["Zellij"] },
  { role: "Search", items: ["fzf"] },
  { role: "Navigation", items: ["Zoxide"] },
  { role: "Packaging", items: ["Nix"] },
  { role: "Toolchain", items: ["mise"] },
  { role: "Keyboard", items: ["KMonad"] },
  { role: "Version control", items: ["Jujutsu (jj)", "jjui"] },
];

export const stack = [
  { role: "Languages", items: ["Rust", "TypeScript", "SQL"] },
  { role: "Solana", items: ["Anchor", "LiteSVM", "Solana CLI", "SPL Token"] },
  {
    role: "Backend & APIs",
    items: ["Tokio", "Axum", "SQLx", "WebSockets", "REST APIs"],
  },
  { role: "Data & indexing", items: ["Blockchain indexing", "PostgreSQL"] },
  { role: "Observability", items: ["Prometheus", "Grafana"] },
  { role: "Infrastructure", items: ["Docker", "Nix", "Linux", "Git"] },
  { role: "Web", items: ["Astro", "HTML", "CSS"] },
];

export const leisure = [
  {
    label: "Playing",
    items: [
      { title: "Valorant" },
      { title: "Red Dead Redemption 2" },
      { title: "Minecraft" },
      { title: "Retro emulation" },
    ],
  },
  {
    label: "Completed",
    items: [
      { title: "Grand Theft Auto V" },
      { title: "Cyberpunk 2077" },
      { title: "Need for Speed: Most Wanted", note: "2005" },
    ],
  },
  {
    label: "Reading",
    items: [
      { title: "Shadow Slave", note: "reading" },
      { title: "Martial Peak", note: "completed" },
    ],
  },
];

export const homeSections = [
  { id: "name", label: "Name", n: "01" },
  { id: "description", label: "Description", n: "02" },
  { id: "work", label: "Work", n: "03" },
  { id: "writing", label: "Writing", n: "04" },
  { id: "leisure", label: "Leisure", n: "05" },
  { id: "examples", label: "Examples", n: "06" },
  { id: "files", label: "Files", n: "07" },
  { id: "see-also", label: "See also", n: "08" },
  { id: "bugs", label: "Bugs", n: "09" },
];

export const career = {
  summary:
    "Rust / Solana engineer moving into Solana security. One year of production Rust backend work at Codezeros, owning a blockchain indexer for the Supra chain. Built and shipped Freight Delay (Trana Protocol), a freight-delay indemnity protocol on Solana devnet, as the capstone of the Turbin3 Solana Builders Program. Now in the Rektoff Solana security cohort, building the tooling side of auditing: solana-guard, svm-fuzz, and svm-range.",
  availability: {
    status: "Available now, full-time",
    location: "Hyderabad, Telangana, India",
    remote: "Open to remote",
    focus: "Rust, Solana, and security tooling",
  },
  experience: [
    {
      employer: "Codezeros",
      role: "Blockchain Developer → Rust Developer (Backend & Indexing)",
      location: "Hyderabad, India",
      period: "Jul 2025 – Aug 2026",
      bullets: [
        "Owned maintenance of a blockchain indexer for the Supra chain in Rust, covering uptime, data correctness, and recovery.",
        "Joined as a blockchain developer; reassigned to the Rust backend team, where indexer maintenance became the core of the role.",
        "Worked across Rust API services, WebSocket systems, and Prometheus/Grafana metrics.",
      ],
    },
  ],
  programs: [
    {
      name: "Turbin3",
      role: "Solana Builders Program",
      period: "Q3 2026 · completed",
      bullets: [
        "Shipped Freight Delay (Trana Protocol) as the capstone: designed, tested, and deployed to devnet within the cohort.",
      ],
    },
    {
      name: "Rektoff",
      role: "Solana Security Cohort",
      period: "Oct 2026 – present",
      bullets: [
        "Audit-focused cohort on Solana program attack surfaces: account validation, signer and owner checks, CPI safety, account revival, arithmetic.",
        "Building svm-range as the cohort artifact: vulnerable programs with working exploits, patched builds, and root-cause write-ups.",
      ],
    },
  ],
  projects: [
    {
      name: "solana-guard",
      what: "Static analyzer for Solana programs",
      stack: "Rust · syn · SARIF · CLI",
      repo: "https://github.com/0xgsvs/solana-guard",
      bullets: [
        "Parses Anchor and native Solana source and reports account-validation defects with file, line, column, severity, and a stable rule id.",
        "Six rules: missing signer, missing owner, unchecked account, init_if_needed, unsafe close, arbitrary CPI target.",
        "Emits text, JSON, or SARIF 2.1.0 for GitHub code scanning; a new rule never touches the CLI. Six vulnerable and six fixed fixtures cover every rule.",
      ],
      evidence: "6 rules · 12 fixtures",
    },
    {
      name: "svm-fuzz",
      what: "Invariant fuzzer for Solana programs",
      stack: "Rust · LiteSVM",
      repo: "https://github.com/0xgsvs/svm-fuzz",
      bullets: [
        "Generates seeded random instruction sequences against a program spec and checks lamport conservation, protected accounts, and no-unauthorised-debit invariants.",
        "Per-step account diffs, persistent corpus with stable ids, delta-debugging shrinker, and deterministic replay from a printed seed.",
        "Found a seeded is_signer bug in the fixture vault, shrank the failing sequence from 7 steps to 1, replayed it identically.",
      ],
      evidence: "18 tests · 7→1 shrink",
    },
    {
      name: "svm-range",
      what: "Vulnerable Solana program range",
      stack: "Rust · SBF",
      repo: "https://github.com/0xgsvs/svm-range",
      bullets: [
        "Three challenges, each a vulnerable crate, a patched crate, an exploit test, and a write-up: missing signer, missing owner check, unsafe close.",
        "Every challenge fails on the vulnerable build and passes on the patched build; a new challenge starts from a template.",
      ],
      evidence: "3 challenges · patched + vulnerable",
    },
    {
      name: "Freight Delay",
      what: "Parametric freight-delay indemnity · Trana Protocol",
      stack: "ChaosCore Labs · Anchor · SPL Token (USDC) · LiteSVM · 2026",
      repo: "https://github.com/ChaosCore-labs/Trana_Protocol",
      explorer: "https://explorer.solana.com/address/4BtUosFfNUySEGAGspfjvStCzLzqSRdfoc4Z3Z1uqGJs?cluster=devnet",
      bullets: [
        "Liquidity providers fund a per-mint USDC pool, shippers buy policies, and settlement pays out permissionlessly when an attested arrival lands past the quoted delivery time plus a grace period.",
        "Every payout is fully collateralised at all times; no operator is needed to settle.",
        "Program 4BtUosFfNUySEGAGspfjvStCzLzqSRdfoc4Z3Z1uqGJs, deployed 2026-10-12.",
      ],
      evidence: "38 LiteSVM tests · devnet e2e",
    },
    {
      name: "pgjobq",
      what: "Postgres-backed job queue",
      stack: "Rust · Tokio · SQLx · PostgreSQL",
      repo: "https://github.com/0xgsvs/pgjobq",
      bullets: [
        "SKIP LOCKED workers, retries with exponential backoff, dead-letter queue, cron scheduling, graceful shutdown, integration tests against a real Postgres.",
      ],
      evidence: "integration tests · Postgres",
    },
  ],
  openSource: {
    link: "https://github.com/NixOS/nixpkgs/pulls?q=is%3Apr+author%3A0xgsvs",
    bullets: [
      "22 pull requests to NixOS/nixpkgs, mostly Solana tooling: packaged surfpool, solana-platform-tools, spl-token-cli, and cargo-build-sbf.",
      "Maintain the anchor and solana-cli packages through upstream releases.",
      "Listed nixpkgs maintainer (maintainers/0xgsvs).",
    ],
  },
  skills: [
    { role: "Languages", items: ["Rust (primary)", "TypeScript", "SQL", "Bash"] },
    { role: "Solana", items: ["Anchor", "LiteSVM", "SPL Token", "Solana CLI", "SBF builds", "SVM program model"] },
    { role: "Security", items: ["static analysis with syn", "invariant fuzzing", "SARIF", "exploit and patch harnesses", "account-validation review"] },
    { role: "Backend", items: ["Tokio", "SQLx", "PostgreSQL", "WebSockets", "REST APIs"] },
    { role: "Infrastructure", items: ["Prometheus", "Grafana", "Docker", "Nix", "Linux", "Git", "CI"] },
    { role: "Building with", items: ["Pinocchio", "Token-2022", "Metaplex", "Axum", "gRPC"] },
  ],
  education: {
    degree: "B.Tech, Computer Science",
    school: "Lovely Professional University, Phagwara, India",
    period: "2020 – 2024",
  },
  languages: ["Telugu (native)", "Hindi (fluent)", "English (professional)"],
};
