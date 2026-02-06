import { erpDonescoApi } from "@/api_erp/erpDonescoApi";

export const cerrarTurno = async () => {
  const turnoId = localStorage.getItem("turnoId");
  const { data } = await erpDonescoApi.get("/v3/cerrar-turno", {
    params: { turno_ingreso_id: turnoId },
  });
  console.log(data);
  if (data.status) {
    localStorage.removeItem("turnoId");
    return true;
  }
  return false;
};
