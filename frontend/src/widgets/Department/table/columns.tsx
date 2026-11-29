import { IDepartment } from "@/entities/departments/model/types";
import type { ColDef, ICellRendererParams } from "ag-grid-community";
import { DeleteDepartmentButton } from "../ui/DeleteDepartmentButton";

export const columnDefs: ColDef<IDepartment>[] = [
  {
    field: "code",
    headerName: "Код",
    width: 80,
    minWidth: 60,
    cellStyle: { color: "var(--ag-foreground-color)" },
  },
  {
    field: "fullName",
    headerName: "Наименование",
    flex: 1,
    minWidth: 150,
    cellStyle: { color: "var(--ag-foreground-color)" },
  },
  {
    field: "abbreviation",
    headerName: "Аббр.",
    width: 80,
    minWidth: 60,
    hide: true,
    cellStyle: { color: "var(--ag-foreground-color)" },
  },
  {
    headerName: "Статус",
    field: "liquidatedDate",
    width: 150,
    minWidth: 120,
    valueGetter: (params) => (params.data?.liquidatedDate ? `Ликвид. ${params.data.liquidatedDate.split("T")[0]}` : "Активен"),
    cellStyle: (params) => ({
      color: params.data?.liquidatedDate ? "var(--text-muted)" : "var(--text-success)",
      fontSize: "12px",
    }),
  },
  {
    headerName: "Действия",
    width: 120,
    minWidth: 100,
    cellRenderer: (params: ICellRendererParams<IDepartment>) => {
      if (params.data?.liquidatedDate) return null;
      return <DeleteDepartmentButton departmentId={params.data!.id} />;
    },
  },
];

export const getRowStyle = (params: { data?: IDepartment }) => {
  if (params.data?.liquidatedDate) {
    return { opacity: 0.5, backgroundColor: "var(--ag-row-inactive-bg)" };
  }
  return undefined;
};
