<template>
  <AppPage>
    <section class="page-inner">
      <div class="left-meta">
        <!-- opcional: mini tarjeta con título -->
        <div class="header">
          <h2>Sistema de tutorías</h2>
        </div>

        <SubjectSelect />
      </div>

      <div class="right-space"></div>
    </section>
  </AppPage>
</template>

<script setup>
import AppPage from '../components/layout/AppPage.vue';
import SubjectSelect from '../components/dashboard/SubjectSelect.vue';
import BaseCard from '../components/base/BaseCard.vue';

// ruta local a la imagen
const figmaPath = '/mnt/data/Captura de pantalla 2025-11-24 195922.png';
</script>

<style scoped>
.page-inner {
  display: flex;
  gap: 28px;
  align-items: flex-start;
  padding: 24px;
}

/* izquierda: contenido principal */
.left-meta {
  flex: 0 0 520px;
}

/* derecha: área libre */
.right-space {
  flex: 1;
  min-height: 320px;
  display: flex;
  flex-direction: column;
}

/* header */
.header h2 {
  margin: 0 0 8px 0;
  font-size: 20px;
  color: #111827;
}

/* referencia */
.reference-card {
  max-width: 640px;
}
.hint {
  margin: 0 0 8px 0;
  color: #6b7280;
  font-size: 13px;
}
.ref-img {
  width: 100%;
  border-radius: 8px;
  border: 1px solid rgba(0, 0, 0, 0.04);
}
@media (max-width: 900px) {
  .page-inner {
    flex-direction: column;
  }
  .left-meta {
    width: 100%;
  }
}
</style>
