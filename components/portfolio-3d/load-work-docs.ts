import fs from "node:fs"
import path from "node:path"
import { buildWorkDocs, type WorkDocMap } from "./data/workDocs"

// Reads the works write-ups (content/works/*.md) on the server at build time.
// Add or edit a work by changing the markdown files; works.ts links them by `slug`.
export function loadWorkDocs(): WorkDocMap {
  const dir = path.join(process.cwd(), "components/portfolio-3d/content/works")
  const files: Record<string, string> = {}
  for (const name of fs.readdirSync(dir)) {
    if (!name.endsWith(".md")) continue
    files[name.replace(/\.md$/, "")] = fs.readFileSync(path.join(dir, name), "utf8")
  }
  return buildWorkDocs(files)
}
