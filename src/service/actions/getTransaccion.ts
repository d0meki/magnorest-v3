import { erpDonescoApi } from "@/api_erp/erpDonescoApi";

export const getTransaccion = async () => {
  const turno_id = localStorage.getItem("turnoId");
  try {
    const { data } = await erpDonescoApi.get(`/v3/get-transaction`, {
      params: {
        turno_id,
      },
    });
    return data.nro_transaccion;
  } catch (error) {
    console.log(error);
  }
};
