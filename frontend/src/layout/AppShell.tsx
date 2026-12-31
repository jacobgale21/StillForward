import { NavLink, Outlet, useLocation, useNavigate } from "react-router";
import { logout } from "../api.ts";
import { useMemo, useState } from "react";
import LogDialog from "../components/LogDialog.tsx";

const NAV_ITEMS = [
  { to: "/", label: "Overview", icon: "▤", end: true },
  { to: "/timeline", label: "Health timeline", icon: "≋" },
  { to: "/sleep", label: "Sleep & recovery", icon: "☾" },
  { to: "/journal", label: "Symptom journal", icon: "✎" },
  { to: "/patterns", label: "Patterns", icon: "∿" },
  { to: "/reports", label: "Reports", icon: "▧" },
] as const;

const BREADCRUMBS: Record<string, string> = {
  "/": "Overview",
  "/timeline": "Health timeline",
  "/sleep": "Sleep & recovery",
  "/journal": "Symptom journal",
  "/patterns": "Pattern explorer",
  "/reports": "Reports",
};

export default function AppShell() {
  const location = useLocation();
  const [logOpen, setLogOpen] = useState(false);
  const todayLabel = useMemo(
    () =>
      new Date().toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      }),
    [],
  );
  const navigate = useNavigate();
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await logout();
    } finally {
      navigate("/login", { replace: true });
    }
  }

  return (
    <div className="grid min-h-screen grid-cols-1 min-[901px]:grid-cols-[222px_minmax(0,1fr)]">
      <aside className="flex flex-col gap-2.5 border-b border-[var(--line)] bg-[#fcfdfb] px-4 py-3 min-[901px]:sticky min-[901px]:top-0 min-[901px]:h-dvh min-[901px]:border-r min-[901px]:border-b-0 min-[901px]:px-4 min-[901px]:pt-7 min-[901px]:pb-5">
        <div className="flex items-center gap-2.5 px-0 pb-0 text-[19px] font-[750] tracking-[-0.05em] text-[var(--deep)] min-[901px]:px-2 min-[901px]:pb-8 min-[901px]:text-[21px]">
          <span className="brand-mark" aria-hidden="true" />
          StillForward
        </div>

        <nav
          className="flex gap-1 overflow-auto min-[901px]:grid min-[901px]:gap-1.5"
          aria-label="Main navigation"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={"end" in item ? item.end : false}
              className={({ isActive }) =>
                `flex shrink-0 items-center gap-1.5 rounded-[10px] px-2.5 py-2 text-left text-xs font-[550] whitespace-nowrap min-[901px]:w-full min-[901px]:gap-3 min-[901px]:px-3 min-[901px]:py-3 min-[901px]:text-sm ${
                  isActive
                    ? "bg-[var(--sage)] font-bold text-[var(--deep)]"
                    : "text-[var(--muted)] hover:bg-[#f0f4ef]"
                }`
              }
            >
              <span
                className="w-4 text-center text-[15px] leading-none min-[901px]:w-5 min-[901px]:text-[19px]"
                aria-hidden="true"
              >
                {item.icon}
              </span>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <button
          type="button"
          onClick={handleLogout}
          disabled={loggingOut}
          className="rounded-[10px] border border-[var(--line)] px-2.5 py-1.5 text-xs font-[650] text-[var(--deep)] hover:bg-[#9b3d3d] hover:text-white hover:border-[#9b3d3d] disabled:opacity-60"
        >
          {loggingOut ? "Signing out…" : "Log out"}
        </button>
        <div className="mt-auto hidden px-3 pt-3.5 min-[901px]:block">
          <div className="flex items-center gap-2.5 text-xs text-[var(--muted)]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#77a28b]" />
            <div>
              <strong className="block text-xs text-[var(--ink)]">
                Garmin Connect
              </strong>
              Live steps, other metrics pending
            </div>
          </div>
          <p className="mt-3.5 text-[11px] leading-relaxed text-[var(--muted)]">
            StillForward is a personal tracking tool, not a diagnostic or
            treatment tool.
          </p>
        </div>
      </aside>

      <div className="min-w-0">
        <header className="flex h-12 items-center justify-between border-b border-[var(--line)] bg-[#fcfdfb] px-4 min-[901px]:h-[71px] min-[901px]:px-8">
          <div className="text-xs font-semibold text-[var(--muted)] min-[901px]:text-[13px]">
            {BREADCRUMBS[location.pathname] ?? "Overview"}
          </div>
          <div className="flex items-center gap-2.5 min-[901px]:gap-4">
            <span className="flex items-center gap-1.5 rounded-full border border-[#d9e6d8] bg-[#edf3ed] px-2.5 py-1 text-[11px] font-[650] text-[#426950]">
              <i className="block h-1.5 w-1.5 rounded-full bg-[#73a085]" />
              Live steps
            </span>
            <span className="hidden text-xs text-[var(--muted)] min-[901px]:inline">
              {todayLabel}
            </span>
            <div
              className="hidden h-9 w-9 place-items-center rounded-full bg-[#dce9dd] text-xs font-bold text-[var(--deep)] min-[511px]:grid"
              aria-label="Personal account"
            >
              SF
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-[1510px] px-4 py-4 min-[901px]:px-8 min-[901px]:pt-6 min-[901px]:pb-9">
          <Outlet context={{ openLog: () => setLogOpen(true) }} />
          <p className="mt-6 text-[11px] leading-relaxed text-[var(--muted)]">
            StillForward · A personal health tracking app. Symptom, sleep, and
            pattern values stay as placeholders until those data sources are
            connected. This tool does not diagnose, predict, or treat medical
            conditions.
          </p>
        </main>
      </div>

      <LogDialog open={logOpen} onClose={() => setLogOpen(false)} />
    </div>
  );
}
