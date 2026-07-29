document.addEventListener("DOMContentLoaded", function () {

    var aviso = document.getElementById("aviso");
    var titulo = document.getElementById("aviso-titulo");
    var texto = document.getElementById("aviso-texto");
    var formularios = document.querySelectorAll(".newsletter, .contacto");

    function mostrarAviso(mensajeTitulo, mensajeTexto) {
        if (titulo) {
            titulo.textContent = mensajeTitulo;
        }
        if (texto) {
            texto.textContent = mensajeTexto;
        }

        if (aviso && typeof bootstrap !== "undefined") {
            bootstrap.Modal.getOrCreateInstance(aviso).show();
        } else {
            alert(mensajeTitulo + " " + mensajeTexto);
        }
    }

    formularios.forEach(function (formulario) {

        formulario.addEventListener("submit", function (evento) {
            evento.preventDefault();

            var esNewsletter = formulario.classList.contains("newsletter");

            fetch(formulario.action, {
                method: "POST",
                body: new FormData(formulario)
            })
                .then(function (respuesta) {
                    return respuesta.json();
                })
                .then(function (datos) {
                    if (datos.success) {
                        formulario.reset();
                        if (esNewsletter) {
                            mostrarAviso("¡Gracias por suscribirte!",
                                "Vas a recibir nuestras novedades y contenido exclusivo en tu correo.");
                        } else {
                            mostrarAviso("¡Gracias por escribirnos!",
                                "Recibimos tu mensaje y te vamos a responder a la brevedad.");
                        }
                    } else {
                        mostrarAviso("No pudimos enviar tu mensaje",
                            "Por favor intentá de nuevo en unos minutos.");
                    }
                })
                .catch(function () {
                    mostrarAviso("No pudimos enviar tu mensaje",
                        "Revisá tu conexión a internet e intentá de nuevo.");
                });
        });

    });

    var enlaces = document.querySelectorAll(".menu .nav-link");
    var panelMenu = document.getElementById("barra");

    enlaces.forEach(function (enlace) {
        enlace.addEventListener("click", function () {

            enlaces.forEach(function (otro) {
                otro.classList.remove("active");
                otro.removeAttribute("aria-current");
            });
            enlace.classList.add("active");

            if (enlace.getAttribute("href").indexOf("#") !== -1) {
                enlace.setAttribute("aria-current", "true");
            }

            if (panelMenu && panelMenu.classList.contains("show")
                && typeof bootstrap !== "undefined") {
                bootstrap.Collapse.getOrCreateInstance(panelMenu).hide();
            }
        });
    });

    var cabecera = document.querySelector(".cabecera");
    var utilidades = document.querySelector(".utilidades");
    var subir = document.querySelector(".subir");

    function medirUtilidades() {
        if (utilidades) {
            document.documentElement.style.setProperty(
                "--alto-utilidades", utilidades.offsetHeight + "px");
        }
    }

    var estabaCompacta = false;
    var estabaVisible = false;

    function medirScroll() {
        var compacta = window.scrollY > 80;

        if (compacta !== estabaCompacta) {
            cabecera.classList.toggle("compacta", compacta);
            estabaCompacta = compacta;
        }

        if (subir) {
            var visible = window.scrollY > window.innerHeight;

            if (visible !== estabaVisible) {
                subir.classList.toggle("visible", visible);
                estabaVisible = visible;
            }
        }
    }

    if (cabecera) {
        medirUtilidades();
        medirScroll();
        window.addEventListener("scroll", medirScroll, { passive: true });
        window.addEventListener("resize", medirUtilidades);
    }

    function subirDelTodo() {
        var sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        window.scrollTo({
            top: 0,
            behavior: sinMovimiento ? "auto" : "smooth"
        });
    }

    document.querySelectorAll('a[href$="#inicio"]').forEach(function (enlace) {
        enlace.addEventListener("click", function (evento) {

            var aca = window.location.pathname.replace(/index\.html$/, "");

            if (enlace.pathname.replace(/index\.html$/, "") !== aca) {
                return;
            }

            evento.preventDefault();
            subirDelTodo();
        });
    });

});
