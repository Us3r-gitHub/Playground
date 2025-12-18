<script setup lang="ts">
import { ref } from 'vue'

import PGlite from './PGlite.vue'

const showPGlite = ref(true)
</script>

<template>
  <Suspense>
    <div>
      <button @click="showPGlite = !showPGlite">
        Toggle PGlite Component
      </button>
      <hr />
      <KeepAlive>
        <PGlite v-if="showPGlite" />
      </KeepAlive>
    </div>
    <template #fallback>
      <span>Loading...</span>
    </template>
  </Suspense>
</template>