import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const START_MARKER = "<!-- GUESTBOOK:START -->";
const END_MARKER = "<!-- GUESTBOOK:END -->";
const MAX_ENTRIES = 15;
const MAX_LENGTH = 160;

/**
 * Extracts the message text from either a GitHub Issue Form body or plain text.
 * @param {string} rawBody
 * @returns {string}
 */
export function extractMessage(rawBody) {
  if (!rawBody) return "";
  const formMatch = rawBody.match(/###\s+Message\s*\r?\n+([\s\S]*?)(?:\r?\n###\s+|$)/i);
  const extracted = formMatch ? formMatch[1] : rawBody;
  if (extracted.trim() === "_No response_") return "";
  return extracted;
}

/**
 * Strips HTML and escapes markdown special characters to prevent injection.
 * @param {string} text
 * @returns {string}
 */
export function sanitizeMessage(text) {
  const withoutHtml = text.replace(/<[^>]*>/g, " ");
  const singleLine = withoutHtml.replace(/\s+/g, " ").trim();
  const escaped = singleLine.replace(/[\\`*_{}[\]()#|<>~]/g, "\\$&");
  if (escaped.length <= MAX_LENGTH) return escaped;
  return `${escaped.slice(0, MAX_LENGTH - 3).replace(/\\$/, "")}...`;
}

/**
 * Validates a GitHub handle and returns an updated README string.
 * @param {string} readmeContent
 * @param {string} author
 * @param {string} rawBody
 * @param {string} isoDate
 * @returns {{ updated: boolean, content: string, reason?: string }}
 */
export function appendGuestbookEntry(readmeContent, author, rawBody, isoDate) {
  if (!/^[A-Za-z0-9-]+$/.test(author)) {
    return { updated: false, content: readmeContent, reason: "Invalid GitHub username." };
  }

  const message = sanitizeMessage(extractMessage(rawBody));
  if (!message) {
    return { updated: false, content: readmeContent, reason: "Empty message." };
  }

  const startIdx = readmeContent.indexOf(START_MARKER);
  const endIdx = readmeContent.indexOf(END_MARKER);
  if (startIdx === -1 || endIdx === -1 || endIdx < startIdx) {
    return { updated: false, content: readmeContent, reason: "Guestbook markers not found." };
  }

  const sectionStart = startIdx + START_MARKER.length;
  const existingSection = readmeContent.slice(sectionStart, endIdx).trim();
  const existingEntries = existingSection
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.startsWith("- **["));

  const date = isoDate.slice(0, 10);
  const newEntry = `- **[@${author}](https://github.com/${author})** (${date}): ${message}`;
  const nextEntries = [newEntry, ...existingEntries].slice(0, MAX_ENTRIES);

  const updatedContent =
    readmeContent.slice(0, sectionStart) +
    "\n" +
    nextEntries.join("\n") +
    "\n" +
    readmeContent.slice(endIdx);

  return { updated: true, content: updatedContent };
}

function main() {
  const readmePath = path.resolve(process.cwd(), "README.md");
  const author = process.env.ISSUE_AUTHOR || "";
  const rawBody = process.env.ISSUE_BODY || "";
  const createdAt = process.env.ISSUE_CREATED_AT || new Date().toISOString();

  const currentReadme = fs.readFileSync(readmePath, "utf8");
  const result = appendGuestbookEntry(currentReadme, author, rawBody, createdAt);

  if (!result.updated) {
    console.log(`Skipped guestbook update: ${result.reason}`);
    return;
  }

  fs.writeFileSync(readmePath, result.content, "utf8");
  console.log(`Added guestbook note from @${author}.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  main();
}
