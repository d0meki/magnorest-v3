<template>
  <div class="grid">
    <div class="col-12">
      <div class="card p-fluid">
        <div class="formgrid grid" :style="'display: flex;width:100%;'">
          <div class="field col-9">
            <h4 :style="'text-align:left;clear: both; '">
              <span style="font-family: impact; font-size: 16px; color: black;"> Datos Factura - Nro Transaccion:
              </span>
              {{ nro_transaccion + 1 }}
            </h4>
          </div>
        </div>
        <Toast />
        <Form v-slot="$form" id="saleForm" :initialValues="initialValues" :resolver="resolver" :validateOnBlur="true"
          @submit="onFormSubmit" ref="formRef">
          <div class="formgrid grid">
            <div class="field col-2">
              <FloatLabel variant="on">
                <Select id="lugar" name="lugar" :options="common?.lugares" optionLabel="name" :style="'width: 100%;'" />
                <label for="lugar">Lugar <font-awesome-icon icon="fa-solid fa-location-dot" /></label>
              </FloatLabel>
              <Message v-if="$form.lugar?.invalid" severity="error" size="small">{{ $form.lugar.error?.message }}
              </Message>
            </div>
            <div class="field col-2" :style="isVisibilityDeliverys ? 'display:block' : 'display:none'">
              <FloatLabel variant="on">
                <Select id="delivery" name="delivery" :options="common?.delivery" optionLabel="delivery"
                  :style="'width: 100%;'" />
                <label for="delivery">Delivery</label>
              </FloatLabel>
            </div>
            <div class="field col-2">
              <FloatLabel variant="on">
                <Select id="pago" name="pago" :options="common?.pagos" optionLabel="name" :style="'width: 100%;'" />
                <label for="pago">Tipo de Pago <font-awesome-icon icon="fa-solid fa-cart-shopping" /></label>
              </FloatLabel>
              <Message v-if="$form.pago?.invalid" severity="error" size="small">{{ $form.pago.error?.message }}
              </Message>
            </div>

            <div class="field col-2">
              <FloatLabel variant="on">
                <Select id="tipo_documento" name="tipo_documento" :options="common?.documentosIdentidades"
                  optionLabel="descripcion" :style="'width: 100%;'" />
                <label for="tipo_documento">Tipo de Documento <font-awesome-icon
                    icon="fa-solid fa-address-book" /></label>
              </FloatLabel>
              <Message v-if="$form.tipo_documento?.invalid" severity="error" size="small">{{
                $form.tipo_documento.error?.message }}</Message>
            </div>
            <div class="field col-2">
              <FloatLabel variant="on">
                <InputText id="nit_ci" name="nit_ci" type="text" @input="onNitChange" />
                <label for="nit_ci">Nro de NIT/CI <font-awesome-icon icon="fa-solid fa-address-card" /></label>
              </FloatLabel>
              <Message v-if="$form.nit_ci?.invalid" severity="error" size="small">{{ $form.nit_ci.error?.message }}
              </Message>
            </div>
            <div class="field col-2">
              <FloatLabel variant="on">
                <InputText id="complemento" name="complemento" type="text" />
                <label for="complemento">Complemento <font-awesome-icon icon="fa-solid fa-clipboard" /></label>
              </FloatLabel>
            </div>
            <div class="field col-2">
              <FloatLabel variant="on">
                <InputText id="nombre" name="nombre" type="text" />
                <label for="nombre">Nombre Cliente <font-awesome-icon icon="fa-solid fa-user" /></label>
              </FloatLabel>
              <Message v-if="$form.nombre?.invalid" severity="error" size="small">{{ $form.nombre.error?.message }}
              </Message>
            </div>
            <div class="field col-2">
              <FloatLabel variant="on">
                <InputText id="correo" name="correo" type="email" />
                <label for="correo">Correo <font-awesome-icon icon="fa-solid fa-envelope" /></label>
              </FloatLabel>
              <Message v-if="$form.correo?.invalid" severity="error" size="small">{{ $form.correo.error?.message }}
              </Message>
            </div>
          </div>
        </Form>
      </div>
    </div>
    <div class="col-7">
      <div class="card">
        <span style="font-family: impact; font-size: 16px; color: black;"> Platos Ofertados</span>
        <div v-if="platosResponse.length > 0" class="flex gap-2 mb-3">
          <Button v-for="categoria in platosResponse" :key="categoria.categoria_id" @click="cambiarCategoria(categoria)"
            :class="['p-button-raised p-button-sm', categoriaSeleccionada?.categoria_id === categoria.categoria_id ? 'p-button-info' : 'p-button-secondary']"
            style="padding: 5px; margin-top: 3px; font-size: 11px" :label="categoria.categoria_nombre">
          </Button>
        </div>
        <DataView v-if="categoriaSeleccionada" :value="categoriaSeleccionada.platos" layout="grid" :paginator="true"
          :rows="24">
          <template #grid="slotProps">
            <div class="grid grid-cols-6 gap-1">
              <div v-for="(item, index) in slotProps.items" :key="index" draggable="true"
                @dragstart="onDragStart($event, index)" @dragover="onDragOver($event)" @drop="onDrop($event, index)"
                class="cursor-move">
                <div class="card m-1 border-1 surface-border align-items-center" style="width: 110px;"
                  :class="{ 'opacity-50': dragStartIndex === index }">
                  <div class="text-center">
                    <img style="height: 40px" v-if="item.imagen == null"
                      src="https://cdn0.iconfinder.com/data/icons/pixel-perfect-at-24px-volume-2/24/2034-512.png"
                      class="w-5 shadow-1" />
                    <img style="height: 40px" v-else :src="url_base + item.imagen" :alt="item.Plato"
                      class="w-9 shadow-1" />
                    <div class="text-1xl font-bold" style="font-size: 10px">
                      {{ item.Plato }}
                    </div>
                  </div>
                  <div class="flex align-items-center justify-content-center">
                    <div class="row">
                      <Button class="p-button-raised p-button-primary p-button-sm mr-1 mb-1"
                        :label="'Venta N. ' + item.Precio + ' Bs'"
                        style="padding: 4px; margin-top: 4px; font-size: 10px" :disabled="isVisibilityDeliverys"
                        @click="addPlateNormal(item)"></Button>
                      <Button class="p-button-raised p-button-info p-button-sm mr-1 mb-1"
                        :label="'Delivery ' + (item.PrecioDelivery || item.Precio) + ' Bs'"
                        style="padding: 4px; margin-top: 4px; font-size: 10px" :disabled="!isVisibilityDeliverys"
                        @click="addPlateDelivery(item)"></Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </template>
        </DataView>
      </div>
    </div>
    <div class="col-5">
      <div class="card">
        <span style="font-family: impact; font-size: 13px; color: black;"> Detalle de Venta </span>
        <DataTable :value="carrito" :scrollable="true" scrollHeight="500px" scrollDirection="both" class="mt-2"
          responsiveLayout="true">
          <Column :style="{ width: '50px' }" header=" ">
            <template #body="slotProps">
              <div style="text-align: right" class="text-bold">
                <Button icon="pi pi-times" class="p-button-danger p-button-sm" @click="deletePlate(slotProps.index)" />
              </div>
            </template>
          </Column>
          <Column field="plato" header="Plato" :style="{ width: '220px' }"></Column>
          <Column field="cantidad" header="Cant." :style="{ width: '80px' }">
            <template #body="slotProps">
              <InputNumber v-if="slotProps.data.plato_categoria_id === 8 || slotProps.data.plato_categoria_id === 12"
                v-model="slotProps.data.cantidad" :minFractionDigits="0" :maxFractionDigits="2" locale="es-BO"
                :inputStyle="{ width: '55px', textAlign: 'center', padding: '0.2rem' }"
                @input="(event: any) => calculateSubtotal(slotProps.index, event)" @keydown="handleDecimalKey" />
              <InputNumber v-else v-model="slotProps.data.cantidad" :min="1" :max="999"
                :inputStyle="{ width: '50px', textAlign: 'center', padding: '0.2rem' }"
                @input="(event: any) => calculateSubtotal(slotProps.index, event)" />
            </template>
          </Column>
          <Column field="costo" header="Costo" :style="{ width: '70px' }">
            <template #body="slotProps">
              {{ slotProps.data.costo }}
            </template>
          </Column>
          <Column field="subtotal" header="SubTotal" :style="{ width: '70px' }">
            <template #body="slotProps">
              <div style="text-align: right" class="text-bold">
                {{ slotProps.data.subtotal }} Bs.
              </div>
            </template>
          </Column>
        </DataTable>

        <div class="card mt-2">
          <div class="grid">
            <div class="col-8">
              <p>Total :</p>
            </div>
            <div class="col-4">
              <p class="text-right font-bold">{{ total }} Bs.</p>
            </div>
          </div>
          <div :style="isVisibilityDeliverys ? 'display:block' : 'display:block'">
            <!-- Always visible or dependent on requirements. User said: 'necesitaremos los valores de descuento total' -->
            <div class="grid align-items-center">
              <div class="col-8">
                <p>Descuento:</p>
              </div>
              <div class="col-4">
                <InputNumber readonly v-model="totalDescuento" :min="0" :max="total"
                  :inputStyle="{ width: '100%', textAlign: 'right', padding: '0.2rem' }"
                  @update:modelValue="calcularTotalNeto" />
              </div>
            </div>
          </div>
          <div class="grid">
            <div class="col-8">
              <p>Total Neto:</p>
            </div>
            <div class="col-4">
              <p class="text-right font-bold text-xl">{{ totalNeto }} Bs.</p>
            </div>
          </div>
          <div class="card-footer mt-2 flex justify-content-end">
            <Button label="Registrar Venta" icon="pi pi-check" class="p-button-success" type="submit" form="saleForm" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { onMounted, ref } from "vue";
