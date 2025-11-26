<template>
<button class="btn">
  <slot />
</button>
</template>

<script setup>
</script>

<style scoped>
.btn {
padding: 10px 16px;
border-radius: 6px;
border: none;
cursor: pointer;
background: #3b82f6;
color: white;
font-weight: 600;
}
</style>
