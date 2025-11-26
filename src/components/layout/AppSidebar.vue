<script setup>
// Importación de iconos usados en los enlaces de navegación lateral
import { HomeIcon, CalendarDaysIcon, ClipboardDocumentListIcon } from "@heroicons/vue/24/outline"
import { AcademicCapIcon } from "@heroicons/vue/24/solid"
</script>

<template>
  <!-- Barra lateral fija con navegación principal del sistema -->
<aside class="sidebar">
  <nav>
    <ul>
      <!-- Enlace al dashboard inicial -->
      <li>
        <router-link to="/" class="link">
          <HomeIcon class="icon" />
          <span>Dashboard</span>
        </router-link>
      </li>

      <!-- Sección con listado de tutores -->
      <li>
        <router-link to="/tutors" class="link">
          <AcademicCapIcon class="icon" />
          <span>Tutores</span>
        </router-link>
      </li>

      <!-- Vista del calendario de disponibilidad -->
      <li>
        <router-link to="/calendar" class="link">
          <CalendarDaysIcon class="icon" />
          <span>Calendario</span>
        </router-link>
      </li>

      <!-- Acceso directo al formulario para agendar citas -->
      <li>
        <router-link to="/schedule" class="link">
          <ClipboardDocumentListIcon class="icon" />
          <span>Agendar</span>
        </router-link>
      </li>
    </ul>
  </nav>
</aside>
</template>

<style scoped>
.sidebar {
  width:220px;
  background: #f7f7f8;
  padding:20px 12px;
  border-right: 1px solid rgba(16,24,40,0.04);
  height: 100vh;
  box-sizing: border-box;
}
ul {
  list-style:none;
  padding:0;
  margin:0;
}
.link {
  display:flex;
  gap:10px;
  align-items:center;
  padding:10px 12px;
  border-radius:8px;
  color:#374151;
  text-decoration:none;
  font-weight:600;
}
.link:hover {
  background: rgba(14,165,233,0.08);
  color: #0ea5e9;
}
.icon {
  width: 20px;
  height: 20px;
}
</style>
