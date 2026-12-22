import { readFile } from "node:fs/promises";
import path from "node:path";
import { InlineMarkdown } from "@/components/inline-markdown";
import { Questions } from "@/components/questions";

function renderText(source: string) {
  return (
    <InlineMarkdown
      source={source}
      linkClassName="border-b hover:text-zinc-100"
    />
  );
}

export default async function PonderingPage() {
  const source = await readFile(
    path.join(process.cwd(), "src/content/pondering.md"),
    "utf8",
  );
  const [body, closing] = source.trim().split(/^---$/m);
  const [intro, ...entries] = body.split(/^## /m);
  const [title, ...description] = intro.trim().split("\n");
  const questions = entries.map((entry) => {
    const [question, ...lines] = entry.trim().split("\n");
    const context = lines.join("\n").trim();
    return { question, context: context && renderText(context) };
  });

  return (
    <Questions
      title={title.replace(/^# /, "")}
      intro={renderText(description.join("\n"))}
      questions={questions}
      closing={closing && renderText(closing)}
    />
  );
}
