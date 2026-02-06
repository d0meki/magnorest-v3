<template>
  <div class="col-12 md:col-12">
    <div class="card p-fluid">
      <h5>Filtrar ventas</h5>
      <div class="grid">
        <div class="field col-4">
          <label for="name1">Desde</label>
          <DatePicker :manualInput="false" v-model="desde" inputId="calendar-desde" showIcon dateFormat="yy-mm-dd" />
        </div>
        <div class="field col-4">
          <label for="email1">Hasta</label>
          <DatePicker :manualInput="false" v-model="hasta" inputId="calendar-hasta" showIcon dateFormat="yy-mm-dd" />
        </div>
        <div class="field col-4">
          <Button label="Filtrar" class="col-4" style="margin-top: 5px" @click="getSales()" />
        </div>
      </div>
    </div>
  </div>
  <div class="col-12 md:col-12">
    <div class="card p-fluid">
      <div class="text-center">
        <span class="font-bold text-base">Actualizar</span>
      </div>
      <div class="text-center mt-1 mb-3">
        <Button @click="getSales()" icon="pi pi-refresh" severity="success" aria-label="Actualizar" />
      </div>
      <DataTable :value="ventas" :scrollable="false" :paginator="true" :rows="10" scrollHeight="500px"
        scrollDirection="both" class="p-datatable-gridlines" responsiveLayout="scroll">
        <Column :style="{ width: '10px' }" header="Id" field="id">
          <template #body="slotProps">
            <a>{{ slotProps.data.id }}</a>
          </template>
        </Column>
        <Column :style="{ width: '10px' }" header="E.F." field="estado">
          <template #body="slotProps">
            <a>{{ slotProps.data.estado_emision }}</a>
          </template>
        </Column>
        <Column :style="{ width: '20px' }" header="N. Factura" field="nro_factura">
          <template #body="slotProps">
            <td style="" class="text-bold">
              {{ slotProps.data.numero_factura }}
            </td>
          </template>
        </Column>
        <Column :style="{ width: '150px' }" header="Fecha" field="fecha_venta">
          <template #body="slotProps">
            <td style="" class="text-bold">
              <a>{{ slotProps.data.fecha_venta }}
                {{ slotProps.data.hora_venta }}
              </a>
            </td>
          </template>
        </Column>
        <Column :style="{ width: '50px' }" header="Usuaio" field="usuario">
          <template #body="slotProps">
            <a>{{ slotProps.data.name }}</a>
          </template>
        </Column>
        <Column field="tipo_pago" header="Tipo Pago" :style="{ width: '80px' }" frozen>
          <template #body="slotProps">
            <td style="" class="text-bold">
              <Button size="small"
                :label="slotProps.data.tipo_pago == 'Tarjeta Credito/Debito' ? 'Tarjeta/QR' : slotProps.data.tipo_pago"
                icon="pi pi-sync" class="p-button-info"
                @click="abrirModal(slotProps.data.id, slotProps.data.tipo_pago)" />
            </td>
          </template>
        </Column>
        <Column :style="{ width: '50px' }" header="Turno" field="turno">
          <template #body="slotProps">
            <td style="" class="text-bold">
              {{ slotProps.data.turno == 0 ? "AM" : "PM" }}
            </td>
          </template>
        </Column>
        <Column :style="{ width: '150px' }" header="Lugar" field="lugar">
          <template #body="slotProps">
            <td style="" class="text-bold">
              {{ slotProps.data.lugar }} {{ slotProps.data.nombre_delivery }}
            </td>
          </template>
        </Column>
        <!-- <Column field="total_venta" header="Total Venta" :style="{ width: '100px' }">
          <template #body="slotProps">
            <td>{{ parseFloat(slotProps.data.total_venta).toFixed(2) }} Bs</td>
          </template>
        </Column> -->
        <Column :style="{ width: '150px' }" header="Cliente" field="cliente">
          <template #body="slotProps">
            <td style="" class="text-bold">
              {{ slotProps.data.cliente }}
            </td>
          </template>
        </Column>
        <Column :style="{ width: '150px' }" header="Nit/CI" field="ci_nit">
          <template #body="slotProps">
            <td style="" class="text-bold">
              {{ slotProps.data.ci_nit }}
            </td>
          </template>
        </Column>
        <Column field="detalle" header="Detalle" :style="{ width: '20px' }">
          <template #body="slotProps">
            <td style="text-align: right" class="text-bold">
              <Button icon="pi pi-eye" class="mr-2 mb-2 p-button-success" v-on:click="showDetails(slotProps.data.id)" />
            </td>
          </template>
        </Column>
        <Column field="detalle" header="Factura" :style="{ width: '20px' }">
          <template #body="slotProps">
            <td style="text-align: right" class="text-bold">
              <Button v-if="slotProps.data.tipo_pago != 'Comida Personal'" icon="pi pi-print"
                class="p-button-rounded p-button-danger mr-2 mb-2" v-on:click="
                  print_pdf(slotProps.data.id)
                  " />
              <Button v-else icon="pi pi-file-pdf" class="p-button-rounded p-button-info mr-2 mb-2" v-on:click="
                print_comida_personal(slotProps.data.id)
                " />
            </td>
          </template>
        </Column>
      </DataTable>
    </div>
    <Dialog v-model:visible="visible_detail" modal header="DETALLE VENTA" :style="{ width: '50vw' }"
      :breakpoints="{ '1199px': '75vw', '575px': '90vw' }">
      <DataTable :value="detail" responsiveLayout="scroll" stripedRows size="small">
        <Column field="nombre" header="Plato" />
        <Column field="cantidad" header="Cantidad" />
        <Column field="precio" header="Precio" />
        <Column field="descuento" header="Descuento" />
        <Column field="subtotal" header="Subtotal" />
      </DataTable>

      <template #footer>
        <Button label="Cerrar" icon="pi pi-times" text @click="visible_detail = false" />
      </template>
    </Dialog>
  </div>
  <!-- <div class="col-12 md:col-12">
    <div class="card p-fluid">
      <h5>Ventas AM</h5>
      <div class="grid">
        <div class="field col-3"><span class="font-bold text-base">
            Total Efectivo: {{ resumenVentas.am.efectivo.toFixed(2) }} Bs.
          </span>
        </div>
        <div class="field col-3"> <span class="font-bold text-base">
            Total Linkser: {{ resumenVentas.am.tarjeta.toFixed(2) }} Bs.
          </span></div>
        <div class="field col-3"> <span class="font-bold text-base">
            Total Pedidos Ya: {{ resumenVentas.am.pedidosYa.toFixed(2) }} Bs.
          </span>
        </div>
        <div class="field col-3"> <span class="font-bold text-base">
            Total Yango: {{ resumenVentas.am.yango.toFixed(2) }} Bs.
          </span>
        </div>
      </div>
    </div>
    <div class="card p-fluid">
      <h5>Ventas PM</h5>
      <div class="grid">
        <div class="field col-3"><span class="font-bold text-base">
            Total Efectivo: {{ resumenVentas.pm.efectivo.toFixed(2) }} Bs.
          </span>
        </div>
        <div class="field col-3"> <span class="font-bold text-base">
            Total Linkser: {{ resumenVentas.pm.tarjeta.toFixed(2) }} Bs.
          </span></div>
        <div class="field col-3"> <span class="font-bold text-base">
            Total Pedidos Ya: {{ resumenVentas.pm.pedidosYa.toFixed(2) }} Bs.
          </span>
        </div>
        <div class="field col-3"> <span class="font-bold text-base">
            Total Yango: {{ resumenVentas.pm.yango.toFixed(2) }} Bs.
          </span>
        </div>
      </div>
    </div>
  </div> -->
  <Dialog v-model:visible="visible" modal header="Cambiar Tipo de Pago" headerClass="custom-dialog-header">
    <div class="justify-content-center pb-4">
      <div class="flex flex-column gap-3">
        <div v-for="category in categories" :key="category.key" class="flex align-items-center">
          <RadioButton v-model="selectedCategory" :inputId="category.key" name="dynamic" :value="category.name" />
          <label :for="category.key">{{ category.name }}</label>
        </div>
      </div>
    </div>
    <div class="flex justify-end gap-2">
      <Button type="button" label="Cancel" severity="secondary" @click="visible = false"></Button>
      <Button type="button" label="Guardar Modificación" @click="actualizarTipoPago()"></Button>
    </div>
  </Dialog>
