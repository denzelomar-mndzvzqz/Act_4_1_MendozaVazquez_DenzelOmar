<script setup>
import AppPage from '../components/layout/AppPage.vue'; // Componente contenedor de página con layout general
import TutorFilters from '../components/tutors/TutorFilters.vue'; // Filtros superiores que emiten criterios de búsqueda
import TutorCard from '../components/tutors/TutorCard.vue'; // Tarjeta individual que muestra información del tutor
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

// Lista inicial simulada de tutores (mock data)
const tutors = ref([
  {
    name: 'Laura Sánchez',
    subject: 'Programación',
    level: 'Nivel intermedio',
    availability: 'Lun - Vie',
  },
  {
    name: 'Carlos Vega',
    subject: 'Matemáticas',
    level: 'Cálculo / Álgebra',
    availability: 'Martes y Jueves',
  },
  {
    name: 'Elena Torres',
    subject: 'Física',
    level: 'Física I y II',
    availability: 'Lunes y Miércoles',
  },
  {
    name: 'Pedro Aguilar',
    subject: 'Programación',
    level: 'Avanzado',
    availability: 'Viernes',
  },
  {
    name: 'Sara Gómez',
    subject: 'Matemáticas',
    level: 'Álgebra Lineal',
    availability: 'Lun - Mié',
  },
]);

// Lista reactiva que muestra solo los tutores filtrados
const filteredTutors = ref([...tutors.value]);

// Aplica filtros recibidos desde TutorFilters mediante evento "filter"
const applyFilter = (f) => {
  filteredTutors.value = tutors.value.filter((t) => {
    return (
      (!f.subject || t.subject.includes(f.subject)) &&
      (!f.teacher || t.name.includes(f.teacher)) &&
      (!f.search || t.name.toLowerCase().includes(f.search.toLowerCase()))
    );
  });
};

// Navega al calendario cuando el usuario selecciona un tutor
const goToCalendar = () => {
  router.push('/calendar');
};
</script>

<template>
  <!-- Página principal para explorar tutores disponibles -->
  <AppPage>
    <h2 class="title">Buscar tutor</h2>
    <!-- Componente que emite filtros al escribir/seleccionar -->
    <TutorFilters @filter="applyFilter" />

    <!-- Grid responsiva con resultados filtrados -->
    <div class="grid">
      <TutorCard
        v-for="(tutor, i) in filteredTutors"
        :key="i"
        v-bind="tutor"
        @select="goToCalendar"
      />
    </div>
  </AppPage>
</template>

<style scoped>
.title {
  margin-bottom: 1rem;
  font-size: 1.4rem;
  font-weight: 600;
}

.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}
</style>
