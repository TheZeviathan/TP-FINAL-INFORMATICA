
document.addEventListener("DOMContentLoaded", function () {

  // ==========================================
  // INICIO: FORMULARIO DE CONTACTO
  // ==========================================
  // Esta sección obtiene los elementos necesarios para validar y enviar
  // los datos escritos por el usuario. El formulario se comunica con
  // Formspree mediante una petición HTTP cuando todos los datos son válidos.

  // ==========================================
  // FORMULARIO DE CONTACTO
  // ==========================================

  // Referencia al elemento <form>. Contiene los campos que luego se envían.
  var form = document.getElementById("contactForm");

  // Área visual donde se muestran mensajes de validación, envío o error.
  var estadoFormulario =
    document.getElementById("estadoFormulario");

  // Botón que se desactiva temporalmente mientras se realiza el envío.
  var botonEnviar =
    document.getElementById("botonEnviar");

  // Dirección del endpoint de Formspree que recibirá los datos del formulario.
  var FORM_ENDPOINT = "https://formspree.io/f/xoewdjep";
  
  // URL administrativa para consultar los envíos realizados desde este formulario:
  // http://formspree.io/forms/xoewdjep/submissions


  // ==========================================
  // FUNCIÓN PARA MOSTRAR MENSAJES
  // ==========================================

  // Cambia el texto y el estilo del área de estado.
  // - "error": muestra una alerta roja.
  // - "exito": muestra una alerta verde.
  // - cualquier otro valor: muestra una alerta azul/informativa.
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
  // FIN: FUNCIÓN PARA MOSTRAR MENSAJES
  // ==========================================








  // ==========================================
  // VALIDACIÓN Y ENVÍO DEL FORMULARIO
  // ==========================================

  // Solo se agrega el proceso de envío si el formulario existe en la página.
  if (form) {

    // El evento "submit" se ejecuta al enviar el formulario.
    // async permite esperar la respuesta de fetch sin bloquear el resto del código.
    form.addEventListener("submit", async function (e) {

      // Impide que el navegador recargue la página al enviar.
      e.preventDefault();

      // Obtener los valores escritos y eliminar espacios sobrantes al principio
      // y al final mediante trim().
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

      // Si cualquiera de los cuatro campos quedó vacío, se detiene el envío.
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

      // Esta expresión regular permite letras, acentos, espacios, apóstrofes
      // y guiones. No permite números ni otros caracteres especiales.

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

      // Verifica que el email tenga texto, el símbolo @, un dominio y
      // una terminación de al menos dos letras.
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

      // Permite números, espacios, paréntesis, guiones y el signo +.
      // Después elimina todos esos símbolos para comprobar solo los dígitos.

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

      // Comprueba si el endpoint todavía contiene el ejemplo del formulario.
      // Mientras no se haya configurado correctamente, no realiza el envío.
      if (FORM_ENDPOINT.includes("https://formspree.io/f/xoewdjep")) {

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

        // Desactivar el botón evita que el usuario envíe varias veces seguidas.
        botonEnviar.disabled = true;

        botonEnviar.textContent = "Enviando...";

        mostrarEstado(
          "Estamos enviando tu mensaje...",
          "info"
        );


        // FormData reúne automáticamente los datos de todos los campos del form.
        var datosFormulario = new FormData(form);


        // fetch realiza la petición POST al servicio externo.
        var respuesta = await fetch(FORM_ENDPOINT, {

          method: "POST",

          body: datosFormulario,

          headers: {
            "Accept": "application/json"
          }

        });


        // respuesta.ok será false si el servidor devuelve un error HTTP.
        if (!respuesta.ok) {

          throw new Error(
            "No se pudo enviar el mensaje. Intentá nuevamente."
          );

        }


        // Convierte el cuerpo de la respuesta en un objeto JavaScript.
        var resultado = await respuesta.json();


        // Formspree puede devolver un objeto "errors" si rechaza los datos.
        if (resultado.errors) {

          throw new Error(
            "El servicio no pudo procesar el formulario."
          );

        }


        // ==========================================
        // ENVÍO EXITOSO
        // ==========================================

        // Informa al usuario que el envío fue aceptado y limpia los campos.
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

        // Registra el error técnico en la consola y muestra un mensaje simple
        // al usuario. Si el objeto error no tiene mensaje, usa el texto alternativo.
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

        // finally se ejecuta tanto si el envío fue exitoso como si produjo error.
        // Reactiva el botón y devuelve su texto original.
        botonEnviar.disabled = false;

        botonEnviar.textContent = "Enviar";

      }

    });

  }

  // ==========================================
  // FIN: VALIDACIÓN Y ENVÍO DEL FORMULARIO
  // ==========================================


  // ==========================================
  // MAPA CON LEAFLET Y API NOMINATIM
  // ==========================================

  // Esta función busca las coordenadas de la dirección mediante Nominatim,
  // crea un mapa con Leaflet y agrega un marcador en la ubicación encontrada.
  async function cargarMapa() {

    var contenedorMapa =
      document.getElementById("mapa");

    var estadoMapa =
      document.getElementById("estadoMapa");


    // Comprueba que existan los elementos HTML necesarios antes de continuar.
    if (!contenedorMapa || !estadoMapa) {

      return;

    }


    // Los navegadores pueden restringir recursos externos cuando el archivo
    // HTML se abre directamente con el protocolo file://.
    if (window.location.protocol === "file:") {

      estadoMapa.textContent =
        "Para visualizar el mapa, abrí el sitio utilizando Live Server o desde su página publicada.";

      return;

    }


    // Leaflet se carga desde un CDN; si no está disponible, se informa el problema.
    if (typeof L === "undefined") {

      estadoMapa.textContent =
        "No se pudo cargar la biblioteca del mapa.";

      return;

    }


    // Texto que Nominatim utilizará para buscar la ubicación.
    var direccion =
      "Camargo 814, Ciudad Autónoma de Buenos Aires, Argentina";


    // encodeURIComponent convierte espacios y caracteres especiales para que
    // puedan formar parte de una URL sin romper su estructura.
    var url =
      "https://nominatim.openstreetmap.org/search?q=" +
      encodeURIComponent(direccion) +
      "&format=jsonv2&limit=1&countrycodes=ar";


    try {

      // Actualiza el estado mientras la petición a la API está en curso.
      estadoMapa.textContent =
        "Buscando ubicación...";


      // Realiza la consulta HTTP a Nominatim.
      var respuesta = await fetch(url);


      // Comprueba si la API respondió correctamente.
      if (!respuesta.ok) {

        throw new Error(
          "Error al consultar el servicio de ubicación."
        );

      }


      // Convierte los datos recibidos desde texto JSON a un objeto JavaScript.
      var datos = await respuesta.json();


      // Verifica que la búsqueda haya devuelto al menos una ubicación.
      if (!datos || datos.length === 0) {

        throw new Error(
          "No se encontró la dirección indicada."
        );

      }


      // Extrae las coordenadas geográficas de la primera coincidencia.
      var latitud =
        parseFloat(datos[0].lat);

      var longitud =
        parseFloat(datos[0].lon);


      // Number.isFinite descarta coordenadas que no sean números válidos.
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

      // Crea el mapa dentro del elemento con id "mapa", centrado en las
      // coordenadas obtenidas y con un nivel de zoom 17.
      var mapa = L.map("mapa").setView(
        [latitud, longitud],
        17
      );


      // ==========================================
      // AGREGAR CAPA CARTOGRÁFICA
      // ==========================================

      // tileLayer descarga las imágenes de la zona del mapa y las muestra
      // dentro del contenedor. addTo(mapa) incorpora esa capa al mapa creado.
      var capaMapa = L.tileLayer(
  "https://basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png?key=cb1_5piu_1_acce7b98010e4aef17051b5d",
  {
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, ' +
      '&copy; <a href="https://carto.com/attributions">CARTO</a>',
    maxZoom: 20
  }
).addTo(mapa);













    
      // ==========================================
      // AGREGAR MARCADOR
      // ==========================================

      // Coloca un marcador en Garbo, añade una ventana emergente y la abre.
      L.marker([latitud, longitud])

        .addTo(mapa)

        .bindPopup(
          "<strong>Garbo</strong><br>Camargo 814, Buenos Aires"
        )

        .openPopup();


      // Informa al usuario la dirección completa reconocida por la API.
      estadoMapa.textContent =
        "Ubicación encontrada: " + datos[0].display_name;


      // Recalcula las dimensiones después de renderizarse. Esto ayuda a evitar
      // zonas vacías si el contenedor cambió de tamaño.
      setTimeout(function () {

        mapa.invalidateSize();

      }, 100);


      // Detecta errores al cargar uno o varios fragmentos visuales del mapa.
      capaMapa.on("tileerror", function () {

        estadoMapa.textContent =
          "La ubicación fue encontrada, pero no se pudieron cargar algunas imágenes del mapa.";

      });


    } catch (error) {

      // ==========================================
      // MANEJO DE ERRORES DEL MAPA
      // ==========================================

      // Se registra el detalle técnico y se comunica el problema al usuario.
      console.error(
        "Error al cargar el mapa:",
        error
      );

      estadoMapa.textContent =
        "No se pudo cargar la ubicación. " + error.message;

    }

  }
  // ==========================================
  // FIN: MAPA CON LEAFLET Y API NOMINATIM
  // ==========================================

  // Ejecuta la función que carga y configura el mapa al finalizar la carga
  // inicial del documento.
  cargarMapa();

  // ==========================================
  // FIN: DOCUMENTO COMPLETAMENTE CARGADO
  // ==========================================

});
