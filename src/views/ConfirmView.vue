<template>
  <AppPage>
    <div class="confirm-card">
      <h2 class="success-title">
        <CheckCircleIcon class="icon" />
        ¡Cita agendada con éxito!
      </h2>

      <p class="message">
        Gracias, <strong>{{ name }}</strong
        >. Tu cita ha sido registrada.
      </p>

      <div class="details">
        <p><strong>Fecha:</strong> {{ formattedDate }}</p>
        <p v-if="time"><strong>Hora:</strong> {{ time }}</p>
        <p><strong>Modalidad:</strong> {{ modality }}</p>
        <p><strong>Matrícula:</strong> {{ studentId }}</p>
        <p><strong>Motivo:</strong> {{ reason }}</p>
      </div>

      <button class="primary" @click="goHome">Volver al inicio</button>
    </div>
  </AppPage>
</template>

<script setup>
// Acceso al layout base y utilidades de routing
import AppPage from '../components/layout/AppPage.vue';
import { useRoute, useRouter } from 'vue-router';
import { CheckCircleIcon } from '@heroicons/vue/24/solid';
import { computed } from 'vue';

// Permite leer parámetros enviados desde ScheduleFormView
const route = useRoute();
const router = useRouter();

// Datos recibidos vía query params
const name = route.query.name ?? 'Estudiante';
const studentId = route.query.studentId ?? '-';
const reason = route.query.reason ?? 'Sin especificar';
const modality = route.query.modality ?? 'Presencial';
const date = route.query.date ?? '';
const time = route.query.time ?? '';

// Formateo amigable de fecha
const formattedDate = computed(() => {
  if (!date) return 'Sin fecha';
  return new Date(date).toLocaleDateString('es-MX', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
});

// Regresa al dashboard o pantalla principal
const goHome = () => router.push('/');
</script>

<style scoped>
.confirm-card {
  background: white;
  padding: 2rem;
  border-radius: 16px;
  max-width: 480px;
  margin: auto;
  text-align: center;
  border: 1px solid #e5e7eb;
}

h2 {
  margin-bottom: 0.6rem;
  font-size: 1.6rem;
  font-weight: 700;
  color: #059669;
}

.success-title {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.icon {
  width: 26px;
  height: 26px;
  color: #059669; /* mismo tono que el título */
}

.message {
  margin-bottom: 1rem;
  font-size: 1rem;
}

.details {
  text-align: left;
  margin: 1.4rem 0;
  font-size: 0.95rem;
  background: #f9fafb;
  padding: 1rem;
  border-radius: 12px;
  border: 1px solid #e5e7eb;
}

.primary {
  padding: 10px 18px;
  border-radius: 8px;
  border: none;
  background: #0ea5e9;
  color: white;
  cursor: pointer;
  font-weight: 700;
}

.primary:hover {
  background: #0284c7;
}
</style>
