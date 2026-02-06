import { erpDonescoApi } from "@/api_erp/erpDonescoApi";

export const reordenarPlato = async (
  plato_id: number,
  categoria_id: number,
  nuevo_orden: number
) => {
  const sucursal_id = JSON.parse(localStorage.getItem("User") || "{}").sucursal;
  try {
    const { data } = await erpDonescoApi.post(`/v3/reordenar`, {
      sucursal_id,
      plato_id,
      categoria_id,
      nuevo_orden,
    });
    return data;
  } catch (error) {
    console.log(error);
  }
};
