
/* =========================================
   DESCUBRE IQUITOS - JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // FUNCIÓN PARA MOSTRAR MENSAJES
    // =====================================

    function mostrarMensaje(contenedor, mensaje) {
        let aviso = contenedor.querySelector(".mensaje-web");

        if (!aviso) {
            aviso = document.createElement("div");
            aviso.className = "mensaje-web";
            contenedor.prepend(aviso);
        }

        aviso.textContent = mensaje;
    }

    // =====================================
    // DESCRIPCIONES EMERGENTES DE IMÁGENES
    // =====================================

    function crearTooltipsImagenes(root) {

        const imagenes = (root || document).querySelectorAll("img");

        imagenes.forEach(function (imagen) {

            if (imagen.closest(".imagen-tooltip-contenedor")) return;

            const descripcion =
                imagen.dataset.descripcion ||
                imagen.alt ||
                "Imagen del sitio";

            const contenedor = document.createElement("span");
            contenedor.className = "imagen-tooltip-contenedor";
            contenedor.tabIndex = 0;
            contenedor.setAttribute("aria-label", descripcion);

            imagen.parentNode.insertBefore(contenedor, imagen);
            contenedor.appendChild(imagen);

            const texto = document.createElement("span");
            texto.className = "imagen-tooltip-texto";
            texto.setAttribute("role", "tooltip");
            texto.textContent = descripcion;

            contenedor.appendChild(texto);
        });
    }

    crearTooltipsImagenes();

    // =====================================
    // BUSCADOR DE LA PÁGINA PRINCIPAL
    // =====================================

    const btnBuscar = document.getElementById("btnBuscar");

    if (btnBuscar) {
        btnBuscar.addEventListener("click", function () {

            const texto = document.getElementById("busqueda").value.trim();
            const categoria = document.getElementById("categoria").value;

            const paginas = {
                hospedajes: "hospedajes.html",
                artesanias: "artesanias.html",
                museos: "museos.html",
                lugares: "lugares-turisticos.html",
                restaurantes: "restaurantes.html",
                actividades: "actividades.html"
            };

            let destino = paginas[categoria];

            if (!destino) {
                destino = "lugares-turisticos.html";
            }

            const parametros = new URLSearchParams();

            if (texto) {
                parametros.set("buscar", texto);
            }

            window.location.href = destino + "?" + parametros.toString();
        });
    }

    // =====================================
    // BUSCADOR Y FILTROS DE CATEGORÍAS
    // =====================================

    const filtros = document.querySelector(".filtros");

    if (filtros) {

        const campoBusqueda = filtros.querySelector('input[type="search"]');
        const selectores = filtros.querySelectorAll("select");
        const contenedor = document.querySelector(".contenedor-tarjetas");

        const valoresOrden = [
            "mejor valorados",
            "menor precio",
            "mayor precio",
            "más populares"
        ];

        const parametros = new URLSearchParams(window.location.search);
        const busquedaInicial = parametros.get("buscar");

        if (campoBusqueda && busquedaInicial) {
            campoBusqueda.value = busquedaInicial;
        }

        function filtrarTarjetas() {

            if (!contenedor) return;

            const tarjetas = contenedor.querySelectorAll(".tarjeta");

            const texto = campoBusqueda
                ? campoBusqueda.value.toLowerCase().trim()
                : "";

            let visibles = 0;

            tarjetas.forEach(function (tarjeta) {

                const contenido = tarjeta.textContent.toLowerCase();

                const coincideTexto = contenido.includes(texto);

                let coincideSelectores = true;

                selectores.forEach(function (selector) {

                    const valor = selector.value.toLowerCase();

                    // El selector de orden no debe filtrar las tarjetas.
                    if (
                        valor &&
                        !valoresOrden.includes(valor) &&
                        !contenido.includes(valor)
                    ) {
                        coincideSelectores = false;
                    }

                });

                const mostrar = coincideTexto && coincideSelectores;

                tarjeta.classList.toggle("oculto", !mostrar);

                if (mostrar) {
                    visibles++;
                }
            });

            let mensaje = contenedor.querySelector(".sin-resultados");

            if (visibles === 0) {

                if (!mensaje) {
                    mensaje = document.createElement("p");
                    mensaje.className = "sin-resultados";
                    mensaje.textContent = "No se encontraron resultados.";
                    contenedor.appendChild(mensaje);
                }

            } else if (mensaje) {
                mensaje.remove();
            }
        }

        if (campoBusqueda) {
            campoBusqueda.addEventListener("input", filtrarTarjetas);
        }

        selectores.forEach(function (selector) {
            selector.addEventListener("change", filtrarTarjetas);
        });

        // Ordenar tarjetas por precio o valoración.
        selectores.forEach(function (selector) {

            selector.addEventListener("change", function () {

                if (!contenedor) return;

                const valor = selector.value.toLowerCase();

                if (valoresOrden.includes(valor)) {

                    const tarjetas = Array.from(
                        contenedor.querySelectorAll(".tarjeta")
                    );

                    tarjetas.sort(function (a, b) {

                        const textoA = a.textContent;
                        const textoB = b.textContent;

                        if (valor === "mejor valorados") {

                            const notaA = parseFloat(
                                textoA.match(/(\d+(?:\.\d+)?)\s*\/\s*5/)?.[1] || 0
                            );

                            const notaB = parseFloat(
                                textoB.match(/(\d+(?:\.\d+)?)\s*\/\s*5/)?.[1] || 0
                            );

                            return notaB - notaA;
                        }

                        const precioA = parseFloat(
                            textoA.match(/S\/\s*(\d+(?:\.\d+)?)/)?.[1] || 0
                        );

                        const precioB = parseFloat(
                            textoB.match(/S\/\s*(\d+(?:\.\d+)?)/)?.[1] || 0
                        );

                        if (valor === "menor precio") {
                            return precioA - precioB;
                        }

                        if (valor === "mayor precio") {
                            return precioB - precioA;
                        }

                        return 0;
                    });

                    tarjetas.forEach(function (tarjeta) {
                        contenedor.appendChild(tarjeta);
                    });

                }
            });
        });

        filtrarTarjetas();
    }

    // =====================================
    // FORMULARIO DE REGISTRO
    // =====================================

    const formularioRegistro = document.getElementById("form-registro");

    if (formularioRegistro) {

        formularioRegistro.addEventListener("submit", function (evento) {

            evento.preventDefault();

            const nombre = document.getElementById("nombre").value.trim();
            const email = document.getElementById("email").value.trim();
            const password = document.getElementById("password").value;
            const confirmar = document.getElementById("confirmar").value;

            if (!nombre || !email || !password || !confirmar) {
                alert("Completa todos los campos obligatorios.");
                return;
            }

            if (password.length < 8) {
                alert("La contraseña debe tener al menos 8 caracteres.");
                return;
            }

            if (password !== confirmar) {
                alert("Las contraseñas no coinciden.");
                return;
            }

            alert(
                "¡Formulario validado correctamente!\n\n" +
                "El registro real estará disponible cuando conectemos Supabase."
            );

            // No guardamos contraseñas en el navegador.
        });
    }

    // =====================================
    // FORMULARIO DE INICIO DE SESIÓN
    // =====================================

    const formularioLogin = document.getElementById("form-login");

    if (formularioLogin) {

        formularioLogin.addEventListener("submit", function (evento) {

            evento.preventDefault();

            const correo = document.getElementById("correo").value.trim();
            const password = document.getElementById("contrasena").value;

            if (!correo || !password) {
                alert("Debes completar todos los campos.");
                return;
            }

            alert(
                "El formulario está funcionando correctamente.\n\n" +
                "Para iniciar sesión con una cuenta real necesitamos conectar Supabase."
            );

        });
    }

    // =====================================
    // FORMULARIO DE PERFIL
    // =====================================

    const formularioPerfil = document.getElementById("form-perfil");

    if (formularioPerfil) {

        formularioPerfil.addEventListener("submit", function (evento) {

            evento.preventDefault();

            const nombre = document.getElementById("perfil-nombre").value.trim();
            const correo = document.getElementById("perfil-correo").value.trim();
            const pais = document.getElementById("perfil-pais").value.trim();

            if (!nombre || !correo) {
                alert("El nombre y el correo son obligatorios.");
                return;
            }

            const datos = document.querySelector(".datos-usuario");

            if (datos) {
                datos.querySelector("h3").textContent = nombre;

                const parrafos = datos.querySelectorAll("p");

                if (parrafos[0]) {
                    parrafos[0].textContent = correo;
                }

                if (parrafos[1]) {
                    parrafos[1].textContent = "País: " + pais;
                }
            }

            alert("Los cambios se han actualizado en esta página.");
        });
    }

    // =====================================
    // PANEL DE ADMINISTRACIÓN
    // =====================================

    const formularioEstablecimiento =
        document.getElementById("form-establecimiento");

    if (formularioEstablecimiento) {

        const lista = document.getElementById("lista-establecimientos");

        let totalEstablecimientos = 0;

        formularioEstablecimiento.addEventListener("submit", function (evento) {

            evento.preventDefault();

            const nombre = document.getElementById(
                "establecimiento-nombre"
            ).value.trim();

            const categoria = document.getElementById(
                "establecimiento-categoria"
            ).value;

            const descripcion = document.getElementById(
                "establecimiento-descripcion"
            ).value.trim();

            const direccion = document.getElementById(
                "establecimiento-direccion"
            ).value.trim();

            const precio = document.getElementById(
                "establecimiento-precio"
            ).value;

            const archivo = document.getElementById(
                "establecimiento-imagen"
            ).files[0];

            if (!nombre || !categoria || !descripcion) {
                alert("Completa los campos obligatorios.");
                return;
            }

            const tarjeta = document.createElement("article");
            tarjeta.className = "tarjeta";

            if (archivo) {

                if (!archivo.type.startsWith("image/")) {
                    alert("Selecciona un archivo de imagen válido.");
                    return;
                }

                const imagen = document.createElement("img");

                imagen.src = URL.createObjectURL(archivo);
                imagen.alt = nombre;

                tarjeta.appendChild(imagen);
            }

            const titulo = document.createElement("h3");
            titulo.textContent = nombre;

            const textoDescripcion = document.createElement("p");
            textoDescripcion.textContent = descripcion;

            const textoCategoria = document.createElement("p");
            textoCategoria.textContent = "Categoría: " + categoria;

            tarjeta.appendChild(titulo);
            tarjeta.appendChild(textoDescripcion);
            tarjeta.appendChild(textoCategoria);

            if (direccion) {
                const textoDireccion = document.createElement("p");
                textoDireccion.textContent = "Dirección: " + direccion;
                tarjeta.appendChild(textoDireccion);
            }

            if (precio !== "") {
                const textoPrecio = document.createElement("p");
                textoPrecio.textContent = "Precio: S/ " + precio;
                tarjeta.appendChild(textoPrecio);
            }

            if (lista.querySelector("p")) {
                lista.innerHTML = "";
            }

            lista.appendChild(tarjeta);
            crearTooltipsImagenes(lista);

            totalEstablecimientos++;

            document.getElementById(
                "total-establecimientos"
            ).textContent = totalEstablecimientos;

            formularioEstablecimiento.reset();

            alert(
                "Establecimiento agregado a la vista de administración.\n\n" +
                "Para guardarlo permanentemente necesitaremos la base de datos."
            );
        });
    }

    // =====================================
    // MAPA DE IQUITOS
    // =====================================

    const mapa = document.getElementById("mapa");

    if (mapa) {

        const iframe = document.createElement("iframe");

        iframe.src =
            "https://www.openstreetmap.org/export/embed.html?bbox=-73.30%2C-3.85%2C-73.15%2C-3.68&layer=mapnik";

        iframe.title = "Mapa de Iquitos, Loreto";

        iframe.loading = "lazy";

        iframe.referrerPolicy = "no-referrer-when-downgrade";

        mapa.innerHTML = "";
        mapa.appendChild(iframe);
    }

    // =====================================
    // INSTALACIÓN DE LA PWA
    // =====================================

    const esStandalone =
        window.matchMedia("(display-mode: standalone)").matches ||
        navigator.standalone === true;

    let eventoInstalacion = null;
    let bannerInstalacion = null;

    function ocultarBannerInstalacion() {
        if (bannerInstalacion) {
            bannerInstalacion.classList.add("oculto");
        }
    }

    function crearBannerInstalacion() {
        if (bannerInstalacion) return;

        bannerInstalacion = document.createElement("div");
        bannerInstalacion.className = "banner-instalacion oculto";

        const texto = document.createElement("div");
        texto.innerHTML =
            "<strong>Instalar Descubre Iquitos</strong>" +
            "<span>Ten la guía siempre a mano, incluso sin conexión.</span>";

        const instrucciones = document.createElement("p");
        instrucciones.className = "instrucciones-instalacion oculto";
        texto.appendChild(instrucciones);

        const acciones = document.createElement("div");
        acciones.className = "banner-instalacion-acciones";

        const botonInstalar = document.createElement("button");
        botonInstalar.type = "button";
        botonInstalar.className = "btn-instalar";
        botonInstalar.textContent = "Instalar";
        botonInstalar.addEventListener("click", async function () {
            if (!eventoInstalacion) return;
            eventoInstalacion.prompt();
            const eleccion = await eventoInstalacion.userChoice;
            if (eleccion.outcome === "accepted") {
                ocultarBannerInstalacion();
            }
            eventoInstalacion = null;
        });

        const botonCerrar = document.createElement("button");
        botonCerrar.type = "button";
        botonCerrar.className = "btn-cerrar-instalar";
        botonCerrar.textContent = "Ahora no";
        botonCerrar.addEventListener("click", ocultarBannerInstalacion);

        acciones.appendChild(botonInstalar);
        acciones.appendChild(botonCerrar);
        bannerInstalacion.appendChild(texto);
        bannerInstalacion.appendChild(acciones);
        document.body.appendChild(bannerInstalacion);
    }

    function mostrarBannerInstalacion(conBoton) {
        crearBannerInstalacion();

        const boton = bannerInstalacion.querySelector(".btn-instalar");
        const instrucciones = bannerInstalacion.querySelector(
            ".instrucciones-instalacion"
        );

        if (conBoton && eventoInstalacion) {
            boton.classList.remove("oculto");
            instrucciones.classList.add("oculto");
        } else {
            boton.classList.add("oculto");
            instrucciones.textContent =
                "Android (Chrome): menú ⋮ → Instalar app. " +
                "iPhone (Safari): Compartir → Añadir a pantalla de inicio.";
            instrucciones.classList.remove("oculto");
        }

        bannerInstalacion.classList.remove("oculto");
    }

    if (!esStandalone) {

        const footer = document.querySelector("footer");

        if (footer) {
            const enlace = document.createElement("a");
            enlace.href = "#";
            enlace.className = "enlace-instalar";
            enlace.textContent = "Instalar app";
            enlace.addEventListener("click", function (evento) {
                evento.preventDefault();

                if (eventoInstalacion) {
                    eventoInstalacion.prompt();
                    eventoInstalacion.userChoice.then(function (eleccion) {
                        if (eleccion.outcome === "accepted") {
                            ocultarBannerInstalacion();
                        }
                        eventoInstalacion = null;
                    });
                } else {
                    mostrarBannerInstalacion(false);
                }
            });
            footer.appendChild(enlace);
        }

        window.addEventListener("beforeinstallprompt", function (evento) {
            evento.preventDefault();
            eventoInstalacion = evento;
            mostrarBannerInstalacion(true);
        });

        setTimeout(function () {
            if (!eventoInstalacion) {
                mostrarBannerInstalacion(false);
            }
        }, 2000);
    }

    // =====================================
    // SERVICE WORKER (PWA)
    // =====================================

    if ("serviceWorker" in navigator && location.protocol !== "file:") {
        window.addEventListener("load", function () {
            navigator.serviceWorker
                .register("sw.js")
                .catch(function (error) {
                    console.log("No se pudo registrar el service worker:", error);
                });
        });
    }

    // =====================================
    // MENSAJE DE BIENVENIDA
    // =====================================

    console.log("Descubre Iquitos se ha cargado correctamente.");

});
