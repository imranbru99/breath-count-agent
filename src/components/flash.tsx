import { ERRORS, NOTICES, flashMessage } from "@/lib/flash";
import { digits } from "@/lib/format";

export function Flash({
  notice,
  error,
  processed,
  completed,
  failed,
}: {
  notice?: string;
  error?: string;
  processed?: string;
  completed?: string;
  failed?: string;
}) {
  const ok = notice === "jobs-ran"
    ? `Processed ${digits(processed)}. Completed ${digits(completed)}. Failed ${digits(failed)}.`
    : flashMessage(notice, NOTICES);
  const bad = flashMessage(error, ERRORS);
  return (
    <>
      {ok ? <p className="banner ok">{ok}</p> : null}
      {bad ? <p className="banner bad" role="alert">{bad}</p> : null}
    </>
  );
}
