<script setup lang="ts">
import { providePGlite, useLiveQuery } from '@electric-sql/pglite-vue';

const { $pglite: db } = useNuxtApp()

providePGlite(db)
</script>

<template>
  <div>
    <Pglite />
  </div>
</template>