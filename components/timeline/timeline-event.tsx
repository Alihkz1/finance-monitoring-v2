import P from "@/lib/finance/planner";
import { useFinance } from "@/components/storage/finance-provider";
import { tehranToday, formatPersianDate } from "@/lib/formatters";
import { formatNumber } from "@/lib/formatters";
import type { TimelineEvent as Event } from "./timeline-types";
export function TimelineEvent({ event }: { event: Event }) {
  const { data } = useFinance();
  const status = event.completed ? data && P.ordinal(event.date) <= P.ordinal(data.base) ? "در موجودی مبنا لحاظ شده؛ دوباره محاسبه نمی‌شود" : "تأییدشده · تاریخ واقعی تراکنش"
    : data && P.ordinal(event.scheduledDate) < P.ordinal(data.base) ? `سررسید اصلی: ${formatPersianDate(event.scheduledDate)} · تأیید نشده`
    : P.ordinal(event.date) < P.ordinal(tehranToday()) ? "موعد گذشته · تأیید نشده" : "برنامه‌ریزی‌شده";
  const label = event.source === "spending" ? "خرج انجام‌شده" : { income: "درآمد", expense: "هزینه", bank: "قسط بانکی" }[event.type];
  return <div className={`timeline-event timeline-event--${event.type}`}>
    <div className="timeline-event-description">
      <span className="timeline-badge">{label}</span><span>{event.title}</span>
      {event.type === "bank" && <small>قسط {formatNumber(event.installment!)} از {formatNumber(event.months!)}</small>}
      <small className={event.completed ? "timeline-confirmed" : undefined}>{status}</small>
    </div>
    <span className="timeline-amount"><bdi>{event.type === "income" ? "+ " : "− "}{formatNumber(event.amount)}</bdi><small>تومان</small></span>
  </div>;
}
