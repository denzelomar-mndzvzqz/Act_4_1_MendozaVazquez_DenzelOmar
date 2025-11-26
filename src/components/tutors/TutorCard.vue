<script setup>
// Props recibidos desde el listado de tutores
// Cada tarjeta muestra información individual del tutor
defineProps({
  name: String,
  subject: String,
  level: String,
  availability: String,
});

// Evento emitido cuando el usuario quiere ver la agenda del tutor
const emit = defineEmits(['select']);

// Genera iniciales del nombre para usarlas como avatar
const getInitials = (name) => {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase();
};
</script>

<template>
  <!-- Tarjeta visual del tutor -->
  <div class="card">
    <!-- Avatar generado dinámicamente con iniciales -->
    <div class="avatar">
      {{ getInitials(name) }}
    </div>

    <!-- Información principal del tutor -->
    <h3 class="name">{{ name }}</h3>

    <p class="subject">{{ subject }}</p>
    <p class="level">{{ level }}</p>

    <!-- Horarios disponibles -->
    <p class="availability">
      Disponibilidad: <strong>{{ availability }}</strong>
    </p>

    <!-- Botón para avanzar al flujo de calendario -->
    <button class="btn" @click="emit('select')">Ver disponibilidad</button>
  </div>
</template>

<style scoped>
.card {
  background: #ffffff;
  border: 1px solid #eaeaea;
  border-radius: 14px;
  padding: 1rem;
  box-shadow: 0 0 6px rgba(0, 0, 0, 0.05);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.avatar {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: #007bff20;
  color: #007bff;
  display: flex;
  justify-content: center;
  align-items: center;
  font-weight: 700;
  margin-bottom: 0.5rem;
  font-size: 1.2rem;
}

.name {
  font-size: 1.1rem;
  font-weight: 600;
  margin: 0.3rem 0;
}

.subject,
.level,
.availability {
  font-size: 0.9rem;
  margin: 0.15rem 0;
  color: #555;
}

.btn {
  margin-top: 0.7rem;
  background: #007bff;
  padding: 0.4rem 0.8rem;
  border-radius: 8px;
  color: white;
  border: none;
  cursor: pointer;
  width: 100%;
  font-size: 0.9rem;
}

.btn:hover {
  background: #0065d1;
}
</style>
