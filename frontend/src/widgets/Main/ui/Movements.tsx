import { TrendingUp } from "lucide-react";
import { m } from "motion/react";
import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { TChartData } from "../model/types";

type Props = {
  chartData: TChartData[];
};

export const Movements = ({ chartData }: Props) => {
  return (
    <m.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="bg-white dark:bg-gray-900 rounded-xl sm:rounded-2xl shadow-lg p-4 sm:p-8 border border-gray-200 dark:border-gray-800"
    >
      <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
        <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600 dark:text-gray-400" />
        <h2 className="text-lg sm:text-2xl font-bold text-gray-900 dark:text-white">Динамика кадровых перемещений</h2>
      </div>

      <div className="h-64 sm:h-96">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid, #e5e7eb)" />
            <XAxis dataKey="date" stroke="var(--chart-axis, #6b7280)" style={{ fontSize: "10px" }} />
            <YAxis stroke="var(--chart-axis, #6b7280)" style={{ fontSize: "10px" }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "var(--chart-tooltip-bg, #fff)",
                border: "1px solid var(--chart-border, #e5e7eb)",
                borderRadius: "8px",
                fontSize: "12px",
                color: "var(--chart-text, #111827)",
              }}
            />
            <Legend wrapperStyle={{ fontSize: "12px", color: "var(--chart-legend, #6b7280)" }} />
            <Line type="monotone" dataKey="Hire" stroke="#10b981" strokeWidth={2} name="Приёмы" dot={{ r: 3 }} />
            <Line type="monotone" dataKey="Transfer" stroke="#3b82f6" strokeWidth={2} name="Переводы" dot={{ r: 3 }} />
            <Line type="monotone" dataKey="Fire" stroke="#ef4444" strokeWidth={2} name="Ликвидации" dot={{ r: 3 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </m.div>
  );
};
