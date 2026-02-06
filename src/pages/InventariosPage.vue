<template>
  <div class="col-12 md:col-12">
    <div class="card p-fluid">
      <DataTable :value="inventarios" :paginator="true" :rows="10" scrollHeight="500px" class="p-datatable-gridlines"
        responsiveLayout="scroll">
        <!-- Columna: ID -->
        <Column header="ID" field="id" :style="{ width: '100px' }">
          <template #body="slotProps">
            <span>{{ slotProps.data.id }}</span>
          </template>
        </Column>

        <!-- Columna: Fecha -->
        <Column header="Fecha de Inventario" field="fecha" :style="{ width: '200px' }">
          <template #body="slotProps">
            <span>{{ slotProps.data.fecha }}</span>
          </template>
        </Column>

        <!-- Columna: Sucursal -->
        <Column header="Sucursal" :style="{ width: '200px' }">
          <template #body="slotProps">
            <span>{{ slotProps.data.sucursal.nombre }}</span>
          </template>
        </Column>

        <!-- Columna: Total -->
        <Column header="Total" :style="{ width: '150px' }">
          <template #body="slotProps">
            <span>{{ slotProps.data.total }} Bs</span>
          </template>
        </Column>

        <!-- Columna: Turno -->
        <Column header="Turno" :style="{ width: '150px' }">
          <template #body="slotProps">
            <span>{{ slotProps.data.turno.turno }}</span>
          </template>
        </Column>

        <!-- Columna: Tipo de Inventario -->
        <Column header="Tipo de Inventario" :style="{ width: '150px' }">
          <template #body="slotProps">
            <span>{{ slotProps.data.tipo_inventario }}</span>
          </template>
        </Column>

        <!-- Columna: Funcionario -->
        <Column header="Funcionario" :style="{ width: '200px' }">
          <template #body="slotProps">
            <span>{{ slotProps.data.user.name }}</span>
          </template>
        </Column>
      </DataTable>
    </div>
  </div>

  <div class="col-12 md:col-12">
    <div class="card p-fluid">
      <div class="grid">
        <div class="field col-2">
          <Dropdown v-model="selectedProducto" :options="productos" optionLabel="producto_nombre"
            :placeholder="'Seleccione un producto'" filter filterExact />
        </div>
        <div class="field col-2">
          <InputText id="cantidad" type="text" placeholder="Cantidad" v-model="cantidad" />
        </div>
        <div class="field col-2">
          <Button label="Insertar" class="col-4" @click="insertarItem()" />
        </div>
        <!-- select de los turnos -->
        <div class="field col-2">
          <Dropdown v-model="selectedTurno" :options="turnos" optionLabel="label"
            :placeholder="'Seleccione un turno'" />
        </div>
        <!-- select de los tipos de inventario -->
        <div class="field col-2">
          <Dropdown v-model="selectedTipoInventario" :options="tipo_inventario" optionLabel="label"
            :placeholder="'Seleccione un tipo de inventario'" />
        </div>
      </div>
      <!-- Tabla donde se agregaran los items -->
      <div class="grid">
        <DataTable :value="items" :paginator="true" :rows="100" scrollHeight="500px" class="p-datatable-gridlines"
          responsiveLayout="scroll">
          <!-- Columna: Producto -->
          <Column header="Producto" :style="{ width: '200px' }">
            <template #body="slotProps">
              <span>{{ slotProps.data.producto }}</span>
            </template>
          </Column>
          <!-- unidad de medida -->
          <Column header="Unidad de Medida" :style="{ width: '150px' }">
            <template #body="slotProps">
              <span>{{ slotProps.data.unidad_medida }}</span>
            </template>
          </Column>

          <!-- Columna: Cantidad -->
          <Column header="Cantidad" :style="{ width: '150px' }">
            <template #body="slotProps">
              <span>{{ slotProps.data.cantidad }}</span>
            </template>
          </Column>

          <!-- Columna: Precio -->
          <Column header="Precio" :style="{ width: '150px' }">
            <template #body="slotProps">
              <span>{{ slotProps.data.precio }} Bs</span>
            </template>
          </Column>

          <!-- Columna: Total -->
          <Column header="Total" :style="{ width: '150px' }">
            <template #body="slotProps">
              <span>{{ slotProps.data.total }} Bs</span>
            </template>
          </Column>

          <!-- Columna: Acciones -->
          <Column header="Acciones" :style="{ width: '150px' }">
            <template #body="slotProps">
              <Button icon="pi pi-trash" class="p-button-rounded p-button-danger p-button-outlined"
                @click="eliminarItem(slotProps.data)" />
            </template>
          </Column>
        </DataTable>
        <div class="field col-2">
          <Button label="Guardar" class="col-4" @click="guardar()" severity="success" />
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { inject } from "vue";
import { getInventarios } from "../service/inventariosService.js";
import { getProductosPrecios } from "../service/inventariosService.js";
import { guardarInventario } from "../service/inventariosService.js";

