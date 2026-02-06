<template>
  <div class="grid">
    <div class="col-12">
      <div class="card">
        <h3 class="text-center">
          <span style="font-family: impact; font-size: 18px; color: black;"> Iniciar Nuevo Turno: </span>
        </h3>

        <h4 class="text-center">
          <span style="font-family: impact; font-size: 18px; color: black;"> Sucursal: </span>
          {{ user?.sucursal_local }}
        </h4>

        <div class="mt-5 col-5 m-auto">
          <p class="text-center m-4">{{ fecha }}</p>
          <p class="text-center m-5">
            <span style="font-family: impact; font-size: 16px; color: black;"> Turno: </span>
            <b>{{ turnoAMPM }}</b>
          </p>
          <Button class="form-submit w-full p-3 text-xl justify-content-center" @click="goTurn()" label="Iniciar Turno"
            :disabled="chekTurn" type="submit" value="login"></Button>
        </div>
      </div>
      <div class="card">
        <DataTable :value="turno_habilitado" :paginator="false" class="p-datatable-gridlines">
          <Column header="Fecha">
            <template #body="{ data }">
              {{ data.fecha.toLocaleDateString() }}
            </template>
          </Column>

          <Column header="Turno">
            <template #body="{ data }">
              {{ data.turno === 1 ? 'PM' : 'AM' }}
            </template>
          </Column>

          <Column header="Hora Inicio">
            <template #body="{ data }">
              {{ data.hora_inicio }}
            </template>
          </Column>

          <Column header="Hora Fin">
            <template #body="{ data }">
              {{ data.hora_fin ?? 'EN CURSO' }}
            </template>
          </Column>

          <Column header="Ventas">
            <template #body="{ data }">
              {{ data.ventas ?? 0 }}
            </template>
          </Column>

          <Column header="Opciones">
            <template #body="">
              <Button label="Ingresar al Turno" variant="text" icon="pi pi-arrow-circle-right" raised
                @click="enter_the_turn()" />
            </template>
          </Column>
        </DataTable>
      </div>
    </div>
  </div>
</template>
<script lang="ts" setup>
import { obtenerDataPersonal } from '@/service/actions/obtenerDataPersonal';
import { fechaActualFormateada } from '@/utils/fechaFormateada';
import { comprobarTurnoAMPM } from '@/service/actions/comprobarTurnoAMPM';
import { checkTurno } from '@/service/actions/chekTurno';
import { iniciarTurno } from '@/service/actions/iniciarTurno';
import { TurnoIngreso } from '@/interfaces/responseDataTurno.interface';
import { computed, onMounted, ref } from 'vue';
import Swal from 'sweetalert2';
import { useRouter } from 'vue-router';

const router = useRouter();
const turnoAMPM = ref<string | null>(null);
const chekTurn = ref<boolean>(false);
const turnoActual = ref<TurnoIngreso | undefined>(undefined);
const user = obtenerDataPersonal();
const fecha = fechaActualFormateada();
onMounted(async () => {
  try {
    turnoAMPM.value = await comprobarTurnoAMPM(user!.sucursal);
    const { status, turno } = await checkTurno(user!.sucursal);
    chekTurn.value = status;
    turnoActual.value = turno;
    console.log('chekTurn.value', chekTurn.value);
  } catch (error) {
    console.error('Error al comprobar turno:', error);
  }
});
// 👇 DataTable siempre recibe un array
const turno_habilitado = computed(() => {
  return turnoActual.value ? [turnoActual.value] : [];
});
// const turnoAMPM = await comprobarTurnoAMPM(user!.sucursal);
const goTurn = async () => {
  //que salga el swal loader mientras se inicia el turno
  Swal.fire({
    title: 'Iniciando Turno',
    text: 'Por favor, espere...',
    allowOutsideClick: false,
    didOpen: () => {
      Swal.showLoading();
    },
  });
  const respuesta = await iniciarTurno(user!.user_id, user!.sucursal);
  Swal.close();
  if (respuesta.success) {
    console.log("volver a llamar a turno actual para que se pinte el turno");
    const { status, turno } = await checkTurno(user!.sucursal);
    chekTurn.value = status;
    turnoActual.value = turno;
    //mostra la respuesta en el swal en formato jason en el text
    Swal.fire({
      icon: 'success',
      title: 'Turno Iniciado',
      text: JSON.stringify(respuesta),
    });
  } else {
    Swal.fire({
      icon: 'error',
      title: 'Error',
      text: JSON.stringify(respuesta),
    });
  }
}

const enter_the_turn = () => {
  //redirigir  a la pagina catalogo
  router.push({ name: 'catalogo' });
}
</script>
<style scoped>
#lienzo {
  display: block;
  margin: auto;
  max-width: 500px;
  /* Limita el ancho */
  max-height: 500px;
  /* Limita la altura */
  width: 100%;
  /* Asegura que se ajuste al contenedor */
  height: auto;
}

/* Opción 2: Usando :deep() (Recomendado en Vue 3 + Vite) */

.p-datatable :deep(.p-paginator) {
  display: flex;
  justify-content: center;
  padding-left: 0;
}
</style>
