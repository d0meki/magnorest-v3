import { erpDonescoApi } from "@/api_erp/erpDonescoApi";
import { DetalleVenta } from "@/interfaces/detalleVenta.interface";

export const getDetalleVenta = async (venta_id: number) => {
  const response = await erpDonescoApi.get("/v3/get-detalle-venta", {
    params: {
      venta_id,
    },
  });
  return response.data as DetalleVenta[];
};
