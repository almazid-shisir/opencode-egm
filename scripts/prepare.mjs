// `npm install` (including git-dependency installs by OpenCode) runs the
// package `prepare` script. The built `dist/` output is committed to this
// repository, so preparation only needs to build when dist/ is absent
// (e.g. a fresh source checkout before the first build). This keeps
// `opencode plugin add github:almazid-shisir/opencode-egm` working even
// when the installer does not install devDependencies (no `tsc`).
import { existsSync } from "node:fs"
import { spawnSync } from "node:child_process"

if (existsSync("dist/index.js")) {
  console.log("opencode-egm: prebuilt dist/ found, skipping build")
  process.exit(0)
}

const npm = process.platform === "win32" ? "npm.cmd" : "npm"
const result = spawnSync(npm, ["run", "build"], { stdio: "inherit" })
process.exit(result.status ?? 1)
