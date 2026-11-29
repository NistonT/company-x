import type { IDepartment } from "@/entities/departments/model/types";
import type { IEmployee, IReportGroup } from "@/entities/employees/model/types";
import { exportDepartmentsToExcel, exportEmployeesToExcel, exportReportToExcel } from "@/shared/lib/export";
import { FileSpreadsheet } from "lucide-react";

interface ExportButtonProps {
  type: "employees" | "departments" | "report";
  employees?: IEmployee[];
  departments?: IDepartment[];
  reports?: IReportGroup[];
}

export const ExportButton = ({ type, employees, departments, reports }: ExportButtonProps) => {
  const currentDate = new Date().toISOString().split("T")[0];

  const handleExport = () => {
    switch (type) {
      case "employees":
        if (employees) exportEmployeesToExcel(employees, `Сотрудники_${currentDate}`);
        break;
      case "departments":
        if (departments) exportDepartmentsToExcel(departments, `Подразделения_${currentDate}`);
        break;
      case "report":
        if (reports) exportReportToExcel(reports, `Отчет_${currentDate}`);
        break;
    }
  };

  return (
    <button
      onClick={handleExport}
      className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 py-2 sm:px-3 sm:py-2 text-xs sm:text-sm font-medium text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/50 transition-colors"
      title="Экспорт в Excel"
    >
      <FileSpreadsheet className="w-4 h-4" />
      <span className="hidden sm:inline">Excel</span>
    </button>
  );
};