import { useToast } from "primevue/usetoast";
import { getCommon } from "@/service/actions/getCommon";
import { ResponseCommon, Lugar, Pago, Delivery, DocumentoIdentidad } from "@/interfaces/common.interface";
import { Plato, ResponsePlatos } from "@/interfaces/PlatoResponse.interface";
import { getPlatos } from "@/service/actions/getPlatos";
import { getDataCliente } from "@/service/actions/getDataCliente";
import { handleDecimalKey } from "@/utils/decimalKey";
import Swal from 'sweetalert2';
import { getTransaccion } from "@/service/actions/getTransaccion";

const toast = useToast();
const common = ref<ResponseCommon>();
const nro_transaccion = ref<number>(0);
//para activar o desactivar el delivery
const isVisibilityDeliverys = ref<boolean>(false);
const url_base = import.meta.env.VITE_API_REST_EERPWEBV;
const platosResponse = ref<ResponsePlatos[]>([]);
const categoriaSeleccionada = ref<ResponsePlatos>();

// Shopping Cart Logic
interface CartItem {
  plato_id: number;
  plato: string;
  plato_categoria_id: number;
  cantidad: number;
  descuento: number;
  costo: number;
  subtotal: number;
}

const carrito = ref<CartItem[]>([]);
const total = ref<number>(0);
const totalDescuento = ref<number>(0);
const totalNeto = ref<number>(0);
const masdemil = ref<boolean>(false);

