<script setup lang="ts">
import { onActivated, ref } from 'vue'

import { PGlite } from '@electric-sql/pglite'
import { live } from '@electric-sql/pglite/live'

const PGliteDB = await PGlite.create({
  extensions: {
    live,
  },
})

const todo = ref()
await PGliteDB.exec(`
  CREATE TABLE IF NOT EXISTS todo (
    id SERIAL PRIMARY KEY,
    task TEXT
  );
`)

onActivated(async () => {
  await PGliteDB.sql`INSERT INTO todo (task) VALUES ('task');`
  todo.value = await PGliteDB.exec('SELECT * FROM todo;')
})
</script>

<template>
  <pre>{{ todo }}</pre>
</template>
