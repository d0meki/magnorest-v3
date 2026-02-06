import { erpDonescoApi } from "@/api_erp/erpDonescoApi";

export const obtenerCierre = async (turno_id: number) => {
  const sucursal_id = JSON.parse(localStorage.getItem("User") || "{}").sucursal;
  const response = await erpDonescoApi.get("/v3/get-cierre-ventas", {
    params: {
      sucursal_id,
      turno_id,
    },
  });
  return response.data;
};