// Form reference
const formRef = ref<any>(null);

const calcularTotalNeto = () => {
  // Ensure numbers
  const t = Number(total.value);
  const d = Number(totalDescuento.value);
  totalNeto.value = Number((t - d).toFixed(2));
};

const updateTotal = () => {
  let tempTotal = 0;
  carrito.value.forEach((item) => {
    tempTotal += Number(item.subtotal);
  });
  total.value = Number(tempTotal.toFixed(2));
  calcularTotalNeto();

  if (total.value > 200 && !masdemil.value) {
    toast.add({
      severity: "warn",
      summary: "Monto Elevado",
      detail: "La venta supera los 200 Bs. Verifique si es correcto.",
      life: 5000
    });
    masdemil.value = true;
  }
};

const calculateSubtotal = (index: number, event?: any) => {
  const item = carrito.value[index];
  if (!item) return;

  // Si viene del evento @input, usar el valor del input directamente
  let cantidad = item.cantidad;
  if (event?.value !== undefined) {
    cantidad = event.value;
  }

  if ((item.plato_categoria_id !== 8 && item.plato_categoria_id !== 12) && cantidad < 1) {
    cantidad = 1;
  }

  item.subtotal = Number((Number(cantidad) * Number(item.costo)).toFixed(2));
  updateTotal();
};

const deletePlate = (index: number) => {
  carrito.value.splice(index, 1);
  updateTotal();
};

const addPlateNormal = (data: Plato) => {
  carrito.value.push({
    plato_id: data.id,
    plato: data.Plato,
    plato_categoria_id: data.idCategoria,
    cantidad: 1,
    descuento: 0,
    costo: Number(data.Precio),
    subtotal: Number(data.Precio),
  });
  updateTotal();
};

const addPlateDelivery = (data: Plato) => {
  carrito.value.push({
    plato_id: data.id,
    plato: data.Plato,
    plato_categoria_id: data.idCategoria,
    cantidad: 1,
    descuento: 0,
    costo: Number(data.PrecioDelivery || data.Precio),
    subtotal: Number(data.PrecioDelivery || data.Precio),
  });
  updateTotal();
};

