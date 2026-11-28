import { LucideIcon } from "lucide-react";

type Props = {
  icon: LucideIcon;
  label: string;
  value: string;
  colSpan?: number;
};

export const DetailItem = ({ icon: Icon, label, value, colSpan = 1 }: Props) => (
  <div className={`flex items-start gap-2 sm:gap-3 ${colSpan === 2 ? "col-span-2" : ""}`}>
    <div className="mt-0.5 p-1.5 sm:p-2 bg-gray-100 rounded-lg shrink-0">
      <Icon className="w-3 h-3 sm:w-4 sm:h-4 text-gray-600" />
    </div>
    <div className="min-w-0 flex-1">
      <div className="text-xs text-gray-500 font-medium uppercase tracking-wide">{label}</div>
      <div className="text-xs sm:text-sm font-semibold text-gray-900 mt-0.5 wrap-break-word">{value}</div>
    </div>
  </div>
);
