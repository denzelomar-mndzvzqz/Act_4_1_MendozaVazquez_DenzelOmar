<template>
<div v-if="open" class="overlay">
  <div class="modal">
    <slot />
  </div>
</div>
</template>

<script setup>
defineProps({ open: Boolean })
</script>

<style scoped>
.overlay {
position: fixed;
inset: 0;
background: rgba(0,0,0,0.4);
display: flex;
align-items: center;
justify-content: center;
}
.modal {
background: white;
padding: 20px;
border-radius: 8px;
width: 400px;
}
</style>
