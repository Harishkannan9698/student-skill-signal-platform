import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

interface RadarChartComponentProps {
  quality: number;
  activity: number;
  techStack: number;
  complexity: number;
}

export default function RadarChartComponent({
  quality,
  activity,
  techStack,
  complexity,
}: RadarChartComponentProps) {
  const data = [
    { subject: "Quality", value: quality, fullMark: 100 },
    { subject: "Activity", value: activity, fullMark: 100 },
    { subject: "Tech Stack", value: techStack, fullMark: 100 },
    { subject: "Complexity", value: complexity, fullMark: 100 },
  ];

  return (
    <ResponsiveContainer width="100%" height={260}>
      <RadarChart data={data} margin={{ top: 10, right: 20, bottom: 10, left: 20 }}>
        <PolarGrid stroke="var(--border)" strokeOpacity={0.8} />
        <PolarAngleAxis
          dataKey="subject"
          tick={{ fill: "var(--muted-foreground)", fontSize: 12, fontFamily: "Inter, sans-serif" }}
        />
        <Radar
          name="Skills"
          dataKey="value"
          stroke="var(--primary)"
          fill="var(--primary)"
          fillOpacity={0.15}
          strokeWidth={2}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: "var(--card)",
            border: "1px solid var(--border)",
            borderRadius: "8px",
            fontSize: "12px",
            color: "var(--foreground)",
            boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.08)",
          }}
          formatter={(value: number) => [`${value}`, "Score"]}
        />
      </RadarChart>
    </ResponsiveContainer>
  );
}
