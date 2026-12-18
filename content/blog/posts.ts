export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  updatedAt?: string;
  readingTime: string;
  tags: string[];
  keywords: string[];
  coverImage?: string;
  content: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "relwave-1-6-redis-client-and-obsidian-sync",
    title: "RelWave 1.6: Local-First Redis Client, Pub/Sub Inspector & Obsidian Schema Sync",
    description:
      "RelWave 1.6 adds Redis as its 8th built-in engine—with non-blocking SCAN key browsing, a guarded CLI console, Slowlog viewer, and live Pub/Sub—alongside one-way Obsidian vault export.",
    publishedAt: "2026-12-18",
    updatedAt: "2026-12-18",
    readingTime: "5 min read",
    tags: ["Release 1.6", "Redis", "Obsidian"],
    keywords: [
      "local-first redis gui client",
      "open source redis desktop client",
      "redis pub sub inspector",
      "redis slowlog viewer",
      "export database schema to obsidian",
      "database er diagram obsidian canvas",
      "relwave 1.6",
    ],
    coverImage: "/screenshots/v1.6.0.png",
    content: `RelWave 1.6 brings two major workflow additions into one MIT-licensed, local-first desktop app: **native Redis support (Engine #8)** and **one-way Obsidian vault export**.

Instead of bolting Redis onto a SQL table grid or requiring paid extensions, RelWave introduces a dedicated Key-Value workspace alongside PostgreSQL, MySQL, MariaDB, SQLite, DuckDB, ClickHouse, and MongoDB.

## Non-Blocking Redis Key Browser

![RelWave Redis Key Browser showing SCAN pagination, namespace tree, and value editor](/screenshots/RedisKeyBrowser.png)

Production Redis instances should never be stalled by \`KEYS *\`. RelWave's key explorer uses cursor-paginated \`SCAN\` with \`MATCH\` pattern filters, type pills, and a \`:\`-delimited namespace tree so you can navigate nested keys like \`session:user:42\` without blocking the server.

Key details built for safety and data fidelity:

- **Type-aware editors** for \`string\` (raw + lossless JSON formatting), \`hash\`, \`list\`, \`set\`, \`zset\`, and \`stream\` (read-only view).
- **Atomic create-only & TTL preservation:** Creating a new key checks for collisions atomically (\`SET ... NX\` and atomic Lua for collections), while editing a string uses \`KEEPTTL\` so existing expirations are never extended or wiped out.
- **Zero-surprise mutations:** Indexed list deletion validates the row value before removing the exact index, and bulk edits validate every pipeline command.

## Guarded CLI Console, Slowlog & Pub/Sub Inspector

Redis debugging often splits across terminals and GUI tools. RelWave keeps them in one workspace while isolating their connections:

![RelWave Redis CLI Console with db selector and RESP output](/screenshots/redisCliConsole.png)

- **Guarded CLI Console:** Includes \`db0\`–\`db15\` selection, command history, tab autocomplete, and RESP formatting. Read-Only connections block mutations, and destructive commands like \`FLUSHDB\`, \`FLUSHALL\`, \`DEL\`, \`UNLINK\`, \`CONFIG\`, \`EVAL\`, and \`SHUTDOWN\` require explicit confirmation.
- **Dedicated CLI & Pub/Sub Sockets:** CLI and \`SUBSCRIBE\`/\`PSUBSCRIBE\` sessions run on isolated \`ioredis\` connections so subscriber mode never interferes with key browsing, and teardown is cleaned up automatically when switching databases or closing profiles.
- **Slowlog Viewer:** Inspect \`SLOWLOG GET\` entries with formatted \`µs\`/\`ms\`/\`s\` durations, severity highlights, client metadata, and full command arguments.

![RelWave Redis Pub/Sub Inspector with live channel streaming and Pretty JSON](/screenshots/redisPubSub.png)

## One-Way Obsidian Schema & Diagram Export

Engineering teams already document architecture decisions in Markdown. With **Settings → Obsidian**, RelWave exports connected SQL and MongoDB databases straight into a local Obsidian vault:

![RelWave Obsidian Vault Settings dialog](/screenshots/ObsidianSettingsDialog.png)

- **Non-destructive refreshes:** Generated sections live inside \`<!-- RELWAVE:GENERATED:START/END -->\` markers, preserving your YAML frontmatter properties and personal notes outside generated blocks.
- **Interlinked knowledge base:** Generates \`Overview.md\`, \`Tables/*.md\`, \`Collections/*.md\`, \`Views/*.md\`, \`Queries/*.md\` with \`[[wikilinks]]\`, Mermaid \`erDiagram\` notes, and native \`Diagrams/schema.canvas\` boards mapped from your ER diagram layout.
- **Schema-diff runbooks & Index Health:** Generates \`Migrations/*-schema-diff.md\` runbooks from live schema drift and exports \`Diagnostics/index-health.md\` audits.

![Exported Obsidian schema summary and interlinked database notes](/screenshots/obsidianAISchemaSummary.png)

## Free & Open Source

RelWave remains 100% free and MIT open source for Windows and Linux—no cloud account, no telemetry lock-in, and no paywalled database drivers.

- Explore all 8 engines on [Supported Databases](/databases)
- See how RelWave stacks up on [Compare](/compare)
- [Download the latest release](/#download)
`,
  },
];

export function getAllPosts(): BlogPost[] {
  return [...BLOG_POSTS].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
