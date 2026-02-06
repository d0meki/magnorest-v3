import { erpDonescoApi } from "@/api_erp/erpDonescoApi";
import { ResponseTurno } from "@/interfaces/responseDataTurno.interface";

export const checkTurno = async (
  sucursal_id: number
): Promise<ResponseTurno> => {
  const { data } = await erpDonescoApi.get<ResponseTurno>(
    "/v3/check_open_turn",
    {
      params: { sucursal_id },
    }
  );
  console.log(data);

  if (data.turno?.fecha) {
    data.turno.fecha = new Date(data.turno.fecha);
  }

  return {
    status: data.status,
    msj: data.msj,
    turno: data.turno ?? undefined,
  };
};
