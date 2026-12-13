
document.addEventListener("DOMContentLoaded", function () {

  // ==========================================
  // FORMULARIO DE CONTACTO
  // ==========================================

  var form = document.getElementById("contactForm");

  var estadoFormulario =
    document.getElementById("estadoFormulario");

  var botonEnviar =
    document.getElementById("botonEnviar");

  // Endpoint de Formspree
  var FORM_ENDPOINT = "https://formspree.io/f/xoewdjep";
  
  //http://formspree.io/forms/xoewdjep/submissions


  // ==========================================
  // FUNCIÓN PARA MOSTRAR MENSAJES
  // ==========================================

  function mostrarEstado(mensaje, tipo) {

    estadoFormulario.textContent = mensaje;

    estadoFormulario.className = "alert mt-3";

    if (tipo === "error") {

      estadoFormulario.classList.add("alert-danger");

    } else if (tipo === "exito") {

      estadoFormulario.classList.add("alert-success");

    } else {

      estadoFormulario.classList.add("alert-info");

    }

  }


  // ==========================================
  // VALIDACIÓN Y ENVÍO DEL FORMULARIO
  // ==========================================

  if (form) {

    form.addEventListener("submit", async function (e) {

      e.preventDefault();

      // Obtener los valores
      var nombre =
        document.getElementById("nombre").value.trim();

      var email =
        document.getElementById("email").value.trim();

      var telefono =
        document.getElementById("telefono").value.trim();

      var mensaje =
        document.getElementById("mensaje").value.trim();


      // Limpiar mensaje anterior
      estadoFormulario.className = "alert d-none mt-3";
      estadoFormulario.textContent = "";


      // ==========================================
      // COMPROBAR CAMPOS VACÍOS
      // ==========================================

      if (
        nombre === "" ||
        email === "" ||
        telefono === "" ||
        mensaje === ""
      ) {

        mostrarEstado(
          "Todos los campos deben completarse.",
          "error"
        );

        return;

      }


      // ==========================================
      // VALIDAR NOMBRE
      // ==========================================

      // Permite letras, acentos, espacios,
      // apóstrofes y guiones.
      // No permite números.

      var expresionNombre =
        /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ\s'-]+$/;

      if (!expresionNombre.test(nombre)) {

        mostrarEstado(
          "El nombre no debe contener números ni caracteres especiales.",
          "error"
        );

        return;

      }


      // ==========================================
      // VALIDAR EMAIL
      // ==========================================

      var expresionEmail =
        /^[^@\s]+@[^@\s]+\.[a-zA-Z]{2,}$/;

      if (!expresionEmail.test(email)) {

        mostrarEstado(
          "Ingresá una dirección de email válida.",
          "error"
        );

        return;

      }


      // ==========================================
      // VALIDAR TELÉFONO
      // ==========================================

      // Permite números, espacios, paréntesis,
      // guiones y el signo +.

      var telefonoLimpio =
        telefono.replace(/[\s()+-]/g, "");

      if (!/^\d{8,15}$/.test(telefonoLimpio)) {

        mostrarEstado(
          "Ingresá un teléfono válido con entre 8 y 15 dígitos.",
          "error"
        );

        return;

      }


      // ==========================================
      // COMPROBAR FORMSPREE
      // ==========================================

      if (FORM_ENDPOINT.includes("TU_ID")) {

        mostrarEstado(
          "El formulario todavía no está conectado al servicio de envío.",
          "error"
        );

        return;

      }


      // ==========================================
      // ENVÍO REAL CON FORMSPREE
      // ==========================================

      try {

        // Desactivar botón durante el envío
        botonEnviar.disabled = true;

        botonEnviar.textContent = "Enviando...";

        mostrarEstado(
          "Estamos enviando tu mensaje...",
          "info"
        );


        // Preparar los datos
        var datosFormulario = new FormData(form);


        // Enviar mediante fetch
        var respuesta = await fetch(FORM_ENDPOINT, {

          method: "POST",

          body: datosFormulario,

          headers: {
            "Accept": "application/json"
          }

        });


        // Comprobar respuesta
        if (!respuesta.ok) {

          throw new Error(
            "No se pudo enviar el mensaje. Intentá nuevamente."
          );

        }


        // Procesar respuesta JSON
        var resultado = await respuesta.json();


        if (resultado.errors) {

          throw new Error(
            "El servicio no pudo procesar el formulario."
          );

        }


        // ==========================================
        // ENVÍO EXITOSO
        // ==========================================

        mostrarEstado(
          "¡Tu mensaje fue enviado correctamente! Gracias por contactarte con Garbo.",
          "exito"
        );

        // Limpiar campos después del envío exitoso
        form.reset();


      } catch (error) {

        // ==========================================
        // MANEJO DE ERRORES
        // ==========================================

        console.error(
          "Error al enviar el formulario:",
          error
        );

        mostrarEstado(
          error.message ||
          "Ocurrió un error al enviar el mensaje. Intentá nuevamente.",
          "error"
        );


      } finally {

        // Reactivar botón
        botonEnviar.disabled = false;

        botonEnviar.textContent = "Enviar";

      }

    });

  }


  // ==========================================
  // MAPA CON LEAFLET Y API NOMINATIM
  // ==========================================

  async function cargarMapa() {

    var contenedorMapa =
      document.getElementById("mapa");

    var estadoMapa =
      document.getElementById("estadoMapa");


    // Comprobar que existan los elementos
    if (!contenedorMapa || !estadoMapa) {

      return;

    }


    // Comprobar cómo se abrió la página
    if (window.location.protocol === "file:") {

      estadoMapa.textContent =
        "Para visualizar el mapa, abrí el sitio utilizando Live Server o desde su página publicada.";

      return;

    }


    // Comprobar que Leaflet esté cargado
    if (typeof L === "undefined") {

      estadoMapa.textContent =
        "No se pudo cargar la biblioteca del mapa.";

      return;

    }


    // Dirección de Garbo
    var direccion =
      "Camargo 814, Ciudad Autónoma de Buenos Aires, Argentina";


    // Construir URL de consulta a Nominatim
    var url =
      "https://nominatim.openstreetmap.org/search?q=" +
      encodeURIComponent(direccion) +
      "&format=jsonv2&limit=1&countrycodes=ar";


    try {

      estadoMapa.textContent =
        "Buscando ubicación...";


      // Consultar API
      var respuesta = await fetch(url);


      // Comprobar respuesta HTTP
      if (!respuesta.ok) {

        throw new Error(
          "Error al consultar el servicio de ubicación."
        );

      }


      // Convertir respuesta a JSON
      var datos = await respuesta.json();


      // Comprobar resultados
      if (!datos || datos.length === 0) {

        throw new Error(
          "No se encontró la dirección indicada."
        );

      }


      // Obtener coordenadas
      var latitud =
        parseFloat(datos[0].lat);

      var longitud =
        parseFloat(datos[0].lon);


      // Validar coordenadas
      if (
        !Number.isFinite(latitud) ||
        !Number.isFinite(longitud)
      ) {

        throw new Error(
          "La ubicación recibida no contiene coordenadas válidas."
        );

      }


      // ==========================================
      // CREAR MAPA
      // ==========================================

      var mapa = L.map("mapa").setView(
        [latitud, longitud],
        17
      );


      // ==========================================
      // AGREGAR CAPA CARTOGRÁFICA
      // ==========================================

      var capaMapa = L.tileLayer(
        "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",
        {

          attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',

          subdomains: "abcd",

          maxZoom: 20

        }
      );

      capaMapa.addTo(mapa);


      // ==========================================
      // AGREGAR MARCADOR
      // ==========================================

      L.marker([latitud, longitud])

        .addTo(mapa)

        .bindPopup(
          "<strong>Garbo</strong><br>Camargo 814, Buenos Aires"
        )

        .openPopup();


      // Informar ubicación encontrada
      estadoMapa.textContent =
        "Ubicación encontrada: " + datos[0].display_name;


      // Ajustar tamaño del mapa
      setTimeout(function () {

        mapa.invalidateSize();

      }, 100);


      // Detectar errores en las imágenes del mapa
      capaMapa.on("tileerror", function () {

        estadoMapa.textContent =
          "La ubicación fue encontrada, pero no se pudieron cargar algunas imágenes del mapa.";

      });


    } catch (error) {

      // ==========================================
      // MANEJO DE ERRORES DEL MAPA
      // ==========================================

      console.error(
        "Error al cargar el mapa:",
        error
      );

      estadoMapa.textContent =
        "No se pudo cargar la ubicación. " + error.message;

    }

  }


  // Ejecutar mapa
  cargarMapa();

});
