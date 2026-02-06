import { erpDonescoApi } from "@/api_erp/erpDonescoApi";

export const iniciarTurno = async (user_id: number, sucursal_id: number) => {
  const { data } = await erpDonescoApi.post("/v3/turn_register", {
    user_id,
    sucursal_id,
  });
  localStorage.setItem("turnoId", data.turno_id);
  console.log(data);
  return data;
};
