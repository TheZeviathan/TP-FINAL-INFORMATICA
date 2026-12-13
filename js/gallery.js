
// ==========================================
// GALERÍA GARBO
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

  // ==========================================
  // ELEMENTOS DEL DOM
  // ==========================================

  // Guarda el contenedor del modal que se utilizará para mostrar la imagen ampliada.
  const modalElemento = document.getElementById("galleryModal");

  // Guarda la etiqueta <img> ubicada dentro del modal.
  const imagenModal = document.getElementById("modalImg");

  // Busca todas las imágenes que tienen la clase usada por el carrusel.
  const imagenesGaleria = document.querySelectorAll(".carousel-img");


  // Cancela la ejecución si falta el modal, la imagen modal o alguna imagen de la galería.
  if (!modalElemento || !imagenModal || imagenesGaleria.length === 0) {
    return;
  }


  // Crea el objeto de Bootstrap encargado de abrir y cerrar el modal.
  const modal = new bootstrap.Modal(modalElemento);


  // ==========================================
  // AMPLIAR IMÁGENES
  // ==========================================

  // Recorre cada imagen del carrusel para asignarle su propio evento de clic.
  imagenesGaleria.forEach(function (imagen) {

    // Se ejecuta cuando el usuario hace clic sobre una imagen.
    imagen.addEventListener("click", function () {

      // Copia la dirección y el texto alternativo de la imagen seleccionada.
      imagenModal.src = imagen.src;
      imagenModal.alt = imagen.alt;

      // Abre el modal de Bootstrap con la imagen ampliada.
      modal.show();

    });

  });


  // ==========================================
  // LIMPIAR MODAL AL CERRAR
  // ==========================================

  // Se ejecuta después de que Bootstrap termina de ocultar el modal.
  modalElemento.addEventListener("hidden.bs.modal", function () {

    // Vacía la imagen y su texto alternativo para liberar la referencia anterior.
    imagenModal.src = "";
    imagenModal.alt = "";

  });

});
