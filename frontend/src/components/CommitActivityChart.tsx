import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  CartesianGrid,
} from "recharts";

interface WeekData {
  week: string;
  commits: number;
}

interface CommitActivityChartProps {
  totalCommits: number;
}

function generateActivityData(totalCommits: number): WeekData[] {
  const weeks = 12;
  const data: WeekData[] = [];
  let remaining = totalCommits;

  for (let i = 0; i < weeks; i++) {
    const isLast = i === weeks - 1;
    const commits = isLast
      ? remaining
      : Math.floor(Math.random() * (remaining / (weeks - i)) * 2);
    remaining -= commits;
    data.push({
      week: `W${i + 1}`,
      commits: Math.max(0, commits),
    });
  }

  return data;
}

export default function CommitActivityChart({ totalCommits }: CommitActivityChartProps) {
  const data = generateActivityData(totalCommits);

  return (
    <ResponsiveContainer width="100%" height={180}>
      <BarChart data={data} margin={{ top: 4, right: 8, bottom: 4, left: -16 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
        <XAxis
          dataKey="week"
          tick={{ fill: "var(--muted-foreground)", fontSize: 10 }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          tick={{ fill: "var(--muted-foreground)", fontSize: 10 }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: "var(--card)",
            border: "1px solid var(--border)",
            borderRadius: "8px",
            fontSize: "12px",
            color: "var(--foreground)",
          }}
          formatter={(value: number) => [value, "Commits"]}
        />
        <Bar
          dataKey="commits"
          fill="var(--primary)"
          fillOpacity={0.8}
          radius={[3, 3, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}
