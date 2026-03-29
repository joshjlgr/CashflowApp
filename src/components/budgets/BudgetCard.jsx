import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { Trash2 } from "lucide-react";

export default function BudgetCard({ budget, spent }) {
  const percentage = budget.monthly_limit > 0 ? Math.min((spent / budget.monthly_limit) * 100, 100) : 0;
  const remaining = budget.monthly_limit - spent;
  const isOver = remaining < 0;

  return (
    <div className="rounded-xl border bg-card p-5 group">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-sm">{budget.name}</h3>
        <span className={cn(
          "text-xs font-medium px-2 py-0.5 rounded-full",
          isOver ? "bg-destructive/10 text-destructive" : percentage > 80 ? "bg-chart-3/10 text-chart-3" : "bg-primary/10 text-primary"
        )}>
          {percentage.toFixed(0)}%
        </span>
      </div>

      <Progress
        value={percentage}
        className={cn("h-2", isOver && "[&>div]:bg-destructive")}
      />

      <div className="flex justify-between mt-3 text-xs text-muted-foreground">
        <span>${spent.toFixed(2)} spent</span>
        <span className={cn(isOver ? "text-destructive font-medium" : "")}>
          {isOver ? `-$${Math.abs(remaining).toFixed(2)} over` : `$${remaining.toFixed(2)} left`}
        </span>
      </div>
      <p className="text-xs text-muted-foreground mt-1">Budget: ${budget.monthly_limit.toFixed(2)}/mo</p>
    </div>
  );
}