import { ImageResponse } from "next/og";
import { getBlogBySlug } from "@/lib/blogs";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { siteMetadata } from "@/data/siteMetadata";

export { getBlogParams as generateStaticParams } from "@/lib/blogs";

export async function GET(
  _request: Request,
  { params }: RouteContext<"/blog/[slug]/og">,
) {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);
  if (!blog) return new Response(null, { status: 404 });

  const title = blog.title.slice(0, 100);
  const [font, headshot] = await Promise.all([
    readFile(
      path.join(process.cwd(), "public/_static/fonts/SpaceGrotesk-Regular.ttf"),
    ),
    readFile(path.join(process.cwd(), "public/_static/headshot.jpg")),
  ]);

  return new ImageResponse(
    <div
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px 88px",
        backgroundColor: "#09090b",
        color: "#f4f4f5",
        fontFamily: "Space Grotesk",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", fontSize: 32 }}>
        {/* ImageResponse embeds the portrait directly in the generated PNG. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`data:image/jpeg;base64,${headshot.toString("base64")}`}
          alt=""
          width={96}
          height={96}
          style={{ borderRadius: "50%", objectFit: "cover", marginRight: 24 }}
        />
        {siteMetadata.author}
      </div>
      <div
        style={{
          fontSize: title.length > 60 ? 58 : 76,
          lineHeight: 1.1,
          letterSpacing: "-2px",
        }}
      >
        {title}
      </div>
      <div style={{ alignSelf: "flex-end", fontSize: 25, color: "#a1a1aa" }}>
        {new URL(siteMetadata.siteUrl).hostname}
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
      headers: { "X-Robots-Tag": "noindex" },
      fonts: [
        { name: "Space Grotesk", data: font, weight: 400, style: "normal" },
      ],
    },
  );
}
