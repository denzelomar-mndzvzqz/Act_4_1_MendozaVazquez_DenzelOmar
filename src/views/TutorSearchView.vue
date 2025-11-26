<script setup>
import AppPage from '../components/layout/AppPage.vue';
import TutorFilters from '../components/tutors/TutorFilters.vue';
import TutorCard from '../components/tutors/TutorCard.vue';
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

// Lista inicial de tutores mostrada en pantalla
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

// Estado reactivo que refleja los tutores después de aplicar filtros
const filteredTutors = ref([...tutors.value]);


// Recibe filtros desde TutorFilters y actualiza la lista visible
const applyFilter = (f) => {
  filteredTutors.value = tutors.value.filter((t) => {
    return (
      (!f.subject || t.subject.includes(f.subject)) &&
      (!f.teacher || t.name.includes(f.teacher)) &&
      (!f.search || t.name.toLowerCase().includes(f.search.toLowerCase()))
    );
  });
};

// Redirige al usuario al calendario para seleccionar fecha/horario
const goToCalendar = () => {
  router.push('/calendar');
};
</script>

<template>
  <!--Página con layout general + buscador + tarjetas de tutores-->
  <AppPage>
    <h2 class="title">Buscar tutor</h2>

    <!--Componente que emite filtros aplicados-->
    <TutorFilters @filter="applyFilter" />

    <!--Render dinámico de tarjetas según filtros-->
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

/* Grid para organizar tarjetas de tutores */
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}
</style>