</template>

<script lang="ts" setup>
import { Venta } from "@/interfaces/venta.interface";
import { DetalleVenta } from "@/interfaces/detalleVenta.interface";
import { ResumenVentas } from "@/interfaces/totalesVenta.interface";
import { getListaVentas } from "@/service/actions/getListaVentas";
import { updateTipoPago } from "@/service/actions/actualizarTipoPago";
import { getDetalleVenta } from "@/service/actions/getDetalleVenta";
import { getFactura } from "@/service/actions/getFactura";
import { getComidaPersonal } from "@/service/actions/getComidaPersonal";
import { fDate } from "@/utils/formatDate";
import { onMounted, ref, computed } from "vue";
import Swal from "sweetalert2";

const ventas = ref<Venta[]>();
const detail = ref<DetalleVenta[]>();
let desde = ref(new Date());
let hasta = ref(new Date());
const visible = ref(false);
const visible_detail = ref(false);
let venta_id = ref(0);
const categories = ref([
  { name: 'Efectivo', key: 'Efectivo' },
  { name: 'Tarjeta Credito/Debito', key: 'Tarjeta Credito/Debito' },
  { name: 'Prepago', key: 'Prepago' },
]);
const selectedCategory = ref('');
const getSales = async () => {
  Swal.fire({
    title: 'Cargando Ventas',
    text: 'Esto puede tomar unos momentos',
    allowOutsideClick: false,
    didOpen: () => {
      Swal.showLoading();
    }
  });
  ventas.value = await getListaVentas(fDate(desde.value), fDate(hasta.value));
  console.log(ventas.value);

  Swal.close();
};

