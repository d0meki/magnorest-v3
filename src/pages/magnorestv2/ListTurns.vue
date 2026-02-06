<template>
  <div class="col-12 md:col-12">
    <div class="card p-fluid">
      <h5>Filtrar Turnos</h5>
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
          <Button label="Filtrar" class="col-4" style="margin-top: 5px" @click="listarTurnos()" />
        </div>
      </div>
    </div>
  </div>
  <div class="col-12 md:col-12">
    <div class="card p-fluid">
      <DataTable :value="turnos" :scrollable="false" :paginator="true" :rows="10" scrollHeight="500px"
        scrollDirection="both" class="p-datatable-gridlines" responsiveLayout="scroll">
        <Column header="Nro" field="nro">
          <template #body="slotProps">
            <a>{{ slotProps.data.id }}</a>
          </template>
        </Column>
        <Column header="Sucursal" field="sucursal_nombre">
          <template #body="slotProps">
            <span>{{ slotProps.data.nombre_sucursal }}</span>
          </template>
        </Column>
        <Column header="Funcionario" field="nombre_usuario">
          <template #body="slotProps">
            <span>{{ slotProps.data.nombre_usuario }}</span>
          </template>
        </Column>
        <Column header="Fecha" field="fecha">
          <template #body="slotProps">
            <span>{{ slotProps.data.fecha_turno }}</span>
          </template>
        </Column>
        <Column field="turno" header="Turno" frozen>
          <template #body="slotProps">
            <span v-if="slotProps.data.turno == 0">AM</span>
            <span v-else>PM</span>
          </template>
        </Column>
        <!-- <Column field="ventas" header="Total Venta">
          <template #body="slotProps">
            <td>{{ slotProps.data.ventas ?? 0 }} Bs</td>
          </template>
        </Column> -->
        <Column field="estado" header="Estado" frozen>
          <template #body="slotProps">
            <td style="text-align: right">
              <span :class="'customer-badge status-unqualified'" v-if="slotProps.data.estado == 0">
                <Badge value="Turno Cerrado" severity="danger"></Badge>
              </span>
              <span :class="'customer-badge status-qualified'" v-else>
                <Badge value="Turno Abierto" severity="success"></Badge>
              </span>
            </td>
          </template>
        </Column>
        <Column field="detalle" header="Reporte Ventas" :style="{ width: '100px' }">
          <template #body="slotProps">
            <Button icon="pi pi-file-pdf" class="mr-2 mb-2 p-button-danger" v-on:click="print_pdf(slotProps.data.id)" />
          </template>
        </Column>
      </DataTable>
    </div>
  </div>
</template>
<script lang="ts" setup>
import { CierreVentas } from "@/interfaces/cierreVentas.interface";
import { Turno } from "@/interfaces/turno.interface";
import { listTurnos } from "@/service/actions/listTurnos";
import { obtenerCierre } from "@/service/actions/obtenerCierre";
import { onMounted, ref } from "vue";
import Swal from "sweetalert2";
const desde = ref('');
const hasta = ref('');
let turnos = ref<Turno[]>([]);
let cierre = ref<CierreVentas>();
const listarTurnos = async () => {
  try {
    const response = await listTurnos(desde.value, hasta.value);
    turnos.value = response;
  } catch (error) {
    console.error('Error al listar turnos', error);
  }
};
onMounted(() => {
  listarTurnos();
});

import { generateCierreTurnoPDF } from "@/utils/CierreTurnoPDF.ts";

const print_pdf = async (turno_id: number) => {
  Swal.fire({
    title: 'Generando PDF',
    text: 'Esto puede tomar unos momentos',
    allowOutsideClick: false,
    didOpen: () => {
      Swal.showLoading();
    }
  });
  const response = await obtenerCierre(turno_id);
  Swal.close();
  if (response.success) {
    cierre.value = response;
    const turnoSeleccionado = turnos.value.find(t => t.id === turno_id);
    generateCierreTurnoPDF(cierre.value!, turnoSeleccionado!.nombre_usuario, turnoSeleccionado!.nombre_sucursal);
  } else {
    Swal.fire({
      icon: 'error',
      title: 'Error',
      text: 'No ha Cerrado Turno',
    });
  }
};
</script>
