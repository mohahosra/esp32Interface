<!-- src/App.vue -->
<template>
  <div class="p-8 max-w-md mx-auto bg-white dark:bg-black rounded-xl shadow-md">
    <h1 class="text-2xl font-bold text-blue-600 mb-4">ESP32 Dashboard</h1>
    <p class="text-3xl text-blue-700">
      Tailwind CSS is working! This text is styled with utility classes. so
      don't think this is a famous library.
    </p>
    <button
      class="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-700"
    >
      Test Button
    </button>
  </div>
</template>

<script setup>
// This is the Composition API's script setup syntax
// It's a simpler way to write Vue components
console.log("Dashboard component loaded");
</script>
