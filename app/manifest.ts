import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "RelWave — Local-First Database Client",
    short_name: "RelWave",
    description:
      "Free, MIT open-source desktop database client for PostgreSQL, MySQL, MariaDB, SQLite, DuckDB, ClickHouse, and MongoDB.",
    start_url: "/",
    display: "standalone",
    background_color: "#09090b",
    theme_color: "#09090b",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
