import type { RootState } from "@/app/store/store";
import { useGetReportsEmployeesQuery } from "@/entities/employees/api/employeesApi";
import { ReportGenerateForm } from "@/features/report/ui/ReportGenerateForm";
import { ExportButton, HeaderMedium } from "@/shared/ui";
import { AllCommunityModule, themeQuartz } from "ag-grid-community";
import { AgGridReact } from "ag-grid-react";
import { FileText } from "lucide-react";
import { m } from "motion/react";
import { useMemo } from "react";
import { useSelector } from "react-redux";
import { getReportColumns, type ReportRow } from "./table/column";

export const Report = () => {
  const startDateState = useSelector((state: RootState) => state.report.startDate);
  const endDateState = useSelector((state: RootState) => state.report.endDate);

  const {
    data: reports = [],
    isLoading,
    error,
  } = useGetReportsEmployeesQuery({
    startDate: startDateState,
    endDate: endDateState,
  });

  const columnDefs = getReportColumns();

  const flatData = useMemo<ReportRow[]>(() => {
    return reports.flatMap((group) => group.items.map((item) => ({ ...item, type: group.type })));
  }, [reports]);

  return (
    <m.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4 sm:space-y-6 p-3 sm:p-6 bg-gray-50 dark:bg-gray-950 min-h-screen">
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <HeaderMedium>Отчет по кадровым перемещениям</HeaderMedium>
        <ExportButton type="report" reports={reports} />
      </div>

      <ReportGenerateForm />
      {!isLoading && !error && (
        <div className="bg-white dark:bg-gray-900 rounded-lg shadow-sm border border-gray-200 dark:border-gray-800 p-3 sm:p-4">
          <div
            className="ag-theme-quartz rounded-lg overflow-hidden border border-gray-200 dark:border-gray-800"
            style={{ height: 400, width: "100%" }}
          >
            <AgGridReact<ReportRow>
              theme={themeQuartz}
              modules={[AllCommunityModule]}
              rowData={flatData}
              columnDefs={columnDefs}
              defaultColDef={{
                resizable: true,
                sortable: true,
                filter: true,
              }}
              animateRows={true}
              pagination={true}
              paginationPageSize={20}
              groupDisplayType="singleColumn"
              autoGroupColumnDef={{
                headerName: "Тип перемещения",
                width: 220,
                cellRendererParams: { suppressCount: false },
              }}
              getRowStyle={(params) => {
                if (params.node?.group) {
                  return { backgroundColor: "var(--ag-row-group-bg)", fontWeight: 600 };
                }
                return undefined;
              }}
            />
          </div>

          {flatData.length === 0 && (
            <div className="text-center py-8 sm:py-12">
              <FileText className="w-10 h-10 sm:w-12 sm:h-12 text-gray-300 dark:text-gray-600 mx-auto mb-2 sm:mb-3" />
              <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400">Нет данных за выбранный период</p>
              <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">Попробуйте изменить диапазон дат</p>
            </div>
          )}
        </div>
      )}
    </m.div>
  );
};
