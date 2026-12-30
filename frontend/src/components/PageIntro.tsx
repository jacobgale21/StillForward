import type { ReactNode } from "react";

interface PageIntroProps {
  title: string;
  subtitle: string;
  action?: ReactNode;
}

export default function PageIntro({ title, subtitle, action }: PageIntroProps) {
  return (
    <div className="mb-5 flex flex-col items-start justify-between gap-3 min-[511px]:flex-row min-[511px]:items-end">
      <div>
        <h1 className="text-[clamp(25px,2.7vw,37px)] leading-[1.12] font-[650]">
          {title}
        </h1>
        <p className="mt-1.5 text-[13px] text-[var(--muted)]">{subtitle}</p>
      </div>
      {action}
    </div>
  );
}
