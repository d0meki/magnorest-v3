import { erpDonescoApi } from "@/api_erp/erpDonescoApi";

// actualizar-tipo-pago

export const updateTipoPago = async (venta_id: number, tipo_pago: string) => {
  const user_id = JSON.parse(localStorage.getItem("User") || "{}").user_id;
  const response = await erpDonescoApi.post("/v3/actualizar-tipo-pago", {
    venta_id,
    tipo_pago,
    user_id,
  });
  return response.data;
};
