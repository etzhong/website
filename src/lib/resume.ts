const fileId = "1IDlW9HQJodjcN8zQeNhqaoxbFJV3H5AF";

export async function fetchResumePdf() {
  const response = await fetch(
    `https://drive.usercontent.google.com/download?id=${fileId}&export=download`,
    { cache: "no-store", signal: AbortSignal.timeout(10000) },
  );
  if (!response.ok)
    throw new Error(`Résumé source returned ${response.status}`);

  // Drive can return an HTML permissions page with a successful status.
  const bytes = await response.arrayBuffer();
  if (new TextDecoder().decode(bytes.slice(0, 5)) !== "%PDF-") {
    throw new Error("Résumé source did not return a PDF");
  }
  return bytes;
}
