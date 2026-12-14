// Fait marcher l'app hors ligne : elle s'ouvre toujours depuis la copie gardée sur l'appareil,
// puis cette copie est mise à jour en arrière-plan quand il y a Internet.
const COPIE = "crpe";

// La liste des fichiers est lue dans index.html : rien à modifier ici quand on ajoute un cours.
async function actualiser() {
  const page = await fetch("./", { cache: "no-cache" });
  if (!page.ok) throw new Error("page indisponible");
  const html = await page.clone().text();
  const adresses = [...html.matchAll(/(?:src|href)="([^"#:]+)"/g)].map((m) => m[1]);
  const reponses = await Promise.all(adresses.map((a) => fetch(a, { cache: "no-cache" })));
  // Tout ou rien : on ne mélange jamais deux versions.
  if (reponses.some((r) => !r.ok)) throw new Error("fichier manquant");

  const copie = await caches.open(COPIE);
  let change = false;
  for (const [adresse, reponse] of [["./", page], ...adresses.map((a, i) => [a, reponses[i]])]) {
    const ancienne = await copie.match(adresse);
    if (!ancienne || (await ancienne.text()) !== (await reponse.clone().text())) {
      // Sans « no-cache », le navigateur garderait l'ancien fichier en mémoire après une mise à jour.
      const headers = { "Content-Type": reponse.headers.get("Content-Type"), "Cache-Control": "no-cache" };
      await copie.put(adresse, new Response(await reponse.blob(), { headers }));
      change = true;
    }
  }
  return change;
}

self.addEventListener("install", (e) => e.waitUntil(actualiser().then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

self.addEventListener("message", (e) => {
  if (e.data !== "actualiser") return;
  e.waitUntil(actualiser().then((change) => change && e.source.postMessage("nouvelle version"), () => {}));
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  const cherche = e.request.mode === "navigate" ? "./" : e.request;
  e.respondWith(caches.match(cherche, { ignoreSearch: true }).then((r) => r || fetch(e.request)));
});
