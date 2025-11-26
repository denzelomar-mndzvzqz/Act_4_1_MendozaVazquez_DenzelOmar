<template>
<div class="select-wrapper">
  <label v-if="label" class="label">{{ label }}</label>
  <select
    :value="modelValue"
    @change="$emit('update:modelValue', $event.target.value)"
    class="select"
    :aria-label="label || placeholder"
  >
    <option value="" disabled hidden>{{ placeholder }}</option>
    <option v-for="opt in options" :key="opt.value" :value="opt.value">
      {{ opt.label }}
    </option>
  </select>
</div>
</template>

<script setup>
defineProps({
modelValue: { type: [String, Number], default: "" },
placeholder: { type: String, default: "Selecciona..." },
options: { type: Array, default: () => [] },
label: { type: String, default: "" }
})
</script>

<style scoped>
.select-wrapper { display:flex; flex-direction:column; gap:6px; width: 320px; }
.label { font-size:14px; color:#374151; font-weight:600; }
.select {
padding:10px 12px;
border-radius:8px;
border:1px solid #e5e7eb;
background: white;
font-size:14px;
box-shadow: 0 1px 3px rgba(16,24,40,0.04);
appearance: none;
}
.select:focus {
outline: none;
border-color: #60a5fa;
box-shadow: 0 0 0 4px rgba(96,165,250,0.08);
}
</style>
