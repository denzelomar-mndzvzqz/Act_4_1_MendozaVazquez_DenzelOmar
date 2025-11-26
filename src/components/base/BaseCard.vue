<template>
<div class="card">
  <slot />
</div>
</template>

<script setup>
</script>

<style scoped>
.card{
background: white;
border-radius:10px;
padding:18px;
box-shadow: 0 6px 18px rgba(16,24,40,0.06);
border: 1px solid rgba(16,24,40,0.03);
}
</style>
