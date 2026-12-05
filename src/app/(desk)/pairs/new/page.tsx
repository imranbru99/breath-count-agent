import { Flash } from "@/components/flash";
import { PairForm } from "@/components/forms";
import { pageMeta } from "@/lib/seo";
import { requireUser } from "@/server/session";

export const metadata = pageMeta("New pair", "Save an inhale and an exhale from 2 to 8.");

export default async function NewPairPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  await requireUser();
  const query = await searchParams;
  return (
    <>
      <p className="eyebrow">New pair</p>
      <h1>Save two seconds.</h1>
      <Flash error={query.error} />
      <section className="card">
        <PairForm scope="desk" />
      </section>
    </>
  );
}
