import type { CSSProperties } from "react";
import type { Chart } from "@/lib/portfolio";

const BarChart = ({ charts }: { charts: Chart[] }) => (
  <div className="chart">
    {charts.map((chart) => {
      const max = Math.max(...chart.bars.map((bar) => bar.value));
      return (
        <div key={chart.title}>
          <p className="chart-title">{chart.title}</p>
          {chart.bars.map((bar) => (
            <div
              key={bar.label}
              className={bar.highlight ? "bar now" : "bar"}
              style={{ "--w": `${(bar.value / max) * 100}%` } as CSSProperties}
            >
              <span>{bar.label}</span>
              <b>{bar.text}</b>
            </div>
          ))}
        </div>
      );
    })}
  </div>
);

export default BarChart;
