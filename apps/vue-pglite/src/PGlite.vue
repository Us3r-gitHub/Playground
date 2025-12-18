<script setup lang="ts">
import { ref } from 'vue'

import { PGlite } from '@electric-sql/pglite'
import { live } from '@electric-sql/pglite/live'

const PGliteDB = await PGlite.create('idb://my-database', {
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
  INSERT INTO todo (task) VALUES ('task');
`)
todo.value = await PGliteDB.exec('SELECT * FROM todo;')
</script>

<template>
  <pre>{{ todo }}</pre>
</template>
