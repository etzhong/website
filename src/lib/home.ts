import { readFileSync } from "node:fs";
import path from "node:path";

export function getHome() {
  const source = readFileSync(
    path.join(process.cwd(), "src/content/home.md"),
    "utf8",
  );
  const [heading, ...body] = source.trim().split(/\r?\n/);
  const paragraphs = body
    .join("\n")
    .trim()
    .split(/\n\s*\n/);
  if (!heading.startsWith("# ") || !paragraphs[0]) {
    throw new Error("home.md needs a # heading and a bio paragraph.");
  }
  return {
    title: heading.slice(2),
    paragraphs,
    description: paragraphs[0]
      .replace(/\n/g, " ")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"),
  };
}
