<script setup>
import { ref } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import AppPage from '../components/layout/AppPage.vue';

const router = useRouter();
const route = useRoute();

// Fecha y hora seleccionada por el usuario
const selectedDate = ref('');
const selectedTime = ref('');

// Horarios inventados por simplicidad
const availableTimes = ['09:00', '10:30', '12:00', '14:00', '15:30', '17:00'];

// Navega al formulario de agendamiento enviando la fecha y hora seleccionadas
const goToForm = () => {
  router.push({
    name: 'schedule',
    query: {
      tutor: route.query.tutor ?? '',
      date: selectedDate.value,
      time: selectedTime.value,
    },
  });
};
</script>

<template>
  <!-- Vista donde el estudiante elige fecha y horario -->
  <AppPage>
    <h2 class="title">Selecciona fecha y horario</h2>

    <!-- Contenedor del selector de fecha, horario y botón -->
    <div class="calendar-box">
      <!-- Selección de fecha -->
      <input type="date" v-model="selectedDate" />

      <!-- Selección de horario disponible según la fecha -->
      <select v-model="selectedTime" :disabled="!selectedDate">
        <option value="">Seleccionar hora</option>
        <option v-for="t in availableTimes" :key="t" :value="t">
          {{ t }}
        </option>
      </select>

      <!-- Continúa al formulario solo si hay fecha y hora -->
      <button
        class="primary"
        :disabled="!selectedDate || !selectedTime"
        @click="goToForm"
      >
        Continuar
      </button>
    </div>
  </AppPage>
</template>

<style scoped>
.calendar-box {
  display: flex;
  gap: 1rem;
  align-items: center;
}
.primary {
  padding: 10px 16px;
  border-radius: 8px;
  border: none;
  background: #0ea5e9;
  color: white;
  font-weight: 700;
}
</style>
