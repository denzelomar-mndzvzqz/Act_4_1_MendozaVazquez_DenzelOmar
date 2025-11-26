<script setup>
// Obtiene datos de navegación
import AppPage from '../components/layout/AppPage.vue'
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

// Acceso a parámetros del URL (fecha y hora seleccionadas)
const route = useRoute()
const router = useRouter()

// Datos recibidos desde CalendarView
const selectedDate = route.query.date || ""
const selectedTime = route.query.time || ""

// Estado reactivo del formulario
const form = ref({
  name: "",
  studentId: "",
  reason: "",
  modality: "Presencial"
})

// Envía formulario y navega a página de confirmación con parámetros
const submitForm = () => {
  router.push({
    path: "/confirm",
    query: {
      ...form.value,
      date: selectedDate,
      time: selectedTime
    }
  })
}
</script>

<template>
  <AppPage>
    <h2 class="title">Confirmar datos de la cita</h2>

    <div class="summary">
      <p><strong>Fecha:</strong> {{ selectedDate }}</p>
      <p><strong>Hora:</strong> {{ selectedTime }}</p>
    </div>

    <form class="form" @submit.prevent="submitForm">
      <label>
        Nombre completo
        <input type="text" v-model="form.name" required placeholder="Ej. Juan Martínez" />
      </label>

      <label>
        Matrícula / ID
        <input type="text" v-model="form.studentId" required placeholder="Ej. A01234567" />
      </label>

      <label>
        Motivo de la tutoría
        <textarea v-model="form.reason" required placeholder="Describe brevemente tu necesidad académica"></textarea>
      </label>

      <label>
        Modalidad
        <select v-model="form.modality">
          <option>Presencial</option>
          <option>Virtual</option>
        </select>
      </label>

      <button type="submit" class="btn">Continuar</button>
    </form>
  </AppPage>
</template>

<style scoped>
.title {
  font-size: 1.4rem;
  font-weight: 600;
  margin-bottom: 1.2rem;
}

.summary {
  background: #f9f9ff;
  border: 1px solid #e0e4ff;
  padding: 0.9rem;
  border-radius: 10px;
  margin-bottom: 1.4rem;
  font-size: 0.95rem;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  max-width: 420px;
}

label {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  font-size: 0.9rem;
  font-weight: 500;
}

input,
textarea,
select {
  padding: 0.55rem 0.7rem;
  border-radius: 8px;
  border: 1px solid #bbb;
  font-size: 0.9rem;
}

textarea {
  min-height: 90px;
  resize: vertical;
}

.btn {
  margin-top: 0.6rem;
  background: #007BFF;
  border: none;
  color: white;
  padding: 0.6rem;
  border-radius: 8px;
  font-size: 1rem;
  cursor: pointer;
}

.btn:hover {
  background: #0065d1;
}
</style>
