"use client";
import { useEffect, useRef, useState } from "react";
import P from "@/lib/finance/planner";
import { currentMonthIndex } from "@/lib/finance/timeline-position";
import type { PersianDate } from "@/lib/storage/finance-data";
import { TimelineDay } from "./timeline-day";
import type { TimelineGroup } from "./timeline-types";
export function TimelineList({ groups, today }: { groups: TimelineGroup[]; today: PersianDate }) {
  const list = useRef<HTMLDivElement>(null);
  const scrolled = useRef(false);
  const tail = useRef<HTMLDivElement>(null);
  const [initialIndex] = useState(() => currentMonthIndex(groups, today));
  const [visible, setVisible] = useState(() => Math.max(30, initialIndex + 30));
  useEffect(() => {
    if (scrolled.current || initialIndex < 0 || window.location.hash) return;
    let cancelled = false;
    let frame = 0;
    async function scroll() {
      try { await document.fonts.ready; } catch { /* Use fallback font metrics. */ }
      frame = requestAnimationFrame(() => {
        if (cancelled || scrolled.current) return;
        const target = list.current?.children[initialIndex];
        if (!target) return;
        function align() {
          if (cancelled) return;
          const header = document.querySelector(".desktop-header");
          const offset = header?.getBoundingClientRect().bottom || 0;
          const desired = Math.max(0, window.scrollY + target!.getBoundingClientRect().top - offset);
          if (tail.current) {
            const naturalHeight = document.documentElement.scrollHeight - tail.current.getBoundingClientRect().height;
            tail.current.style.height = `${Math.max(0, desired - Math.max(0, naturalHeight - window.innerHeight))}px`;
          }
          window.scrollTo({ top: desired, behavior: "instant" });
        }
        align();
        // Recheck after Next.js has committed route/layout scrolling.
        frame = requestAnimationFrame(() => { align(); scrolled.current = true; });
      });
    }
    void scroll();
    return () => { cancelled = true; cancelAnimationFrame(frame); };
  }, [initialIndex]);
  return <>
    <div ref={list} className="timeline-days">{groups.slice(0, visible).map(group => <TimelineDay key={group.date.join("-")} group={group} past={P.ordinal(group.date) < P.ordinal(today)} />)}</div>
    {visible < groups.length && <button className="timeline-show-more" type="button" onClick={() => setVisible(n => n + 30)}>نمایش بیشتر</button>}
    <div ref={tail} aria-hidden="true" />
  </>;
}
