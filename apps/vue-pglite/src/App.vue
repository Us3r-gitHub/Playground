<script setup lang="ts">
import PGlite from './PGlite.vue';
</script>

<template>
  <Suspense>
    <PGlite />
    <template #fallback>
      <span>Loading...</span>
    </template>
  </Suspense>
</template>