import downloadPDF from "@/utils/facturaPDF.ts";
import downloadPDFPersonal from "@/utils/FacturaPersona";


const print_pdf = async (id: number) => {
  const res = await getFactura(id);

  if (res) {
    await downloadPDF(res);
  }
};

const print_comida_personal = async (id: number) => {
  const res = await getComidaPersonal(id);
  console.log(res);
  if (res) {
    downloadPDFPersonal(res);
  }
};

const showDetails = async (id: number) => {
  Swal.fire({
    title: 'Cargando Detalles',
    text: 'Esto puede tomar unos momentos',
    allowOutsideClick: false,
    didOpen: () => {
      Swal.showLoading();
    }
  });
  detail.value = await getDetalleVenta(id);
  Swal.close();
  visible_detail.value = true;
};

const abrirModal = (id: number, tipo: string) => {
  visible.value = true;
  venta_id.value = id;
  selectedCategory.value = tipo;
};

const actualizarTipoPago = async () => {
  visible.value = false;
  Swal.fire({
    title: 'Actualizando Tipo de Pago',
    text: 'Esto puede tomar unos momentos',
    allowOutsideClick: false,
    didOpen: () => {
      Swal.showLoading();
    }
  });
  const response = await updateTipoPago(venta_id.value, selectedCategory.value);
  if (response.success) {
    Swal.close();
    getSales();
  }
};
const resumenVentas = computed<ResumenVentas>(() => {
  const base: ResumenVentas = {
    am: { efectivo: 0, tarjeta: 0, pedidosYa: 0, yango: 0 },
    pm: { efectivo: 0, tarjeta: 0, pedidosYa: 0, yango: 0 }
  };

  if (!ventas.value) return base;

  ventas.value.forEach((v) => {
    const monto = parseFloat(v.total_venta) || 0;
    const turno = v.turno === 1 ? 'am' : 'pm';

    switch (v.tipo_pago) {
      case 'Efectivo':
        base[turno].efectivo += monto;
        break;

      case 'Tarjeta Credito/Debito':
      case 'Linkser':
        base[turno].tarjeta += monto;
        break;

      case 'Pedidos Ya':
        base[turno].pedidosYa += monto;
        break;

      case 'Yango':
        base[turno].yango += monto;
        break;
    }
  });

  return base;
});
onMounted(() => {
  getSales();
});
</script>
<style scoped lang="scss">
.custom-dialog-header {
  padding-top: 0.5rem !important;
  padding-bottom: 0.5rem !important;
}
</style>
