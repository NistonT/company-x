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
      className="bg-white rounded-xl sm:rounded-2xl shadow-lg p-4 sm:p-8"
    >
      <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
        <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600" />
        <h2 className="text-lg sm:text-2xl font-bold text-gray-900">Динамика кадровых перемещений</h2>
      </div>

      <div className="h-64 sm:h-96">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="date" stroke="#6b7280" style={{ fontSize: "10px" }} />
            <YAxis stroke="#6b7280" style={{ fontSize: "10px" }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#fff",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
                fontSize: "12px",
              }}
            />
            <Legend wrapperStyle={{ fontSize: "12px" }} />
            <Line type="monotone" dataKey="Hire" stroke="#10b981" strokeWidth={2} name="Приемы" dot={{ r: 3 }} />
            <Line type="monotone" dataKey="Transfer" stroke="#3b82f6" strokeWidth={2} name="Переводы" dot={{ r: 3 }} />
            <Line type="monotone" dataKey="Fire" stroke="#ef4444" strokeWidth={2} name="Увольнения" dot={{ r: 3 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </m.div>
  );
};
