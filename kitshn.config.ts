import { defineApp } from "kitshn";

// kitshn v3: a Compose app on a machine labelled "docker". The card is in the Owner room, so Cloudflare Access
// lets in only the owner, and the app needs no login of its own.
export default defineApp({
  compose: { file: "compose.yml", hostname: "dozzle.yarden-zamir.com", runsOn: ["docker"] },
  room: "Owner",
  previews: { hostname: "dozzle-pr-{pr}.yarden-zamir.com" },
});
