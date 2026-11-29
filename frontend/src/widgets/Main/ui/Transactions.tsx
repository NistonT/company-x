import { TrendingUp } from "lucide-react";
import { m } from "motion/react";
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { TChartData } from "../model/types";

type Props = {
  chartData: TChartData[];
};

export const Transactions = ({ chartData }: Props) => {
  return (
    <m.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="bg-white dark:bg-gray-900 rounded-xl sm:rounded-2xl shadow-lg p-4 sm:p-8 border border-gray-200 dark:border-gray-800"
    >
      <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
        <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600 dark:text-gray-400" />
        <h2 className="text-lg sm:text-2xl font-bold text-gray-900 dark:text-white">Количество операций по дням</h2>
      </div>

      <div className="h-64 sm:h-96">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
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
            <Bar dataKey="Hire" fill="#10b981" name="Приёмы" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Transfer" fill="#3b82f6" name="Переводы" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Fire" fill="#ef4444" name="Ликвидации" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </m.div>
  );
};
