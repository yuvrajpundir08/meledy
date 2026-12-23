import { saveVote } from "@/lib/db";
import { parseVote } from "@/lib/vote";

// shortcut: no rate limit, so a script could send fake votes. Add a Vercel Firewall rule if votes look odd.
export async function POST(request: Request) {
  const vote = parseVote(await request.json().catch(() => null));
  if (!vote) return Response.json({ error: "Invalid vote" }, { status: 400 });
  try {
    await saveVote(vote);
  } catch (e) {
    console.error("Saving feedback failed", e);
    return Response.json({ error: "Could not save" }, { status: 503 });
  }
  return new Response(null, { status: 204 });
}
