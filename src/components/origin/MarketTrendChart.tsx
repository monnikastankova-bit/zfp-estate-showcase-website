import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const marketData = [
  { period: "2010 Q1", index: 100 },
  { period: "2012 Q1", index: 105 },
  { period: "2014 Q1", index: 120 },
  { period: "2016 Q1", index: 140 },
  { period: "2018 Q1", index: 165 },
  { period: "2020 Q1", index: 190 },
  { period: "2022 Q1", index: 210 },
  { period: "2023 Q1", index: 225 },
  { period: "2024 Q1", index: 241 },
  { period: "2025 Q1", index: 247 },
  { period: "2025 Q2", index: 255 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div 
        className="bg-white px-3 py-2 shadow-sm border border-border/30"
        style={{ fontSize: "13px" }}
      >
        <p className="font-medium text-foreground">{label}</p>
        <p className="text-muted-foreground">
          Index: <span className="font-medium text-foreground">{payload[0].value}</span>
        </p>
      </div>
    );
  }
  return null;
};

export const MarketTrendChart = () => {
  return (
    <div className="w-full mt-6 mb-4">
      {/* Caption above */}
      <p 
        className="text-xs text-muted-foreground mb-4 font-body"
        style={{ color: "#9A958F" }}
      >
        Dlouhodobý vývoj cen rezidenčních nemovitostí v České republice (index 2010 = 100).
      </p>
      
      {/* Chart container */}
      <div className="w-full" style={{ height: "220px" }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={marketData}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
          >
            <XAxis 
              dataKey="period" 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: "#B5B0A8" }}
              tickMargin={10}
              interval="preserveStartEnd"
            />
            <YAxis 
              domain={[80, 280]}
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: "#B5B0A8" }}
              tickMargin={6}
              ticks={[100, 150, 200, 250]}
            />
            <Tooltip 
              content={<CustomTooltip />}
              cursor={{ stroke: "rgba(181, 138, 107, 0.2)", strokeWidth: 1 }}
            />
            <Line
              type="monotone"
              dataKey="index"
              stroke="#B58A6B"
              strokeWidth={2}
              dot={{ r: 3, fill: "#B58A6B", strokeWidth: 0 }}
              activeDot={{ r: 5, fill: "#B58A6B", strokeWidth: 2, stroke: "#fff" }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      
      {/* Source caption below right */}
      <p 
        className="text-[11px] text-right mt-3 font-body"
        style={{ color: "#B5B0A8" }}
      >
        Residential market trend, CZ & EU (2010 = 100). Source: BIS / FRED.
      </p>
    </div>
  );
};
