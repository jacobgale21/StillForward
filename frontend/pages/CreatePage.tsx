import { type FormEvent, useState } from "react";
import { NavLink, useNavigate } from "react-router";
import axios from "axios";
import { register } from "../src/api.ts";

export default function CreatePage() {
  const navigate = useNavigate();
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      await register({ email, password, display_name: displayName });
      navigate("/", { replace: true });
    } catch (err) {
      if (axios.isAxiosError(err) && err.response?.status === 401) {
        setError("Invalid email or password.");
      } else {
        setError("Could not sign in. Try again.");
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="grid min-h-screen place-items-center bg-[#f7faf6] px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-[420px] rounded-[18px] border border-[var(--line)] bg-white p-6 shadow-[var(--shadow)]"
      >
        <div className="mb-6 flex items-center gap-2.5 text-[21px] font-[750] tracking-[-0.05em] text-[var(--deep)]">
          <span className="brand-mark" aria-hidden="true" />
          StillForward
        </div>
        <h1 className="text-2xl font-[700] text-[var(--ink)]">
          Create an account
        </h1>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Create an account to open your health timeline.
        </p>
        <label className="mt-5 block text-xs font-[650] text-[var(--muted)]">
          Display Name
          <input
            className="mt-1.5 h-11 w-full rounded-[10px] border border-[var(--line)] px-3 text-sm text-[var(--ink)]"
            type="text"
            autoComplete="display-name"
            value={displayName}
            onChange={(event) => setDisplayName(event.target.value)}
            required
          />
        </label>
        <label className="mt-5 block text-xs font-[650] text-[var(--muted)]">
          Email
          <input
            className="mt-1.5 h-11 w-full rounded-[10px] border border-[var(--line)] px-3 text-sm text-[var(--ink)]"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </label>

        <label className="mt-4 block text-xs font-[650] text-[var(--muted)]">
          Password
          <input
            className="mt-1.5 h-11 w-full rounded-[10px] border border-[var(--line)] px-3 text-sm text-[var(--ink)]"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </label>

        {error ? (
          <p className="mt-4 text-sm text-[#9b3d3d]" role="alert">
            {error}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={submitting}
          className="mt-5 h-11 w-full rounded-[10px] bg-[var(--deep)] text-sm font-[650] text-white disabled:opacity-60"
        >
          {submitting ? "Registering..." : "Register"}
        </button>
        <NavLink
          to="/login"
          className="mt-5 inline-block text-sm text-[var(--muted)] underline"
        >
          Already have an account? Sign in
        </NavLink>
      </form>
    </div>
  );
}
