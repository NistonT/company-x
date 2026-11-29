import { InputForm } from "@/shared/ui";
import { ArrowDownUp, Calendar } from "lucide-react";
import { useReportForm } from "../hook/useReportForm";

export const ReportGenerateForm = () => {
  const { register, isLoading, error } = useReportForm();

  return (
    <form>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        <InputForm icon={Calendar} type="date" {...register("startDate")}>
          С даты
        </InputForm>
        <InputForm icon={Calendar} type="date" {...register("endDate")}>
          По дату
        </InputForm>
      </div>

      {isLoading && (
        <div className="flex items-center justify-center py-12 text-gray-500 dark:text-gray-400">
          <ArrowDownUp className="w-5 h-5 animate-spin mr-2 text-gray-600 dark:text-gray-400" />
          <span className="text-sm sm:text-base">Загрузка отчета...</span>
        </div>
      )}

      {error && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-3 sm:p-4 text-red-700 dark:text-red-400 text-sm sm:text-base">
          Ошибка при загрузке отчета
        </div>
      )}
    </form>
  );
};
