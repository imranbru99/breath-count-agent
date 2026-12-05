import { SECONDS } from "@/lib/constants";
import { dayKey } from "@/lib/dates";
import { deletePair, deleteRound, markRound, savePair } from "@/server/pair-actions";

export function SecondSelect({ name, value }: { name: string; value?: number }) {
  return (
    <select name={name} defaultValue={String(value ?? 4)} required>
      {SECONDS.map((second) => (
        <option key={second} value={second}>
          {second}
        </option>
      ))}
    </select>
  );
}

export function PairForm({
  pair,
  users,
  scope,
}: {
  pair?: { id: string; name: string; inhale: number; exhale: number; note: string; active: boolean; userId: string };
  users?: { id: string; name: string; email: string }[];
  scope: "desk" | "admin";
}) {
  return (
    <form action={savePair} className="stack">
      {pair ? <input type="hidden" name="id" value={pair.id} /> : null}
      <input type="hidden" name="scope" value={scope} />
      <label className="field">
        Name
        <input name="name" required minLength={2} maxLength={80} defaultValue={pair?.name ?? ""} />
      </label>
      {users ? (
        <label className="field">
          Person
          <select name="userId" defaultValue={pair?.userId ?? users[0]?.id} required>
            {users.map((user) => (
              <option key={user.id} value={user.id}>
                {user.name} ({user.email})
              </option>
            ))}
          </select>
        </label>
      ) : null}
      <div className="grid-2">
        <label className="field">
          Inhale seconds
          <SecondSelect name="inhale" value={pair?.inhale} />
        </label>
        <label className="field">
          Exhale seconds
          <SecondSelect name="exhale" value={pair?.exhale} />
        </label>
      </div>
      <p className="small muted">Each value must be a whole number from 2 to 8. Anything outside that range is rejected.</p>
      <label className="field">
        Note
        <textarea name="note" maxLength={500} defaultValue={pair?.note ?? ""} />
      </label>
      <label className="check">
        <span>
          <input type="checkbox" name="active" value="yes" defaultChecked={pair?.active ?? true} /> Active pair
        </span>
      </label>
      <button className="btn" type="submit">
        Save pair
      </button>
    </form>
  );
}

export function RoundForm({
  pairs,
  back,
  pairId,
}: {
  pairs: { id: string; name: string; inhale: number; exhale: number }[];
  back: string;
  pairId?: string;
}) {
  return (
    <form action={markRound} className="stack">
      <input type="hidden" name="back" value={back} />
      <label className="field">
        Pair
        <select name="pairId" defaultValue={pairId ?? pairs[0]?.id} required>
          {pairs.map((pair) => (
            <option key={pair.id} value={pair.id}>
              {pair.name} · inhale {pair.inhale} · exhale {pair.exhale}
            </option>
          ))}
        </select>
      </label>
      <label className="field">
        Date
        <input type="date" name="markedOn" defaultValue={dayKey()} max={dayKey()} required />
      </label>
      <label className="field">
        Note
        <input name="note" maxLength={240} />
      </label>
      <button className="btn" type="submit">
        Mark round done
      </button>
    </form>
  );
}

export function DeletePairForm({ id, scope }: { id: string; scope: "desk" | "admin" }) {
  return (
    <form action={deletePair} className="stack">
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="scope" value={scope} />
      <label className="check">
        <span>
          <input type="checkbox" name="confirm" value="yes" required /> Confirm removal of this pair and its marks
        </span>
      </label>
      <button className="btn-bad" type="submit">
        Remove pair
      </button>
    </form>
  );
}

export function DeleteRoundForm({ id, scope }: { id: string; scope: "desk" | "admin" }) {
  return (
    <form action={deleteRound}>
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="scope" value={scope} />
      <button className="btn-ghost" type="submit">
        Remove
      </button>
    </form>
  );
}