// Form initial values - Patrón de PrimeVue Forms
const initialValues = ref({
  lugar: undefined as Lugar | undefined,//valor incial en restaurante
  pago: undefined as Pago | undefined,
  delivery: undefined as Delivery | undefined,
  tipo_documento: undefined as DocumentoIdentidad | undefined,
  nit_ci: "",
  complemento: "",
  nombre: "",
  correo: ""
});

let debounceTimeout: any = null;

const onNitChange = (event: any) => {
  const nitKey = event.target.value;

  if (debounceTimeout) clearTimeout(debounceTimeout);

  debounceTimeout = setTimeout(async () => {
    if (nitKey && nitKey.length > 2) {
      const response = await getDataCliente(nitKey);
      if (response && response.success && response.cliente) {
        // Usar setValues del formulario para actualizar los campos correctamente
        if (formRef.value) {
          formRef.value.setValues({
            nombre: response.cliente.nombre,
            complemento: response.cliente.complemento || "",
            correo: response.cliente.correo || ""
          });
          console.log(formRef.value);
        }

        toast.add({
          severity: "success",
          summary: "Cliente Encontrado",
          detail: "Se han cargado los datos del cliente.",
          life: 3000
        });
      }
    }
  }, 500);
};

// Resolver para validación
const resolver = ({ values }: any) => {
  const errors: any = {};

  if (!values.lugar) {
    errors.lugar = [{ message: "El lugar es requerido." }];
  } else {
    if (values.lugar.name == "Delivery") {
      isVisibilityDeliverys.value = true;
    } else {
      isVisibilityDeliverys.value = false;
    }
  }

  if (!values.pago) {
    errors.pago = [{ message: "El tipo de pago es requerido." }];
  }

  if (!values.tipo_documento) {
    errors.tipo_documento = [{ message: "El tipo de documento es requerido." }];
  }

  if (!values.nit_ci) {
    errors.nit_ci = [{ message: "El NIT/CI es requerido." }];
  }

  if (!values.nombre) {
    errors.nombre = [{ message: "El nombre del cliente es requerido." }];
  }

  if (!values.correo) {
    errors.correo = [{ message: "El correo es requerido." }];
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.correo)) {
    errors.correo = [{ message: "El correo no es válido." }];
  }

  return { values, errors };
};

import { registrarVenta } from "@/service/actions/registrarVenta";
import downloadPDF from "@/utils/facturaPDF.ts";
import downloadPDFPersonal from "@/utils/FacturaPersona";
import { reordenarPlato } from "@/service/actions/reordenarPlato";
import { getFactura } from "@/service/actions/getFactura";
import { getComidaPersonal } from "@/service/actions/getComidaPersonal";

const onFormSubmit = async ({ valid, values }: any) => {
  if (valid) {
    console.log("Form submitted successfully!");
    console.log("Form values:", values);

    // Sincronizar valores con las refs
    // optionsPlace.value = values.lugar;

    if (carrito.value.length === 0) {
      toast.add({
        severity: "error",
        summary: "Carrito Vacío",
        detail: "Debe agregar al menos un plato al carrito",
        life: 3000
      });
      return;
    }

    const saleData = {
      ...values,
      carrito: carrito.value,
      total_venta: total.value,
      total_descuento: totalDescuento.value,
    };
    Swal.fire({
      title: "Registrando Venta",
      text: "Por favor, espere...",
      allowOutsideClick: false,
      didOpen: () => {
        Swal.showLoading();
      },
    });
    const response = await registrarVenta(saleData);
    if (response.status) {
      nro_transaccion.value = await getTransaccion();
      if (response.venta.tipo_pago !== "Comida Personal") {
        if (response.response_siat && response.response_siat.RespuestaServicioFacturacion.codigoEstado === 908) {
          formRef.value.reset();
          carrito.value = [];
          total.value = 0;
          totalDescuento.value = 0;
          totalNeto.value = 0;
          Swal.close();
          Swal.fire({
            title: "Venta Registrada",
            text: "Se ha registrado la venta correctamente",
            icon: "success",
            showCancelButton: true,
            confirmButtonText: "Imprimir",
            cancelButtonText: "Cancelar",
          }).then(async (result) => {
            if (result.isConfirmed) {
              const res = await getFactura(response.venta.id);
              if (res?.success) {
                downloadPDF(res);
              }
            }
          });
        } else {
          toast.add({
            severity: "error",
            summary: "Error Siat",
            detail: "Enviar Codigo de estado a Sistemas. CODIGO: " + response.response_siat.RespuestaServicioFacturacion.codigoEstado,
            life: 5000
          });
        }
      } else {
        formRef.value.reset();
        carrito.value = [];
        total.value = 0;
        totalDescuento.value = 0;
        totalNeto.value = 0;
        Swal.close();
        toast.add({
          severity: "success",
          summary: "Comida Personal",
          detail: "Se ha registrado correctamente",
          life: 3000
        });
        const res = await getComidaPersonal(response.venta.id);
        if (res?.success) {
          downloadPDFPersonal(res);
        }
      }
    } else {
      Swal.close();
      console.log(response);
      toast.add({
        severity: "error",
        summary: "Error al registrar la venta",
        detail: "Revise su lista de ventas y comuniquese con sistema si el error se repite",
        life: 3000
      });
    }
  }
};

