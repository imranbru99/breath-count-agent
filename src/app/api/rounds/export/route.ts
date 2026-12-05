import { csvRow } from "@/lib/csv";
import { prisma } from "@/lib/db";
import { can, requireUser } from "@/server/session";

export async function GET() {
  const user = await requireUser();
  const all = can(user, "export.rounds");
  const filings = await prisma.roundFiling.findMany({
    where: all ? {} : { userId: user.id },
    include: { pair: true, user: true },
    orderBy: [{ day: "desc" }, { pair: { name: "asc" } }],
  });
  const lines = [
    csvRow(["date", "round_count", "inhale", "exhale", "pair", "email"]),
    ...filings.map((filing) =>
      csvRow([filing.day, filing.count, filing.pair.inhale, filing.pair.exhale, filing.pair.name, filing.user.email]),
    ),
  ];
  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="count-four-rounds.csv"',
    },
  });
}
