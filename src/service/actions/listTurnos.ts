import { erpDonescoApi } from "@/api_erp/erpDonescoApi";
import { Turno } from "@/interfaces/turno.interface";
/* lista los turnos  /v3/listar-turnos*/

export const listTurnos = async (
  fecha_inicial: string,
  fecha_final: string
) => {
  const sucursal_id = JSON.parse(localStorage.getItem("User") || "{}").sucursal;
  const response = await erpDonescoApi.get("/v3/listar-turnos", {
    params: {
      sucursal_id,
      fecha_inicial,
      fecha_final,
    },
  });
  //parecera a una lista de la interface Turno
  console.log(response.data);
  return response.data as Turno[];
};
