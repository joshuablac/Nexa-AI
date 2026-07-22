import { db } from "@/db";
import { waitlistEntries } from "@/db/schema";
import { sql } from "drizzle-orm";
import { NextRequest } from "next/server";

export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function GET() {
  try {
    const [{ count }] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(waitlistEntries);
    return Response.json({ count: count ?? 0 });
  } catch {
    return Response.json({ count: 1240 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = String(body?.name ?? "").trim().slice(0, 120);
    const email = String(body?.email ?? "").trim().toLowerCase().slice(0, 200);
    const role = body?.role ? String(body.role).slice(0, 120) : null;
    const teamSize = body?.teamSize ? String(body.teamSize).slice(0, 60) : null;
    const useCase = body?.useCase ? String(body.useCase).slice(0, 1000) : null;
    const wantsUpdates = Boolean(body?.wantsUpdates ?? true);

    if (!name || !EMAIL_RE.test(email)) {
      return Response.json(
        { error: "Please provide a valid name and email address." },
        { status: 400 }
      );
    }

    const [row] = await db
      .insert(waitlistEntries)
      .values({ name, email, role, teamSize, useCase, wantsUpdates })
      .onConflictDoUpdate({
        target: waitlistEntries.email,
        set: { name, role, teamSize, useCase, wantsUpdates },
      })
      .returning({ id: waitlistEntries.id });

    const [{ count }] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(waitlistEntries);

    return Response.json({ ok: true, id: row?.id, position: count ?? 1 });
  } catch {
    return Response.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
