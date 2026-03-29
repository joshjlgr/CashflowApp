import { cn } from "@/lib/utils";

export default function StatCard({ title, value, icon: Icon, trend, trendLabel, variant = "default" }) {
  const variants = {
    default: "bg-card",
    income: "bg-primary/5 border-primary/20",
    expense: "bg-destructive/5 border-destructive/20",
    balance: "bg-chart-2/5 border-chart-2/20",
  };

  const iconVariants = {
    default: "bg-muted text-muted-foreground",
    income: "bg-primary/10 text-primary",
    expense: "bg-destructive/10 text-destructive",
    balance: "bg-chart-2/10 text-chart-2",
  };

  return (
    <div className={cn("rounded-xl border p-5 transition-all", variants[variant])}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-muted-foreground font-medium">{title}</p>
          <p className="text-2xl font-bold mt-1 tracking-tight">{value}</p>
          {trendLabel && (
            <p className={cn(
              "text-xs font-medium mt-2",
              trend >= 0 ? "text-primary" : "text-destructive"
            )}>
              {trend >= 0 ? "↑" : "↓"} {trendLabel}
            </p>
          )}
        </div>
        <div className={cn("p-2.5 rounded-xl", iconVariants[variant])}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
    </div>
  );
}