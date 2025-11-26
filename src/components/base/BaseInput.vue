<template>
<input
  class="input"
  :type="type"
  :value="modelValue"
  @input="$emit('update:modelValue', $event.target.value)"
/>
</template>

<script setup>
defineProps({
modelValue: String,
type: { type: String, default: "text" }
})
</script>

<style scoped>
.input {
padding: 10px;
border-radius: 6px;
border: 1px solid #ccc;
width: 100%;
}
</style>
