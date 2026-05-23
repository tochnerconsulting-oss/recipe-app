/**
 * Import recipes from the Google Drive "Recipes" folder.
 *
 * One-time setup:
 *   1. https://console.cloud.google.com → create a project (or reuse one)
 *   2. APIs & Services → Library → enable "Google Drive API"
 *   3. APIs & Services → Credentials → Create credentials → OAuth client ID
 *        → Application type: Desktop app
 *   4. Copy the client ID and secret into .env (see .env.example)
 *
 * Usage:
 *   npm run import-recipes
 *
 * First run pops a browser tab asking you to sign in to Google. After that the
 * refresh token is cached in .google-token.json (gitignored) and subsequent
 * runs are silent.
 */
import { createServer } from "node:http";
import { existsSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { exec } from "node:child_process";
import { google } from "googleapis";
import { parseRecipe } from "../lib/parseRecipe";
import type { Recipe } from "../types/recipe";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ROOT = resolve(__dirname, "..");

const ENV_PATH = resolve(ROOT, ".env");
const TOKEN_PATH = resolve(ROOT, ".google-token.json");
const OUT_PATH = resolve(ROOT, "data/recipes.json");

const SCOPES = ["https://www.googleapis.com/auth/drive.readonly"];

function loadEnv() {
  if (!existsSync(ENV_PATH)) return;
  const raw = readFileSync(ENV_PATH, "utf8");
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const m = trimmed.match(/^([A-Z0-9_]+)\s*=\s*(.*)$/i);
    if (!m) continue;
    let value = m[2];
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (process.env[m[1]] === undefined) process.env[m[1]] = value;
  }
}

async function authorize() {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  if (!clientId || !clientSecret) {
    console.error(
      "Missing GOOGLE_CLIENT_ID / GOOGLE_CLIENT_SECRET. See .env.example.",
    );
    process.exit(1);
  }

  const redirectPort = 5375;
  const redirectUri = `http://localhost:${redirectPort}`;
  const oauth2 = new google.auth.OAuth2(clientId, clientSecret, redirectUri);

  if (existsSync(TOKEN_PATH)) {
    const token = JSON.parse(readFileSync(TOKEN_PATH, "utf8"));
    oauth2.setCredentials(token);
    return oauth2;
  }

  const authUrl = oauth2.generateAuthUrl({
    access_type: "offline",
    scope: SCOPES,
    prompt: "consent",
  });

  console.log("Opening browser to authorize Google Drive access…");
  console.log(`If it doesn't open, visit:\n  ${authUrl}\n`);

  const code = await new Promise<string>((resolveCode, rejectCode) => {
    const server = createServer((req, res) => {
      const url = new URL(req.url || "/", redirectUri);
      const c = url.searchParams.get("code");
      if (c) {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end(
          "<h1>Authorized.</h1><p>You can close this tab and return to your terminal.</p>",
        );
        server.close();
        resolveCode(c);
      } else {
        res.writeHead(400);
        res.end("No code");
        rejectCode(new Error("No code in callback"));
      }
    });
    server.listen(redirectPort, () => {
      const opener =
        process.platform === "darwin"
          ? "open"
          : process.platform === "win32"
            ? "start"
            : "xdg-open";
      exec(`${opener} "${authUrl}"`);
    });
  });

  const { tokens } = await oauth2.getToken(code);
  oauth2.setCredentials(tokens);
  writeFileSync(TOKEN_PATH, JSON.stringify(tokens, null, 2));
  console.log(`Saved refresh token to ${TOKEN_PATH}`);
  return oauth2;
}

type DriveItem = {
  id: string;
  name: string;
  mimeType: string;
  parents?: string[];
};

async function listFolder(
  drive: ReturnType<typeof google.drive>,
  folderId: string,
): Promise<DriveItem[]> {
  const items: DriveItem[] = [];
  let pageToken: string | undefined;
  do {
    const res = await drive.files.list({
      q: `'${folderId}' in parents and trashed = false`,
      fields: "nextPageToken, files(id, name, mimeType, parents)",
      pageSize: 100,
      pageToken,
    });
    if (res.data.files) items.push(...(res.data.files as DriveItem[]));
    pageToken = res.data.nextPageToken || undefined;
  } while (pageToken);
  return items;
}

async function exportDocAsText(
  drive: ReturnType<typeof google.drive>,
  fileId: string,
): Promise<string> {
  const res = await drive.files.export(
    { fileId, mimeType: "text/plain" },
    { responseType: "text" },
  );
  return res.data as unknown as string;
}

function normalizeExportedText(text: string): string {
  // Drive's text export starts with a UTF-8 BOM and uses CRLF on some platforms.
  return text.replace(/^﻿/, "").replace(/\r\n/g, "\n");
}

async function main() {
  loadEnv();

  const folderId = process.env.GOOGLE_DRIVE_FOLDER_ID;
  if (!folderId) {
    console.error("Missing GOOGLE_DRIVE_FOLDER_ID. See .env.example.");
    process.exit(1);
  }

  const auth = await authorize();
  const drive = google.drive({ version: "v3", auth });

  console.log("Listing Drive folder…");
  const topLevel = await listFolder(drive, folderId);

  // The folder is organized as: <Recipes>/<Category>/<Recipe.gdoc>
  // We treat each subfolder as a category bucket. Loose docs at the root are
  // imported with category "Uncategorized".
  const docs: { item: DriveItem; category: string }[] = [];
  for (const item of topLevel) {
    if (item.mimeType === "application/vnd.google-apps.folder") {
      const inside = await listFolder(drive, item.id);
      for (const sub of inside) {
        if (sub.mimeType === "application/vnd.google-apps.document") {
          docs.push({ item: sub, category: item.name });
        }
      }
    } else if (item.mimeType === "application/vnd.google-apps.document") {
      docs.push({ item, category: "Uncategorized" });
    }
  }

  console.log(`Found ${docs.length} recipe docs. Fetching contents…`);

  const recipes: Recipe[] = [];
  for (const { item, category } of docs) {
    try {
      const raw = normalizeExportedText(await exportDocAsText(drive, item.id));
      const parsed = parseRecipe({
        rawText: raw,
        folderCategory: category,
        fallbackName: item.name,
        driveDocId: item.id,
      });
      recipes.push(parsed);
      console.log(`  ✓ ${category} / ${parsed.name}`);
    } catch (err) {
      console.warn(`  ✗ ${category} / ${item.name}: ${(err as Error).message}`);
    }
  }

  recipes.sort((a, b) => a.name.localeCompare(b.name));

  mkdirSync(dirname(OUT_PATH), { recursive: true });
  writeFileSync(OUT_PATH, JSON.stringify(recipes, null, 2) + "\n", "utf8");
  console.log(`\nWrote ${recipes.length} recipes to ${OUT_PATH}`);
  console.log(
    `Next: commit data/recipes.json and push to deploy via Vercel.`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