export default {
  name: "turns",
  data() {
    return {
      rol: 0,
      inventarios: [],
      productos: [],
      selectedProducto: null,
      cantidad: 0,
      items: [],
      turnos: [
        { label: "AM", value: 1 },
        { label: "Cierre Am", value: 3 },
        { label: "PM", value: 2 },
      ],
      selectedTurno: null,
      tipo_inventario: [
        { label: "Inventario Diario", value: 'D' },
        { label: "Inventario Semanal", value: 'S' },
      ],
      selectedTipoInventario: null,
    };
  },
  mounted() {
    this.authenticacion();
    this.fetchInventarios();
    this.fetchProductos();
  },
  methods: {
    authenticacion() {
      if (localStorage.getItem("User") == null) {
        this.$router.push("/login");
      } else {
        this.rol = JSON.parse(localStorage.getItem("User")).rol;
      }
    },
    async fetchInventarios() {
      try {
        const sucursal_id = JSON.parse(localStorage.getItem("User")).sucursal;
        const inventario_reponse = await getInventarios(sucursal_id);
        this.inventarios = inventario_reponse.data;
        console.log(this.inventarios);
      } catch (error) {
        console.error('Error:', error.message);
      }
    },
    async fetchProductos() {
      try {
        const productos_response = await getProductosPrecios();
        this.productos = productos_response.data;
        console.log(this.productos);
      } catch (error) {
        console.error('Error:', error.message);
      }
    },
    insertarItem() {
      console.log("Producto seleccionado:", this.selectedProducto);
      console.log("Cantidad:", this.cantidad);
      if (this.selectedProducto != null) {
        const item = {
          id: this.selectedProducto.id,
          producto: this.selectedProducto.producto_nombre,
          unidad_medida: this.selectedProducto.umv,
          cantidad: this.cantidad,
          precio: this.selectedProducto.productos_proveedores[0].precio_venta,
          total: (this.selectedProducto.productos_proveedores[0].precio_venta * this.cantidad).toFixed(2),
        };
        this.items.unshift(item);
        this.selectedProducto = null;
        this.cantidad = 0;
      }
    },
    eliminarItem(item) {
      console.log("Item a eliminar:", item);
      const index = this.items.indexOf(item);
      this.items.splice(index, 1);
    },
    async guardar() {
      try {
        this.$swal.fire({
          title: "Registrando Inventario ...",
          allowEscapeKey: false,
          icon: "info",
          allowOutsideClick: false,
          background: "#19191a",
          showConfirmButton: false,
          onOpen: () => {
            this.$swal.showLoading();
          },
        });
        const data_inventario = {
          sucursal_id: JSON.parse(localStorage.getItem("User")).sucursal,
          turno_id: this.selectedTurno.value,
          tipo_inventario: this.selectedTipoInventario.value,
          user_id: JSON.parse(localStorage.getItem("User")).user_id,
          items: this.items,
        };
        if (this.items.length != 0
          && this.selectedTurno != null
          && this.selectedTipoInventario != null
        ) {
          const reposne = await guardarInventario(data_inventario);
          if (reposne.status == 200) {
            this.items = [];
            this.selectedTurno = null;
            this.selectedTipoInventario = null;
            this.fetchInventarios();
            this.$swal.fire(
              "Inventario Registrado",
              "El inventario se registro correctamente",
              "success"
            );
          } else {
            console.log(reposne);
          }
        } else {
          this.$swal.fire(
            "ERROR!!",
            "Revise que todos los campos esten completos",
            "error"
          );
          return;
        }
      } catch (error) {
        this.$swal.fire(
          "Revise que todos los campos esten completos",
          error.message,
          "error"
        );
        return;
      }
    },
  },
  components: {

  },
  setup() {
    const url = inject("url");

    return {
      url,
    };
  },
};
</script>
<style scoped lang="scss">
@import "../assets/demo/badges.scss";
</style>