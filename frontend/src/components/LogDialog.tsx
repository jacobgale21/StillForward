import { type FormEvent, useState } from "react";
import axios from "axios";
import { createSymptom, todayLocal } from "../api.ts";

interface LogDialogProps {
  open: boolean;
  onClose: () => void;
}

export default function LogDialog({ open, onClose }: LogDialogProps) {
  const [pain, setPain] = useState(0);
  const [dailyFunction, setDailyFunction] = useState(0);
  const [loggedOn, setLoggedOn] = useState(todayLocal());
  const [symptom, setSymptom] = useState("Headache");
  const [note, setNote] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  if (!open) {
    return null;
  }
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSaving(true);
    try {
      await createSymptom({
        symptom_date: loggedOn,
        symptom,
        severity: pain,
        daily_function: dailyFunction,
        note: note.trim() ? note.trim() : null,
      });
      onClose();
    } catch (err) {
      if (axios.isAxiosError(err) && err.response?.status === 401) {
        setError("Sign in to save a check-in.");
      } else {
        setError("Could not save this check-in.");
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <dialog
      open
      className="w-[calc(100%-30px)] max-w-[510px] rounded-[20px] border border-[var(--line)] bg-[#fcfdfb] p-6 text-[var(--ink)] shadow-[0_15px_60px_#25443630]"
    >
      <form onSubmit={handleSubmit}>
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <h2 className="text-2xl font-[650]">How are you feeling?</h2>
            <p className="mt-1 text-xs text-[var(--muted)]">
              A quick check-in on your journey.
            </p>
          </div>
          <button
            type="button"
            className="h-8 w-8 rounded-[9px] border-0 bg-[#e8eee8] text-xl leading-none"
            onClick={onClose}
            aria-label="Close check-in"
          >
            ×
          </button>
        </div>

        <div className="mb-4 grid gap-3.5 min-[511px]:grid-cols-2">
          <label className="block text-[13px] font-[650]">
            Date
            <input
              type="date"
              defaultValue={todayLocal()}
              value={loggedOn}
              onChange={(event) => setLoggedOn(event.target.value)}
              className="mt-2 w-full rounded-lg border border-[#d8e2d9] bg-white p-2.5"
            />
          </label>
          <label className="block text-[13px] font-[650]">
            Symptom
            <select
              value={symptom}
              onChange={(event) => setSymptom(event.target.value)}
              className="mt-2 w-full rounded-lg border border-[#d8e2d9] bg-white p-2.5"
            >
              <option>Headache</option>
              <option>Migraine</option>
              <option>NDPH</option>
              <option>Other neurological symptom</option>
            </select>
          </label>
        </div>

        <ScaleField
          label="Symptom severity"
          value={pain}
          onChange={setPain}
          left="None"
          right="Most severe"
        />
        <ScaleField
          label="Daily functioning"
          value={dailyFunction}
          onChange={setDailyFunction}
          left="Very limited"
          right="Fully able"
        />

        <label className="mb-4 block text-[13px] font-[650]">
          Optional note
          <textarea
            placeholder="What stood out about your day?"
            className="mt-2 min-h-[70px] w-full resize-y rounded-lg border border-[#d8e2d9] bg-white p-2.5"
            value={note}
            onChange={(event) => setNote(event.target.value)}
          />
        </label>

        <p className="mb-3 text-xs text-[var(--muted)]">
          Check-in storage is not connected yet. This form is a placeholder.
        </p>
        <div className="flex justify-end gap-2">
          <button
            type="button"
            className="rounded-[10px] border border-[var(--line)] bg-white px-4 py-2.5 text-[13px] font-[650] text-[var(--deep)]"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="rounded-[10px] bg-[var(--deep)] px-4 py-2.5 text-[13px] font-[650] text-white"
          >
            {saving ? "Saving…" : "Save check-in"}
          </button>
        </div>
      </form>
    </dialog>
  );
}

function ScaleField({
  label,
  value,
  onChange,
  left,
  right,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  left: string;
  right: string;
}) {
  return (
    <div className="mb-4">
      <p className="mb-2 text-[13px] font-[650]">
        {label}: {value}/10
      </p>
      <div className="grid grid-cols-11 gap-1">
        {Array.from({ length: 11 }, (_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`${index} out of 10`}
            aria-pressed={index === value}
            className={`rounded-md py-2 text-xs font-[650] ${
              index === value
                ? "bg-[var(--deep)] text-white"
                : "bg-[#eff2ef] text-[var(--muted)]"
            }`}
            onClick={() => onChange(index)}
          >
            {index}
          </button>
        ))}
      </div>
      <div className="mt-1 flex justify-between text-[10px] text-[var(--muted)]">
        <span>{left}</span>
        <span>{right}</span>
      </div>
    </div>
  );
}
