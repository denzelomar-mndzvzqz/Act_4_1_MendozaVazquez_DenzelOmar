<template>
<header class="navbar">
  <div class="nav-left">
    <span class="brand">Dashboard</span>
  </div>
  <div class="nav-center">
    <span class="welcome">Bienvenido User Name</span>
  </div>
  <div class="nav-right">
    <div class="avatar">U</div>
  </div>
</header>
</template>

<script setup>
</script>

<style scoped>
.navbar{
display:flex;
align-items:center;
justify-content:space-between;
background: linear-gradient(90deg,#0d6efd,#1e90ff);
color:white;
padding:12px 20px;
box-shadow: 0 2px 6px rgba(16,24,40,0.08);
}
.brand {
display:inline-flex;
align-items:center;
gap:8px;
font-weight:700;
}
.welcome {
font-weight:700;
font-size:18px;
}
.avatar{
width:36px;
height:36px;
border-radius:50%;
background: rgba(255,255,255,0.18);
display:flex;
align-items:center;
justify-content:center;
font-weight:700;
}
.nav-center {
flex:1;
text-align:center;
}
</style>
