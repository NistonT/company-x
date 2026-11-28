import { LucideIcon } from "lucide-react";
import { m } from "motion/react";

type Props = {
  icon: LucideIcon;
  label: string;
  value: number;
  color: string;
};

export const StatCard = ({ icon: Icon, label, value, color }: Props) => (
  <m.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="bg-white rounded-xl shadow-lg p-4 sm:p-6 flex items-center gap-3 sm:gap-4"
  >
    <div className={`w-10 h-10 sm:w-12 sm:h-12 ${color} rounded-lg flex items-center justify-center shrink-0`}>
      <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
    </div>
    <div className="min-w-0 flex-1">
      <div className="text-xs sm:text-sm text-gray-500 font-medium truncate">{label}</div>
      <div className="text-xl sm:text-2xl font-bold text-gray-900">{value}</div>
    </div>
  </m.div>
);
