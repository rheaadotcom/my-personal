import type { ReactNode } from "react";

type TimelineEntryProps = {
  icon: ReactNode;
  children: ReactNode;
  isLast: boolean;
  labelledBy?: string;
};

export function TimelineCard({ children }: { children: ReactNode }) {
  return (
    <div className="timeline-card">
      <div className="timeline-list">{children}</div>
    </div>
  );
}

export function TimelineEntry({
  icon,
  children,
  isLast,
  labelledBy,
}: TimelineEntryProps) {
  return (
    <article className="timeline-entry" aria-labelledby={labelledBy}>
      <div className="timeline-rail" aria-hidden="true">
        <div className="timeline-icon-frame">{icon}</div>
        <span className="timeline-dot" />
        {!isLast && <span className="timeline-connector" />}
      </div>
      <div className="timeline-entry-content">{children}</div>
    </article>
  );
}
