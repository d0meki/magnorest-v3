<template>
  <div class="layout-topbar">
    <button class="p-link layout-menu-button layout-topbar-button" @click="onMenuToggle">
      <i class="pi pi-bars"></i>
    </button>
    <Button v-if="mostrarCerrarTurno" label="CERRAR TURNO" class="p-button-danger ml-5" @click="cerrarTurn" />
    <!--  <div class="ml-auto">
      <span v-bind:class="{ badgegreen, badgered }">Conexion a SIAT</span>
      <img src="https://siat.impuestos.gob.bo/Autenticacion/common/images/SIAT.jpg" alt="Avatar" class="avatar" />
    </div> -->
    <button class="p-link layout-topbar-menu-button layout-topbar-button" v-styleclass="{
      selector: '@next',
      enterClass: 'hidden',
      enterActiveClass: 'scalein',
      leaveToClass: 'hidden',
      leaveActiveClass: 'fadeout',
      hideOnOutsideClick: true,
    }">
      <i class="pi pi-ellipsis-v"></i>
    </button>
    <ul class="layout-topbar-menu hidden lg:flex origin-top">
      <li>
        <div>
          <b>{{ infoPersonal.name }} </b><br />
          {{ infoPersonal.sucursal_nombre_local }}
        </div>
      </li>
      <li>
        <button class="p-link layout-topbar-button">
          <template v-if="infoPersonal.foto">
            <img :src="urlBase + infoPersonal.foto" alt="Avatar" class="avatar" />
          </template>
          <template v-else>
            <icon name="user" class="pi pi-user"></icon>
          </template>
          <span>Profile</span>
        </button>
      </li>
      <button @click="cerrarSesion" class="p-link layout-menu-button layout-topbar-button">
        <i class="pi pi-power-off"></i>
      </button>
    </ul>
  </div>
</template>
<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import { existeTurnoAbierto } from "@/service/actions/existeTurnoAbierto";
import { cerrarTurno } from "@/service/actions/cerrarTurno";
import { useRouter } from 'vue-router';
import Swal from 'sweetalert2';
const router = useRouter();
const emit = defineEmits<{
  'menu-toggle': [event: Event]
}>()
const onMenuToggle = (event: Event) => {
  emit('menu-toggle', event)
}
const urlBase = import.meta.env.VITE_API_REST_EERPMAGNOREST;

const mostrarCerrarTurno = ref(false);
const infoPersonal = ref({ name: '', sucursal_local: '', sucursal_nombre_local: '', sucursal: 0, foto: '' });
onMounted(async () => {
  infoPersonal.value = JSON.parse(localStorage.getItem("User")!);
  mostrarCerrarTurno.value = await existeTurnoAbierto(infoPersonal.value.sucursal);
});

const cerrarTurn = async () => {
  const result = await Swal.fire({
    title: "¿Cerrar turno?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Sí, cerrar",
    cancelButtonText: "Cancelar",
  });

  if (!result.isConfirmed) return;

  const respuesta = await cerrarTurno();
  if (respuesta) {
    Swal.fire({
      title: "Turno cerrado correctamente",
      icon: "success",
      timer: 1200,
      showConfirmButton: false,
    });
    mostrarCerrarTurno.value = false;
    router.push("/list_turns");
  } else {
    Swal.fire({
      title: "Error",
      text: "Ocurrió un error al cerrar el turno",
      icon: "error",
      timer: 1200,
      showConfirmButton: false,
    });
  }
};

const cerrarSesion = async () => {
  const result = await Swal.fire({
    title: "¿Cerrar sesión?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Sí, cerrar",
    cancelButtonText: "Cancelar",
  });

  if (!result.isConfirmed) return;

  localStorage.removeItem("User");

  await Swal.fire({
    title: "Sesión cerrada",
    text: "Se cerró la sesión correctamente",
    icon: "success",
    timer: 1200,
    showConfirmButton: false,
  });

  router.replace("/login");
};
</script>
<style scoped>
.personal-badge {
  border-radius: 8px;
}

.badgered {
  background-color: red;
  color: white;
  padding: 4px 8px;
  text-align: center;
  border-radius: 5px;
}

.badgegreen {
  background-color: green;
  color: white;
  padding: 4px 8px;
  text-align: center;
  border-radius: 5px;
}

.avatar {
  vertical-align: middle;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  margin-left: 5px;
}
</style>