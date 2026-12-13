
// ==========================================
// GALERÍA GARBO
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

  // ==========================================
  // ELEMENTOS DEL DOM
  // ==========================================

  const modalElemento = document.getElementById("galleryModal");
  const imagenModal = document.getElementById("modalImg");

  const imagenesGaleria = document.querySelectorAll(".carousel-img");


  // Comprobar que los elementos existan
  if (!modalElemento || !imagenModal || imagenesGaleria.length === 0) {
    return;
  }


  // Crear instancia del modal de Bootstrap
  const modal = new bootstrap.Modal(modalElemento);


  // ==========================================
  // AMPLIAR IMÁGENES
  // ==========================================

  imagenesGaleria.forEach(function (imagen) {

    imagen.addEventListener("click", function () {

      // Copiar imagen y texto alternativo
      imagenModal.src = imagen.src;
      imagenModal.alt = imagen.alt;

      // Mostrar modal
      modal.show();

    });

  });


  // ==========================================
  // LIMPIAR MODAL AL CERRAR
  // ==========================================

  modalElemento.addEventListener("hidden.bs.modal", function () {

    imagenModal.src = "";
    imagenModal.alt = "";

  });

});
