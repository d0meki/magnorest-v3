import { erpDonescoApi } from "@/api_erp/erpDonescoApi";
import { ResponseComidaPersonal } from "@/interfaces/dataPersonal.interface";

export const getComidaPersonal = async (id: number) => {
  try {
    const { data } = await erpDonescoApi.get(`/v3/get-comida-personal/${id}`);
    return data as ResponseComidaPersonal;
  } catch (error) {
    console.log(error);
  }
};
