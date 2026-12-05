// Generates public/<resumeFile>.pdf from the /resume page using headless Edge or Chrome.
// Usage: npm run resume:pdf   (builds the site, prints the PDF, then rebuilds so the
// Download button links straight to the PDF file)
import { spawn } from "node:child_process";
import { existsSync, mkdtempSync } from "node:fs";
import os from "node:os";
import path from "node:path";

const PORT = 3123;
const OUTPUT = path.resolve("public", "Vikas-Lale-Resume.pdf");

const browserCandidates = [
  process.env.BROWSER_PATH,
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean);

const browser = browserCandidates.find((p) => existsSync(p));
if (!browser) {
  console.error("No Edge/Chrome found. Set BROWSER_PATH to a Chromium-based browser.");
  process.exit(1);
}

function run(cmd, args) {
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, args, { stdio: "inherit", shell: process.platform === "win32" });
    child.on("exit", (code) => (code === 0 ? resolve() : reject(new Error(`${cmd} exited with ${code}`))));
  });
}

async function waitForServer(url, timeoutMs = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error(`Server did not start at ${url}`);
}

// Fail fast if a previous run left a server on our port.
try {
  await fetch(`http://localhost:${PORT}`, { signal: AbortSignal.timeout(2000) });
  console.error(`Port ${PORT} is already in use (a leftover server?). Stop it and try again.`);
  process.exit(1);
} catch {}

await run("npx", ["next", "build"]);

const server = spawn("npx", ["next", "start", "-p", String(PORT)], {
  stdio: "ignore",
  shell: process.platform === "win32",
});

try {
  await waitForServer(`http://localhost:${PORT}/resume`);
  // Use a throwaway profile so headless mode never attaches to an already-open browser window.
  const profileDir = mkdtempSync(path.join(os.tmpdir(), "resume-pdf-"));
  await run(`"${browser}"`, [
    "--headless=new",
    `--user-data-dir="${profileDir}"`,
    "--no-first-run",
    "--disable-gpu",
    "--no-pdf-header-footer",
    "--print-to-pdf-no-header",
    `--print-to-pdf="${OUTPUT}"`,
    `http://localhost:${PORT}/resume`,
  ]);
  console.log(`\nResume PDF written to ${OUTPUT}`);
} finally {
  if (process.platform === "win32") {
    spawn("taskkill", ["/pid", String(server.pid), "/T", "/F"], { stdio: "ignore" });
  } else {
    server.kill();
  }
}

// Rebuild so the static pages pick up the new PDF and link to it directly.
await run("npx", ["next", "build"]);
