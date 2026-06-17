import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  Cell,
} from "recharts";

interface TechStackChartProps {
  languages: string[];
}

const CHART_COLORS = [
  "oklch(0.45 0.18 255)",
  "oklch(0.55 0.18 145)",
  "oklch(0.72 0.18 75)",
  "oklch(0.62 0.15 200)",
  "oklch(0.55 0.12 30)",
];

export default function TechStackChart({ languages }: TechStackChartProps) {
  const total = languages.length || 1;
  const langCounts: Record<string, number> = {};
  languages.forEach((lang) => {
    langCounts[lang] = (langCounts[lang] || 0) + 1;
  });

  const data = Object.entries(langCounts).map(([name, count]) => ({
    name,
    percentage: Math.round((count / total) * 100),
  }));

  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center h-40 text-muted-foreground text-sm">
        No language data available
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={Math.max(120, data.length * 44)}>
      <BarChart
        data={data}
        layout="vertical"
        margin={{ top: 4, right: 40, bottom: 4, left: 8 }}
      >
        <XAxis
          type="number"
          domain={[0, 100]}
          tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
          tickFormatter={(v) => `${v}%`}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          type="category"
          dataKey="name"
          tick={{ fill: "var(--foreground)", fontSize: 12, fontFamily: "Inter, sans-serif" }}
          axisLine={false}
          tickLine={false}
          width={80}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: "var(--card)",
            border: "1px solid var(--border)",
            borderRadius: "8px",
            fontSize: "12px",
            color: "var(--foreground)",
          }}
          formatter={(value: number) => [`${value}%`, "Usage"]}
        />
        <Bar dataKey="percentage" radius={[0, 4, 4, 0]}>
          {data.map((_, index) => (
            <Cell key={index} fill={CHART_COLORS[index % CHART_COLORS.length]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
