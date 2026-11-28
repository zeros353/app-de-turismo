const NOMBRE_CACHE = "descubre-iquitos-v2";
const RECURSOS = ["actividades.html","administracion.html","artesanias.html","css/style.css","favicon.ico","favoritos.html","hospedajes.html","imagenes/actividades/excursion-amazonica.jpg","imagenes/actividades/observacion-naturaleza.jpg","imagenes/actividades/paseo-rio-amazonas.jpg","imagenes/artesanias/artesania-01-ceramica-amazonica.jpg","imagenes/artesanias/artesania-02-cestas-tejidas.jpg","imagenes/artesanias/artesania-03-colgantes-artesanales.jpg","imagenes/artesanias/artesania-04-tallados-en-madera.jpg","imagenes/artesanias/artesania-05-collares-de-semillas.jpg","imagenes/favicon.png","imagenes/hospedajes/hotel-01-amazonas-inn.jpg","imagenes/hospedajes/hotel-02-habitacion-riberenia.jpg","imagenes/hospedajes/hotel-03-selva-dorada.jpg","imagenes/hospedajes/hotel-04-tucan-amazonico.jpg","imagenes/hospedajes/hotel-05-iquitos-royal.jpg","imagenes/icon-180.png","imagenes/icon-192.png","imagenes/icon-512.png","imagenes/icon-maskable-512.png","imagenes/logo-iquitos.png","imagenes/lugares/belen.jpg","imagenes/lugares/casa-fierro.jpg","imagenes/lugares/malecon.jpg","imagenes/lugares/pacaya.jpg","imagenes/lugares/quistococha.jpg","imagenes/museos/centro-cultural.jpg","imagenes/museos/museo-amazonico.jpg","imagenes/portada.png","imagenes/restaurantes/cafeteria.jpg","imagenes/restaurantes/gastronomia-regional.jpg","imagenes/restaurantes/restaurante-amazonico.jpg","imagenes/servicios/agencia.jpg","imagenes/servicios/guia.jpg","imagenes/servicios/transporte.jpg","imagenes/usuario.png","index.html","js/script.js","login.html","lugares-turisticos.html","manifest.json","mapa.html","museos.html","offline.html","perfil.html","registro.html","restaurantes.html","transporte.html"];

self.addEventListener("install", function (evento) {
    evento.waitUntil(
        caches.open(NOMBRE_CACHE)
            .then(function (cache) { return cache.addAll(RECURSOS); })
            .then(function () { return self.skipWaiting(); })
    );
});

self.addEventListener("activate", function (evento) {
    evento.waitUntil(
        caches.keys()
            .then(function (claves) {
                return Promise.all(
                    claves
                        .filter(function (clave) { return clave !== NOMBRE_CACHE; })
                        .map(function (clave) { return caches.delete(clave); })
                );
            })
            .then(function () { return self.clients.claim(); })
    );
});

self.addEventListener("fetch", function (evento) {
    const solicitud = evento.request;

    if (solicitud.method !== "GET") return;

    const url = new URL(solicitud.url);

    if (url.origin !== self.location.origin) return;

    if (solicitud.mode === "navigate") {
        evento.respondWith(
            fetch(solicitud)
                .then(function (respuesta) {
                    if (respuesta.ok) {
                        const copia = respuesta.clone();
                        caches.open(NOMBRE_CACHE).then(function (cache) {
                            cache.put(solicitud, copia);
                        });
                    }
                    return respuesta;
                })
                .catch(function () {
                    return caches.match(solicitud).then(function (respuesta) {
                        return respuesta || caches.match("offline.html");
                    });
                })
        );
        return;
    }

    evento.respondWith(
        caches.match(solicitud).then(function (respuesta) {
            if (respuesta) return respuesta;

            return fetch(solicitud).then(function (respuesta) {
                if (respuesta.ok) {
                    const copia = respuesta.clone();
                    caches.open(NOMBRE_CACHE).then(function (cache) {
                        cache.put(solicitud, copia);
                    });
                }
                return respuesta;
            });
        })
    );
});