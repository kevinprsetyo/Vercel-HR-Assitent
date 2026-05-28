import { Card, CardContent } from "@/components/ui/card";

export function ScoreCard({
  title,
  value,
}: {
  title: string;
  value: number;
}) {
  const getColor = (v: number) => {
    if (v >= 80) return { text: "text-success", bg: "bg-green-50", bar: "from-success to-emerald-400" };
    if (v >= 60) return { text: "text-secondary", bg: "bg-sky-50", bar: "from-secondary to-blue-400" };
    return { text: "text-warning", bg: "bg-amber-50", bar: "from-warning to-amber-400" };
  };

  const color = getColor(value);

  return (
    <Card>
      <CardContent className="p-5">
        <p className="text-xs font-semibold text-foreground-muted uppercase tracking-wider mb-3 leading-tight">
          {title}
        </p>
        <div className="flex items-end gap-1 mb-3">
          <p className={`text-3xl font-extrabold ${color.text} leading-none`}>{value}</p>
          <p className="text-sm text-foreground-muted mb-0.5">/100</p>
        </div>
        <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
          <div
            className={`h-full rounded-full bg-gradient-to-r ${color.bar} transition-all duration-700`}
            style={{ width: `${value}%` }}
          />
        </div>
      </CardContent>
    </Card>
  );
}
