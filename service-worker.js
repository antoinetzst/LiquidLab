/* =========================================================
   LIQUIDLAB — SERVICE WORKER
========================================================= */

/*
    Incrémente cette version à chaque mise à jour
    (garder la même valeur que APP_VERSION dans index.html).
*/
const APP_VERSION = "4.1.0";

const CACHE_NAME = "liquidlab-v" + APP_VERSION;

/*
    Au-delà de ce délai, on sert la version en cache
    plutôt que de laisser l'écran bloqué sur un réseau lent
    (métro, 4G faible…). La version réseau continue
    à arriver en arrière-plan et met le cache à jour.
*/
const NETWORK_TIMEOUT_MS = 3500;

/*
    Chemins relatifs "./" : compatibles GitHub Pages,
    y compris dans un sous-dossier (username.github.io/LiquidLab/).
*/
const FILES_TO_CACHE = [
    "./",
    "./index.html",
    "./manifest.webmanifest",
    "./icon-192.png",
    "./icon-512.png",
    "./apple-touch-icon.png"
];


/* =========================================================
   INSTALLATION
========================================================= */

self.addEventListener("install", event => {
    console.log(`[LiquidLab] Installation ${APP_VERSION}`);

    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(FILES_TO_CACHE))
            .then(() => self.skipWaiting())
    );
});


/* =========================================================
   ACTIVATION
========================================================= */

self.addEventListener("activate", event => {
    console.log(`[LiquidLab] Activation ${APP_VERSION}`);

    event.waitUntil(
        caches.keys()
            .then(names => Promise.all(
                names
                    /* Ne supprimer QUE les anciens caches LiquidLab. */
                    .filter(name => name.toLowerCase().startsWith("liquidlab-") && name !== CACHE_NAME)
                    .map(name => {
                        console.log("[LiquidLab] Suppression ancien cache :", name);
                        return caches.delete(name);
                    })
            ))
            .then(() => self.clients.claim())
    );
});


/* =========================================================
   FETCH — réseau d'abord, avec délai maximal
========================================================= */

function withTimeout(promise, ms) {
    return new Promise((resolve, reject) => {
        const timer = setTimeout(() => reject(new Error("timeout")), ms);
        promise.then(
            value => { clearTimeout(timer); resolve(value); },
            error => { clearTimeout(timer); reject(error); }
        );
    });
}

async function fromCache(request) {
    const isNavigation = request.mode === "navigate";

    /* ignoreSearch : « ./?tab=create » doit trouver « ./ » en cache. */
    const cached = await caches.match(request, { ignoreSearch: isNavigation });
    if (cached) return cached;

    if (isNavigation) {
        return (await caches.match("./index.html")) || (await caches.match("./"));
    }

    return null;
}

self.addEventListener("fetch", event => {
    const request = event.request;

    /* 1. Ne jamais intercepter les requêtes non-GET. */
    if (request.method !== "GET") return;

    /* 2. Ne jamais intercepter les domaines externes. */
    const url = new URL(request.url);
    if (url.origin !== self.location.origin) return;

    /* 3. Requête réseau lancée tout de suite ; mise en cache si valide. */
    const network = fetch(request).then(response => {
        if (response && response.ok && response.type === "basic") {
            const copy = response.clone();
            caches.open(CACHE_NAME)
                .then(cache => cache.put(request, copy))
                .catch(error => console.warn("[LiquidLab] Impossible de mettre en cache :", request.url, error));
        }
        return response;
    });

    /* Le service worker reste éveillé jusqu'à la fin de la mise à jour du cache. */
    event.waitUntil(network.catch(() => {}));

    event.respondWith((async () => {
        try {
            return await withTimeout(network, NETWORK_TIMEOUT_MS);
        }
        catch {
            const cached = await fromCache(request);
            if (cached) return cached;

            /* Rien en cache : on attend quand même le réseau s'il finit par répondre. */
            try {
                return await network;
            }
            catch {
                return offlineResponse();
            }
        }
    })());
});

function offlineResponse() {
    return new Response(`<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>LiquidLab hors ligne</title>
<style>
    :root { color-scheme: light dark; }
    body { margin: 0; min-height: 100vh; display: grid; place-items: center; padding: 30px; box-sizing: border-box;
           background: #f3efe9; color: #1e1b18; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; text-align: center; }
    div { max-width: 420px; }
    h1 { font-size: 26px; letter-spacing: -.5px; }
    p { color: #877d75; line-height: 1.5; }
    button { margin-top: 10px; border: 0; border-radius: 16px; padding: 14px 22px; font: inherit; font-weight: 700;
             color: white; background: linear-gradient(135deg, #ee5f1b, #ff9b3d); }
    @media (prefers-color-scheme: dark) {
        body { background: #121013; color: #f6f1ea; }
        p { color: #a0968e; }
    }
</style>
</head>
<body>
<div>
    <h1>💧 LiquidLab</h1>
    <p>Cette ressource n'est pas disponible hors ligne pour le moment.</p>
    <p>Reconnecte-toi à Internet puis réessaie.</p>
    <button onclick="location.reload()">Réessayer</button>
</div>
</body>
</html>`, {
        status: 503,
        statusText: "Service Unavailable",
        headers: { "Content-Type": "text/html; charset=utf-8" }
    });
}


/* =========================================================
   COMMUNICATION AVEC INDEX.HTML
========================================================= */

self.addEventListener("message", event => {
    if (event.data?.type === "GET_VERSION") {
        event.source?.postMessage({
            type: "APP_VERSION",
            version: APP_VERSION,
            cache: CACHE_NAME
        });
    }

    if (event.data?.type === "SKIP_WAITING") {
        self.skipWaiting();
    }
});
