import sample from "../../data/shortlist-review.md?raw";

export function GET() {
  return new Response(sample, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
