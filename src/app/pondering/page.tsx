import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Metadata } from "next";
import { InlineMarkdown } from "@/components/inline-markdown";
import { Questions } from "@/components/questions";

export const metadata: Metadata = {
  title: "Pondering",
};

export default async function PonderingPage() {
  const source = await readFile(
    path.join(process.cwd(), "src/content/pondering.md"),
    "utf8",
  );
  const [body, closing] = source.trim().split(/^---$/m);
  const [intro, ...entries] = body.split(/^## /m);
  const [title, ...description] = intro.trim().split("\n");
  const questions = entries.map((entry) => {
    const [heading, ...lines] = entry.trim().split("\n");
    const [question, id] = heading.split(/ \{#([\w-]+)\}$/);
    const context = lines.join("\n").trim();
    return {
      question,
      id,
      context: context && <InlineMarkdown source={context} />,
    };
  });

  return (
    <Questions
      title={title.replace(/^# /, "")}
      intro={<InlineMarkdown source={description.join("\n")} />}
      questions={questions}
      closing={closing && <InlineMarkdown source={closing} />}
    />
  );
}
