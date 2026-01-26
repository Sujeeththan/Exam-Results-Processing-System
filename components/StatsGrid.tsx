import { ResultsSummary } from "@/lib/processor";
import { TrendingUp, TrendingDown, Users, Award, Percent } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatsGridProps {
  summary: ResultsSummary;
}

export function StatsGrid({ summary }: StatsGridProps) {
  const stats = [
    {
      label: "Total Students",
      value: summary.total,
      icon: Users,
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
    },
    {
      label: "Overall Pass Rate",
      value: `${summary.passPercentage.toFixed(1)}%`,
      icon: TrendingUp,
      color: "text-emerald-500",
      bgColor: "bg-emerald-500/10",
    },
    {
      label: "Highest Score",
      value: summary.highest,
      icon: Award,
      color: "text-amber-500",
      bgColor: "bg-amber-500/10",
    },
    {
      label: "Average Score",
      value: summary.average.toFixed(1),
      icon: Percent,
      color: "text-violet-500",
      bgColor: "bg-violet-500/10",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="relative overflow-hidden p-6 rounded-2xl border border-border bg-card shadow-sm hover:shadow-md transition-shadow duration-300"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">
                {stat.label}
              </p>
              <h3 className="text-2xl font-bold tracking-tight text-foreground">
                {stat.value}
              </h3>
            </div>
            <div className={cn("p-3 rounded-xl", stat.bgColor, stat.color)}>
              <stat.icon className="w-5 h-5" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
