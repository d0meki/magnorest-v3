import { erpDonescoApi } from "@/api_erp/erpDonescoApi";
export const existeTurnoAbierto = async (sucursal_id: number) => {
  const { data } = await erpDonescoApi.get("/v3/check_open_turn", {
    params: {
      sucursal_id,
    },
  });
  console.log(data);

  if (data.status) {
    localStorage.setItem("turnoId", data.turno.id);
    return true;
  }
  localStorage.removeItem("turnoId");
  return false;
};
