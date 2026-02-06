import { erpDonescoApi } from "@/api_erp/erpDonescoApi";
import { Venta } from "@/interfaces/venta.interface";
export const getListaVentas = async (
  fecha_inicio: string,
  fecha_fin: string,
) => {
  const sucursal = JSON.parse(localStorage.getItem("User") || "{}").sucursal;
  try {
    const response = await erpDonescoApi.get("/v3/get-ventas", {
      params: {
        fecha_inicio,
        fecha_fin,
        // fecha_inicio: "2023-05-07",
        // fecha_fin: "2023-05-07",
        sucursal,
      },
    });
    return response.data as Venta[];
  } catch (error) {
    console.error("Error al obtener lista de ventas", error);
  }
};