// Función para cambiar de categoría
const cambiarCategoria = (categoria: ResponsePlatos) => {
  categoriaSeleccionada.value = categoria;
};

// Drag and Drop Logic

const dragStartIndex = ref<number | null>(null);

const onDragStart = (event: DragEvent, index: number) => {
  dragStartIndex.value = index;
  if (event.dataTransfer) {
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.dropEffect = 'move';
    // Necesario para Firefox
    event.dataTransfer.setData('text/plain', index.toString());
  }
};

const onDragOver = (event: DragEvent) => {
  event.preventDefault(); // Permitir drop
  if (event.dataTransfer) {
    event.dataTransfer.dropEffect = 'move';
  }
};

const onDrop = async (event: DragEvent, dropIndex: number) => {
  event.preventDefault();

  if (dragStartIndex.value === null || !categoriaSeleccionada.value) return;

  const fromIndex = dragStartIndex.value;
  const toIndex = dropIndex;

  if (fromIndex === toIndex) return;

  const platos = [...categoriaSeleccionada.value.platos];
  const platoMovido = platos[fromIndex];

  // Reordenar localmente
  platos.splice(fromIndex, 1);
  platos.splice(toIndex, 0, platoMovido);

  // Actualizar la lista en la vista inmediatamente para feedback visual
  categoriaSeleccionada.value.platos = platos;

  // Calcular el nuevo orden (asumiendo que el orden es 1-based o relativo a su posición)
  // En este caso, simplemente enviamos la nueva posición (index + 1 si el backend espera 1-based, o index si es 0-based)
  // Vamos a enviar el toIndex + 1 asumiendo que "orden" es la posición visual
  try {
    const response = await reordenarPlato(
      platoMovido.id,
      categoriaSeleccionada.value.categoria_id,
      toIndex + 1 // Ajustar según lo que espere el backend (1-based usualmente para orden visual)
    );

    if (response?.ok) {
      console.log("Plato reordenado correctamente");
    } else {
      console.error("Error al reordenar plato en backend");
    }
  } catch (error) {
    console.error("Error en reordenarPlato:", error);
  } finally {
    dragStartIndex.value = null;
  }
};

onMounted(async () => {
  common.value = await getCommon();
  platosResponse.value = await getPlatos() || [];
  nro_transaccion.value = await getTransaccion();
  if (platosResponse.value.length > 0) {
    categoriaSeleccionada.value = platosResponse.value[0];
  }
});
</script>
<style scoped lang="scss">
//@use "../assets/demo/_badges.scss" as *;

body {
  text-align: center;
  background: #51c3a0;
  padding: 50px;
}

.switch {
  position: relative;
  display: inline-block;
  width: 56px;
  height: 24px;
}

.switch input {
  display: none;
}

.slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #ccc;
  -webkit-transition: 0.4s;
  transition: 0.4s;
}

.slider:before {
  position: absolute;
  content: "";
  height: 22px;
  width: 22px;
  left: 4px;
  bottom: 1.5px;
  background-color: white;
  -webkit-transition: 0.4s;
  transition: 0.4s;
}

input:checked+.slider {
  background-color: #101010;
}

input:focus+.slider {
  box-shadow: 0 0 1px #101010;
}

input:checked+.slider:before {
  -webkit-transform: translateX(26px);
  -ms-transform: translateX(26px);
  transform: translateX(26px);
}

Input {
  background-color: #ffe5ae;
}

.slider.round {
  border-radius: 34px;
}

.slider.round:before {
  border-radius: 50%;
}

.modalidadoffline {
  display: grid;
  grid-template-columns: auto auto;
}
</style>
