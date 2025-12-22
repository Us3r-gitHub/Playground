import { PGliteWorker } from "@electric-sql/pglite/worker";
import PGWorker from "../worker/pglite.js?worker";

import { live, type PGliteWithLive } from "@electric-sql/pglite/live";

export default defineNuxtPlugin(async () => {
  const pglite = new PGliteWorker(
    new PGWorker({
      name: "pglite-worker",
    }),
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
