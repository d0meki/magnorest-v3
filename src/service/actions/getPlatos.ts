import { erpDonescoApi } from "@/api_erp/erpDonescoApi";
import { ResponsePlatos } from "@/interfaces/PlatoResponse.interface";

export const getPlatos = async () => {
  const sucursal_id = JSON.parse(localStorage.getItem("User") || "{}").sucursal;
  try {
    const { data } = await erpDonescoApi.get(`/v3/get-platos`, {
      params: {
        sucursal_id,
      },
    });
    return data as ResponsePlatos[];
  } catch (error) {
    console.log(error);
  }
};
