import { erpDonescoApi } from "@/api_erp/erpDonescoApi";

export const comprobarTurnoAMPM = async (sucursal_id: number) => {
  const { data } = await erpDonescoApi.get("/v3/comprobeishon_turn", {
    params: { sucursal_id },
  });
  console.log(data);

  return data.turno;
};
