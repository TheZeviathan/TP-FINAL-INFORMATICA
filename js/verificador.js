
document.addEventListener("DOMContentLoaded", function () {

  // ==========================================
  // VALIDACIÓN DEL FORMULARIO
  // ==========================================

  var form = document.getElementById("contactForm");

  if (form) {
    form.addEventListener("submit", function (e) {

      e.preventDefault();

      var nombre = document.getElementById("nombre").value.trim();
      var email = document.getElementById("email").value.trim();
      var telefono = document.getElementById("telefono").value.trim();
      var mensaje = document.getElementById("mensaje").value.trim();

      // Validar campos vacíos
      if (
        nombre === "" ||
        email === "" ||
        telefono === "" ||
        mensaje === ""
      ) {
        alert("Todos los campos deben completarse.");
        return;
      }

      // Validar teléfono: solo números
      if (!/^[0-9]+$/.test(telefono)) {
        alert("El teléfono debe contener solo números.");
        return;
      }

      // Validar email
      if (!/^[^@]+@[^@]+\.[a-zA-Z]{2,}$/.test(email)) {
        alert("Ingrese un email válido.");
        return;
      }

      // Crear contenido del archivo
      var contenido =
        "Mensaje desde Garbo\n\n" +
        "Nombre: " + nombre + "\n" +
        "Email: " + email + "\n" +
        "Teléfono: " + telefono + "\n\n" +
        "Mensaje:\n" + mensaje;

      var blob = new Blob([contenido], {
        type: "text/plain;charset=utf-8"
      });

      var url = URL.createObjectURL(blob);
      var enlace = document.createElement("a");

      enlace.href = url;
      enlace.download = "mensaje_" + Date.now() + ".txt";

      document.body.appendChild(enlace);
      enlace.click();
      enlace.remove();

      // Liberar la URL después de iniciar la descarga
      setTimeout(function () {
        URL.revokeObjectURL(url);
      }, 1000);

      alert("Se descargó un archivo con tu mensaje. Para enviarlo realmente, hace falta conectar el formulario a un servicio de recepción.");

      form.reset();

    });
  }


  // ==========================================
  // MAPA CON LEAFLET Y API NOMINATIM
  // ==========================================

async function cargarMapa() {

  var contenedorMapa = document.getElementById("mapa");
  var estadoMapa = document.getElementById("estadoMapa");

  if (!contenedorMapa || !estadoMapa) {
    return;
  }

  // Comprobar cómo se abrió la página
  if (window.location.protocol === "file:") {
    estadoMapa.textContent =
      "Para visualizar el mapa, abrí el sitio utilizando Live Server o desde su página publicada.";

    return;
  }

    // Comprobar que Leaflet se haya cargado
    if (typeof L === "undefined") {
      estadoMapa.textContent =
        "No se pudo cargar la biblioteca del mapa.";
      return;
    }

    // Dirección de Garbo
    var direccion =
      "Camargo 814, Ciudad Autónoma de Buenos Aires, Argentina";

    // Construir la URL de consulta a Nominatim
    var url =
      "https://nominatim.openstreetmap.org/search?q=" +
      encodeURIComponent(direccion) +
      "&format=jsonv2&limit=1&countrycodes=ar";

    try {

      estadoMapa.textContent = "Buscando ubicación...";

      // Consultar la API
      var respuesta = await fetch(url);

      if (!respuesta.ok) {
        throw new Error("Error al consultar el servicio de ubicación.");
      }

      // Convertir la respuesta a JSON
      var datos = await respuesta.json();

      // Comprobar si se encontraron resultados
      if (!datos || datos.length === 0) {
        throw new Error("No se encontró la dirección indicada.");
      }

      // Obtener coordenadas
      var latitud = parseFloat(datos[0].lat);
      var longitud = parseFloat(datos[0].lon);

      if (!Number.isFinite(latitud) || !Number.isFinite(longitud)) {
        throw new Error("La ubicación recibida no contiene coordenadas válidas.");
      }

      // Crear mapa centrado en la ubicación encontrada
      var mapa = L.map("mapa").setView(
        [latitud, longitud],
        17
      );

      // Agregar las imágenes del mapa base de OpenStreetMap
      L.tileLayer(
        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
          attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
          maxZoom: 19
        }
      ).addTo(mapa);

      // Agregar marcador
      L.marker([latitud, longitud])
        .addTo(mapa)
        .bindPopup("<strong>Garbo</strong><br>Camargo 814, Buenos Aires")
        .openPopup();

      estadoMapa.textContent =
        "Ubicación encontrada: " + datos[0].display_name;

      // Ajustar el mapa por si el navegador necesita recalcular su tamaño
      setTimeout(function () {
        mapa.invalidateSize();
      }, 100);

    } catch (error) {

      console.error("Error al cargar el mapa:", error);

      estadoMapa.textContent =
        "No se pudo cargar la ubicación. " + error.message;

    }
  }

  cargarMapa();

});
