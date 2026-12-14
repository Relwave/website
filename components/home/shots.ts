export const SHOT_W = 1920;
export const SHOT_H = 1020;

export type Region = { x: number; y: number; w: number; h: number };

export const SHOTS: Record<
  | "sqlQuery"
  | "sqlData"
  | "tableViewer"
  | "indexHealth"
  | "erDiagram"
  | "gitStatus"
  | "dashboard"
  | "aggregationBuilder"
  | "mongoRelationships"
  | "mongoMigrations"
  | "chart"
  | "monitoring",
  { src: string; alt: string }
> = {
  sqlQuery: {
    src: "/screenshots/SQLWorkspaceWithBigQuery.png",
    alt: "RelWave SQL Workspace with multi-line query editor and schema sidebar",
  },
  sqlData: {
    src: "/screenshots/SQLWorkspaceWithBigData.png",
    alt: "RelWave SQL Workspace displaying large result sets in the data grid",
  },
  tableViewer: {
    src: "/screenshots/TableViewer.png",
    alt: "RelWave Table Viewer with structured rows, column types, and quick actions",
  },
  indexHealth: {
    src: "/screenshots/IndexHealth.png",
    alt: "RelWave Index Health panel showing index usage, bloat, and diagnostics",
  },
  erDiagram: {
    src: "/screenshots/ERDiagram.png",
    alt: "RelWave interactive ER Diagram with primary keys, foreign keys, and relationship lines",
  },
  gitStatus: {
    src: "/screenshots/GitStatus.png",
    alt: "RelWave Git integration showing branch status, schema diffs, and commit history",
  },
  dashboard: {
    src: "/screenshots/Dashboard.png",
    alt: "RelWave database overview dashboard with key metrics and table stats",
  },
  aggregationBuilder: {
    src: "/screenshots/AggregationBuilder.png",
    alt: "RelWave MongoDB Aggregation Pipeline Builder with stage cards and live preview",
  },
  mongoRelationships: {
    src: "/screenshots/MongoDBRelationships.png",
    alt: "RelWave MongoDB collection relationships inspector",
  },
  mongoMigrations: {
    src: "/screenshots/MongoMigrations.png",
    alt: "RelWave MongoDB migrations workflow",
  },
  chart: {
    src: "/screenshots/Chart.png",
    alt: "RelWave AI-powered chart builder visualizing query results",
  },
  monitoring: {
    src: "/screenshots/Monitoring.png",
    alt: "RelWave Monitoring dashboard with live WebSocket telemetry and active queries",
  },
};

export type ShotName = keyof typeof SHOTS;

export const R = {
  full: { x: 0, y: 0, w: SHOT_W, h: SHOT_H },
  heroStart: { x: 220, y: 80, w: 1480, h: 786 },
  workspaceEditor: { x: 180, y: 60, w: 1520, h: 808 },
  workspaceGrid: { x: 200, y: 190, w: 1540, h: 818 },
  workspacePanel: { x: 160, y: 60, w: 1580, h: 839 },
  diagramCenter: { x: 240, y: 90, w: 1360, h: 722 },
  chartCenter: { x: 220, y: 90, w: 1480, h: 786 },
} satisfies Record<string, Region>;

export type Frame = {
  shot: ShotName;
  focus?: Region;
  fit?: "cover" | "contain" | "smart";
  label?: string;
};

export function lerpRegion(a: Region, b: Region, t: number): Region {
  return {
    x: a.x + (b.x - a.x) * t,
    y: a.y + (b.y - a.y) * t,
    w: a.w + (b.w - a.w) * t,
    h: a.h + (b.h - a.h) * t,
  };
}
