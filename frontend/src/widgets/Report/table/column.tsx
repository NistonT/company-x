import type { IReportItem } from "@/entities/employees/model/types";
import { typeConfig } from "@/features/report/utils";
import { ColDef, ICellRendererParams, ValueFormatterParams } from "ag-grid-community";

export type ReportRow = IReportItem & { type: string };

export const getReportColumns = (): ColDef<ReportRow>[] => [
  {
    field: "type",
    headerName: "Тип",
    width: 120,
    minWidth: 100,
    cellRenderer: (params: ICellRendererParams<ReportRow>) => {
      const config = typeConfig[params.value as string] || {
        label: params.value,
        color: "text-gray-700 dark:text-gray-300",
        bg: "bg-gray-100 dark:bg-gray-800",
      };
      return (
        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold ${config.bg} ${config.color}`}>{config.label}</span>
      );
    },
  },
  {
    field: "tabNumber",
    headerName: "Таб. №",
    width: 90,
    minWidth: 70,
    cellStyle: { fontWeight: 600, color: "var(--ag-foreground-color)", fontSize: "12px" },
  },
  {
    field: "fullName",
    headerName: "ФИО",
    flex: 1,
    minWidth: 150,
    cellStyle: { color: "var(--ag-foreground-color)" },
  },
  {
    field: "departmentName",
    headerName: "Подразделение",
    flex: 1,
    minWidth: 120,
    cellStyle: { color: "var(--ag-foreground-color)" },
  },
  {
    field: "position",
    headerName: "Должность",
    width: 150,
    minWidth: 100,
    valueFormatter: (params: ValueFormatterParams<ReportRow>) => params.value || "—",
    cellStyle: { color: "var(--ag-foreground-color)" },
  },
  {
    field: "eventDate",
    headerName: "Дата",
    width: 100,
    minWidth: 80,
    valueFormatter: (params: ValueFormatterParams<ReportRow>) => (params.value ? new Date(params.value).toLocaleDateString("ru-RU") : "—"),
    cellStyle: { color: "var(--ag-foreground-color)" },
  },
];
