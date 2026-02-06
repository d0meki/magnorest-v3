import { erpDonescoApi } from "@/api_erp/erpDonescoApi";
import { ResponseFactura } from "@/interfaces/responseFactura";
export const getFactura = async (id: number) => {
  try {
    const { data } = await erpDonescoApi.get(`/v3/get-factura/${id}`);
    return data as ResponseFactura;
  } catch (error) {
    console.log(error);
  }
};
