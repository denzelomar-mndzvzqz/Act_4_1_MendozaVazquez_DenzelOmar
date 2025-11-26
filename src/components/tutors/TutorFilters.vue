<script setup>
import { reactive } from 'vue';

// Evento que envía los filtros al componente padre (TutorsView.vue)
const emit = defineEmits(['filter']);

// Estado reactivo que almacena los criterios de búsqueda del usuario
const filters = reactive({
  subject: '',
  teacher: '',
  search: '',
});

// Envía los filtros aplicados al componente padre
const applyFilters = () => {
  emit('filter', { ...filters });
};
</script>

<template>
  <!-- Contenedor del panel de filtros -->
  <div class="filters">
    <!-- Selección por materia -->
    <select v-model="filters.subject">
      <option value="">Materia</option>
      <option>Matemáticas</option>
      <option>Programación</option>
      <option>Física</option>
    </select>

    <!-- Selección por docente -->
    <select v-model="filters.teacher">
      <option value="">Docente</option>
      <option>Pedro Gómez</option>
      <option>Laura Ruiz</option>
      <option>Carlos Vega</option>
    </select>

    <!-- Búsqueda libre por nombre -->
    <input type="text" v-model="filters.search" placeholder="Buscar tutor..." />

    <!-- Ejecuta la función applyFilters -->
    <button @click="applyFilters">Buscar</button>
  </div>
</template>

<style scoped>
.filters {
  display: flex;
  gap: 0.8rem;
  background: white;
  padding: 1rem;
  border-radius: 12px;
  border: 1px solid #eee;
  margin-bottom: 1.5rem;
}

select,
input {
  flex: 1;
  padding: 0.45rem 0.6rem;
  border-radius: 8px;
  border: 1px solid #ccc;
  font-size: 0.9rem;
}

button {
  background: #007bff;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  cursor: pointer;
  white-space: nowrap;
}

button:hover {
  background: #0065d1;
}
</style>
