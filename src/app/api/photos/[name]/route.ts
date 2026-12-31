import { readFile } from "fs/promises";
import path from "path";

const TYPES: Record<string, string> = { png: "image/png", webp: "image/webp", gif: "image/gif", heic: "image/heic", avif: "image/avif", pdf: "application/pdf" };

export async function GET(_: Request, { params }: { params: Promise<{ name: string }> }) {
  const name = path.basename((await params).name);
  try {
    const buf = await readFile(path.join(process.cwd(), "data", "uploads", name));
    const type = TYPES[name.split(".").pop() ?? ""] ?? "image/jpeg";
    return new Response(buf, { headers: { "Content-Type": type, "Cache-Control": "public, max-age=31536000, immutable" } });
  } catch {
    return new Response("Introuvable", { status: 404 });
  }
}
