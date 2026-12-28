import { useState } from "react";
import PageIntro from "../src/components/PageIntro.tsx";
import { useAppOutlet } from "../src/layout/outlet.ts";

export default function JournalPage() {
  const { openLog } = useAppOutlet();
  const [filter, setFilter] = useState("all");

  return (
    <>
      <PageIntro
        title="Symptom journal"
        subtitle="Record symptoms, daily functioning, and how you feel."
        action={
          <button
            type="button"
            className="rounded-[10px] bg-[var(--deep)] px-4 py-2.5 text-[13px] font-[650] text-white"
            onClick={openLog}
          >
            ＋ New check-in
          </button>
        }
      />
      <div className="mb-4 rounded-[11px] border border-[#dce7dd] bg-[#f0f5ef] px-3 py-2.5 text-xs text-[var(--muted)]">
        Check-ins are not stored yet. This page keeps the journal layout ready for later data.
      </div>
      <article className="rounded-[18px] border border-[var(--line)] bg-white p-5 shadow-[var(--shadow)]">
        <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-[680]">Check-in history</h2>
            <p className="mt-1 text-xs text-[var(--muted)]">
              Track both symptom burden and ability to participate in daily life.
            </p>
          </div>
          <select
            className="h-8 rounded-lg border border-[var(--line)] bg-white px-2 text-xs"
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
            aria-label="Filter by symptom"
          >
            <option value="all">All symptoms</option>
            <option value="Headache">Headache</option>
            <option value="Migraine">Migraine</option>
            <option value="NDPH">NDPH</option>
          </select>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse text-left">
            <thead>
              <tr className="bg-[#f2f6f2] text-[11px] font-[650] text-[var(--muted)]">
                <th className="px-3 py-2.5">Date / time</th>
                <th className="px-3 py-2.5">Symptom</th>
                <th className="px-3 py-2.5">Severity</th>
                <th className="px-3 py-2.5">Function</th>
                <th className="px-3 py-2.5">Notes</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan={5} className="px-3 py-7 text-center text-[var(--muted)]">
                  No check-ins for this symptom.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </article>
    </>
  );
}
