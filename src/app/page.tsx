import { Home } from "@/components/home";
import { InlineMarkdown } from "@/components/inline-markdown";
import { getHome } from "@/lib/home";

export default function HomePage() {
  const { title, paragraphs } = getHome();
  return (
    <Home
      title={title}
      paragraphs={paragraphs.map((source, index) => (
        <InlineMarkdown
          key={index}
          source={source}
          linkClassName="border-b inline-block"
        />
      ))}
    />
  );
}
