import { fetchResumePdf } from "@/lib/resume";

export async function GET() {
  try {
    return new Response(await fetchResumePdf(), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'inline; filename="Eric-Zhong-Resume.pdf"',
        "Cache-Control": "no-store",
      },
    });
  } catch {
    return new Response(
      "The résumé is temporarily unavailable. Please try again.",
      {
        status: 502,
        headers: { "Cache-Control": "no-store" },
      },
    );
  }
}
