import { formatNumber, formatPersianDate } from "@/lib/formatters";
import { TimelineEvent } from "./timeline-event";
import type { TimelineGroup } from "./timeline-types";
export function TimelineDay({ group, past }: { group: TimelineGroup; past: boolean }) {
  return <article className={`timeline-day${past ? " is-past" : ""}`} data-timeline-date={group.date.join("-")}>
    <h3 className="timeline-day-heading">{formatPersianDate(group.date)}</h3>
    <div className="timeline-day-events">{group.items.map(event => <TimelineEvent key={`${event.source || event.type}-${event.id}-${event.installment || 0}`} event={event} />)}</div>
    <p className="timeline-day-cost">خرج‌های انجام‌شده پس از مبنا تا این تاریخ: {formatNumber(group.spending)} تومان</p>
    <div className="timeline-day-total"><span>مانده پس از رویدادهای این روز</span><strong className={group.balance < 0 ? "is-negative" : undefined}>{formatNumber(group.balance)} تومان</strong></div>
  </article>;
}
