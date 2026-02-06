// import { erp_web_api } from '../api/erp_web_api';

import axios from "axios";

export const getInventarios = async (sucursal_id) => {
  const baseUrl = import.meta.env.VITE_URL_API_REST_EERPWEBV;
  try {
    const data = await axios.get(`${baseUrl}inventarios-actuales`, {
      params: {
        sucursal_id,
      },
    });
    return data;
  } catch (error) {
    throw new Error("Error al obtener los inventarios en el servicio");
  }
};

export const getProductosPrecios = async () => {
  const baseUrl = import.meta.env.VITE_URL_API_REST_EERPWEBV;
  try {
    const data = await axios.get(`${baseUrl}productos-precios`);
    return data;
  } catch (error) {
    throw new Error("Error al obtener los productos en el servicio");
  }
};

export const guardarInventario = async (data_inventario) => {
  const baseUrl = import.meta.env.VITE_URL_API_REST_EERPWEBV;
  try {
    const response = await axios.post(
      `${baseUrl}registrar-inventario`,
      data_inventario
    );
    return response;
  } catch (error) {
    throw new Error("Error al guardar el inventario en el servicio");
  }
};
