import { formatNumber } from "@/lib/formatters";
import type { ReactNode } from "react";


type StatCardProps = {
  variant: "balance" | "loans" | "forecast" | "income";
  title: string;
  amount: number | null;
  icon: string;
  description: ReactNode;
  date?: string;
};

export function StatCard({ variant, title, amount, icon, description, date }: StatCardProps) {
  return (
    <article className={`dashboard-stat dashboard-stat--${variant}`}>
      <div className="dashboard-stat-heading">
        <h2>{title}{date && <span className="dashboard-stat-date">{date}</span>}</h2>
        <span className="dashboard-stat-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d={icon} /></svg>
        </span>
      </div>
      <div className="dashboard-stat-amount">
        <strong className={amount !== null && amount < 0 ? "is-negative" : undefined}>
          {amount === null ? "—" : formatNumber(amount)}
        </strong>
        <span className="dashboard-currency">تومان</span>
      </div>
      <p className="dashboard-stat-description">{description}</p>
    </article>
  );
}
