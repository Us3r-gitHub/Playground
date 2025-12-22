import { PGlite } from "@electric-sql/pglite";

import { live, type PGliteWithLive } from "@electric-sql/pglite/live";

export default defineNuxtPlugin(async () => {
  const pglite = new PGlite(
    "idb://my-pgdata",
    {
      extensions: {
        live,
      },
    },
  );

  return { provide: { pglite } };
});

declare module "#app" {
  interface NuxtApp {
    $pglite: PGliteWithLive;
  }
}
