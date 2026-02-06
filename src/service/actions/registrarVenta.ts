import { erpDonescoApi } from "@/api_erp/erpDonescoApi";

export const registrarVenta = async (dataVenta: any) => {
  dataVenta.user_id = JSON.parse(localStorage.getItem("User") || "{}").user_id;
  dataVenta.turno_id = localStorage.getItem("turnoId");
  dataVenta.sucursal = JSON.parse(
    localStorage.getItem("User") || "{}",
  ).sucursal;
  console.log("dataVenta", dataVenta);

  const { data } = await erpDonescoApi.post("/v3/registrar-venta", dataVenta);
  // const data = await erpDonescoApi.post("/v3/registrar-venta", dataVenta);
  return data;
};
