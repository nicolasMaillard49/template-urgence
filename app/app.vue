<template>
  <div class="bg-[#0F0F0F] min-h-screen font-sans">
    <NuxtPage />
  </div>
</template>

<style>
* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  background-color: #0F0F0F;
  color: #ffffff;
  font-family: 'Inter', system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
}

/* Focus visible for accessibility */
:focus-visible {
  outline: 3px solid #FBBF24;
  outline-offset: 2px;
  border-radius: 4px;
}
</style>
