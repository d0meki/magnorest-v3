import { erpDonescoApi } from "@/api_erp/erpDonescoApi";
import { ResponseCommon } from "@/interfaces/common.interface";
export const getCommon = async () => {
  try {
    const response = await erpDonescoApi.get("/v3/common");
    return response.data as ResponseCommon;
  } catch (error) {
    console.log(error);
  }
};
