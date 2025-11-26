<template>
  <BaseCard>
    <!-- Vista inicial del flujo: el usuario elige una materia -->
    <div class="subject-container">
      <h3 class="title">Selecciona la materia para comenzar</h3>

      <div class="controls">
        <!-- Componente reutilizable que muestra el selector de materias -->
        <BaseSelect
          v-model="selected"
          :options="subjectOptions"
          :placeholder="'Selecciona una materia'"
          label="Materia"
        />
      </div>

      <div class="actions">
        <!-- Botón bloqueado hasta que se seleccione una materia -->
        <button class="primary" @click="onContinue" :disabled="!selected">
          Continuar
        </button>
      </div>
    </div>
  </BaseCard>
</template>

<script setup>
import { ref } from 'vue'; // Maneja navegación entre vistas
import BaseSelect from '../../components/base/BaseSelect.vue';
import BaseCard from '../../components/base/BaseCard.vue';
import { useRouter } from 'vue-router';

const selected = ref(''); // Materia seleccionada por el usuario
const router = useRouter();

// Opciones mostradas en el selector de materias
const subjectOptions = [
  { value: 'mat101', label: 'Matemáticas I' },
  { value: 'phy101', label: 'Física I' },
  { value: 'cs101', label: 'Programación I' },
];

function onContinue() {
  // navegación simple al flujo de búsqueda de tutores
  router.push({ name: 'tutors', query: { subject: selected.value } });
}
</script>

<style scoped>
.subject-container {
  display: flex;
  flex-direction: column;
  gap: 18px;
  max-width: 420px;
}
.title {
  margin: 0;
  font-size: 18px;
  color: #111827;
  font-weight: 700;
}
.controls {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.actions {
  display: flex;
  gap: 12px;
}
.primary {
  padding: 10px 16px;
  border-radius: 8px;
  border: none;
  background: #0ea5e9;
  color: white;
  font-weight: 700;
  cursor: pointer;
}
.primary:disabled {
  background: #93c5fd;
  cursor: not-allowed;
}
</style>
