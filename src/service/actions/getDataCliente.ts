import { erpDonescoApi } from "@/api_erp/erpDonescoApi";
import { ResponseCliente } from "@/interfaces/responseCliente.interface";

export const getDataCliente = async (nit: string) => {
  try {
    const { data } = await erpDonescoApi.get(`/v3/get-cliente`, {
      params: {
        ci_nit: nit,
      },
    });
    return data as ResponseCliente;
  } catch (error) {
    console.log(error);
    return null;
  }
};
