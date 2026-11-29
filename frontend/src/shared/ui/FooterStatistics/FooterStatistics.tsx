import type { IDepartment } from "@/entities/departments/model/types";
import type { IEmployee } from "@/entities/employees/model/types";
import { isEmployee } from "@/shared/model/types/base";
import { Activity, Archive } from "lucide-react";

type Props = {
  data: IDepartment[] | IEmployee[];
};

export const FooterStatistics = ({ data }: Props) => {
  const activeCount = data.filter((item) => (isEmployee(item) ? item.isActive : !item.liquidatedDate)).length;

  const inactiveCount = data.length - activeCount;

  const isEmpData = data.length > 0 && isEmployee(data[0]);
  const activeLabel = isEmpData ? "Активных" : "Действующих";
  const inactiveLabel = isEmpData ? "Ликвидировано" : "Ликвидировано";

  return (
    <div className="bg-white dark:bg-gray-900 rounded-lg shadow-sm border border-gray-200 dark:border-gray-800 px-4 py-3 sm:px-6 sm:py-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
            <Activity className="w-4 h-4 text-green-600 dark:text-green-400" />
          </div>
          <div>
            <div className="text-xs text-gray-500 dark:text-gray-400 font-medium uppercase">{activeLabel}</div>
            <div className="text-lg sm:text-xl font-bold text-green-600 dark:text-green-400">{activeCount}</div>
          </div>
        </div>

        <div className="hidden sm:block w-px h-12 bg-gray-200 dark:bg-gray-700" />

        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
            <Archive className="w-4 h-4 text-gray-600 dark:text-gray-400" />
          </div>
          <div>
            <div className="text-xs text-gray-500 dark:text-gray-400 font-medium uppercase">{inactiveLabel}</div>
            <div className="text-lg sm:text-xl font-bold text-gray-600 dark:text-gray-400">{inactiveCount}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
