<template>
  <!-- Estructura principal de la aplicación:
     Sidebar fijo + área de contenido variable -->
<div class="layout">
  <!-- Menú lateral persistente -->
  <AppSidebar />
  <!-- Barra de navegación superior -->
  <div class="content">
    <AppNavbar />
    <!-- Contenido dinámico según la vista actual -->
    <main>
      <slot />
    </main>
  </div>
</div>
</template>

<script setup>
// Importación de componentes globales de layout
import AppNavbar from './AppNavbar.vue'
import AppSidebar from './AppSidebar.vue'
</script>

<style scoped>
/* Distribuye sidebar y contenido en una sola fila */
.layout {
display: flex;
}
/* Zona principal donde se renderizan las vistas */
.content {
flex: 1;
background: #f3f4f6;
}
/* Espaciado interno estándar para todas las páginas */
main {
padding: 24px;
}
</style>
