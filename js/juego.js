
// ==========================================
// TRIVIA GARBO - DERMOCOSMÉTICA
// ==========================================


// ==========================================
// BANCO DE PREGUNTAS
// ==========================================

// Array original con todas las preguntas.
// Cada objeto contiene el texto, las opciones y el índice de la respuesta correcta.
const preguntasOriginales = [

  {
    texto: "¿Cuál es el eje central del trabajo profesional en Garbo?",
    opciones: [
      "La estética decorativa",
      "La dermocosmética",
      "El maquillaje artístico"
    ],
    correcta: 1
  },

  {
    texto: "¿Qué aspecto se analiza antes de definir un tratamiento?",
    opciones: [
      "Solo el tipo de producto disponible",
      "El estado actual de la piel y antecedentes",
      "La edad del paciente únicamente"
    ],
    correcta: 1
  },

  {
    texto: "¿Qué estimula el Dermapen en la piel?",
    opciones: [
      "La producción de colágeno y elastina",
      "La pigmentación superficial",
      "La resequedad controlada"
    ],
    correcta: 0
  },

  {
    texto: "¿Qué genera la radiofrecuencia en la dermis?",
    opciones: [
      "Enfriamiento superficial",
      "Ondas electromagnéticas que producen calor controlado",
      "Vibración mecánica externa"
    ],
    correcta: 1
  },

  {
    texto: "¿Qué se prioriza por encima de cualquier resultado estético inmediato?",
    opciones: [
      "La rapidez del tratamiento",
      "La salud cutánea",
      "La tendencia del momento"
    ],
    correcta: 1
  },

  {
    texto: "¿Qué diferencia a Garbo de un espacio estético convencional?",
    opciones: [
      "Uso exclusivo de promociones",
      "Enfoque integral con diagnóstico previo y seguimiento",
      "Aplicación de tratamientos estandarizados"
    ],
    correcta: 1
  },

  {
    texto: "¿Cuál es el objetivo del peeling estacional?",
    opciones: [
      "Deshidratar la piel",
      "Estimular la renovación celular de forma controlada",
      "Cambiar el tono natural de la piel"
    ],
    correcta: 1
  },

  {
    texto: "¿Qué caracteriza la experiencia Garbo durante la sesión?",
    opciones: [
      "Procedimientos rápidos sin explicación",
      "Espacio de diálogo, información clara y acompañamiento",
      "Aplicación automática de protocolos fijos"
    ],
    correcta: 1
  },

  {
    texto: "¿Qué permite la dermoabrasión con punta de diamante?",
    opciones: [
      "Eliminar células muertas y mejorar textura",
      "Cambiar la estructura genética de la piel",
      "Eliminar arrugas profundas en una sesión"
    ],
    correcta: 0
  },

  {
    texto: "¿Qué idea resume la filosofía de Garbo?",
    opciones: [
      "La estética como lujo superficial",
      "La belleza basada en cuidado consciente y conocimiento técnico",
      "La prioridad en resultados inmediatos"
    ],
    correcta: 1
  }

];


// ==========================================
// VARIABLES DE ESTADO
// ==========================================

// Guarda las preguntas de la partida actual después de mezclarlas.
let preguntas = [];

// Almacena el nombre y los resultados obtenidos por el jugador.
let jugador3 = {
  nombre: "",
  puntos: 0,
  correctas: 0,
  incorrectas: 0
};

let indicePregunta = 0;
let juegoActivo = false;
let respuestaSeleccionada = false;


// ==========================================
// ELEMENTOS DEL DOM
// ==========================================

// Referencias a los elementos HTML que se usan para controlar la interfaz del juego.
const inputNombre3 = document.getElementById("nombre3");

const btnComenzar3 = document.getElementById("comenzar3");

const jugadorInfo = document.getElementById("jugador-info");

const preguntaContainer = document.getElementById("pregunta-container");

const preguntaTexto = document.getElementById("pregunta-texto");

const opcionesDiv = document.getElementById("opciones");

const btnSiguiente = document.getElementById("siguiente");

const resultadoDiv3 = document.getElementById("resultado3");

const contador = document.getElementById("contador");

const toggleInstrucciones = document.getElementById("toggle-instrucciones");

const instrucciones = document.getElementById("instrucciones");


// ==========================================
// MEZCLAR PREGUNTAS
// ==========================================

// Devuelve una copia mezclada sin modificar el array original de preguntas.
function mezclarArray(arr) {

  const copia = [...arr];

  for (let i = copia.length - 1; i > 0; i--) {

    const j = Math.floor(Math.random() * (i + 1));

    [copia[i], copia[j]] = [copia[j], copia[i]];

  }

  return copia;

}


// ==========================================
// ACTUALIZAR CONTADOR
// ==========================================

// Actualiza el número de pregunta y los aciertos e errores visibles.
function actualizarContador() {

  contador.textContent =
    `Pregunta ${indicePregunta + 1} de ${preguntas.length} | ` +
    `✔️ ${jugador3.correctas} | ` +
    `❌ ${jugador3.incorrectas}`;

}


// ==========================================
// MOSTRAR PREGUNTA
// ==========================================

// Obtiene la pregunta actual y genera dinámicamente sus botones de respuesta.
function mostrarPregunta() {

  const pregunta = preguntas[indicePregunta];

  preguntaTexto.textContent = pregunta.texto;

  opcionesDiv.innerHTML = "";

  respuestaSeleccionada = false;


  pregunta.opciones.forEach(function (opcion, index) {

    const boton = document.createElement("button");

    boton.type = "button";

    boton.textContent = opcion;

    boton.classList.add(
      "btn",
      "btn-outline-dark",
      "w-100",
      "opcion-juego"
    );

    boton.addEventListener("click", function () {

      seleccionarRespuesta(index);

    });

    opcionesDiv.appendChild(boton);

  });


  btnSiguiente.disabled = true;

  actualizarContador();

}


// ==========================================
// SELECCIONAR RESPUESTA
// ==========================================

// Evalúa la opción elegida, bloquea las respuestas y actualiza la puntuación.
function seleccionarRespuesta(indiceElegido) {

  if (respuestaSeleccionada) {
    return;
  }

  respuestaSeleccionada = true;

  const pregunta = preguntas[indicePregunta];

  const botones = opcionesDiv.querySelectorAll("button");


  botones.forEach(function (boton, index) {

    boton.disabled = true;

    // Marca en verde la opción correcta.
    if (index === pregunta.correcta) {

      boton.classList.remove("btn-outline-dark");

      boton.classList.add("btn-success");

    } else if (index === indiceElegido) {
      // Si la respuesta elegida fue incorrecta, la marca en rojo.

      boton.classList.remove("btn-outline-dark");

      boton.classList.add("btn-danger");

    }

  });


  // Actualizar puntuación
  if (indiceElegido === pregunta.correcta) {

    jugador3.puntos++;

    jugador3.correctas++;

  } else {

    jugador3.incorrectas++;

  }


  btnSiguiente.disabled = false;

  actualizarContador();

}


// ==========================================
// SIGUIENTE PREGUNTA
// ==========================================

// Avanza solo si el jugador ya respondió la pregunta actual.
function siguientePregunta() {

  if (!respuestaSeleccionada) {
    return;
  }

  indicePregunta++;

  if (indicePregunta < preguntas.length) {

    mostrarPregunta();

  } else {

    finDelJuego();

  }

}


// ==========================================
// MOSTRAR RESULTADO FINAL
// ==========================================

// Oculta la última pregunta y construye la pantalla con el puntaje obtenido.
function finDelJuego() {

  preguntaContainer.hidden = true;

  juegoActivo = false;

  resultadoDiv3.innerHTML = "";


  const titulo = document.createElement("h2");

  titulo.textContent = "¡Juego terminado!";


  const nombre = document.createElement("p");

  nombre.textContent = jugador3.nombre + ", tu puntaje final es:";


  const puntaje = document.createElement("h3");

  puntaje.textContent =
    jugador3.puntos + " / " + preguntas.length;


  const resumen = document.createElement("p");

  resumen.textContent =
    "Correctas: " + jugador3.correctas +
    " | Incorrectas: " + jugador3.incorrectas;


  const botonReiniciar = document.createElement("button");

  botonReiniciar.type = "button";

  botonReiniciar.textContent = "Jugar de nuevo";

  botonReiniciar.classList.add("btn", "btn-dark", "mt-3");

  botonReiniciar.addEventListener("click", reiniciar);


  resultadoDiv3.appendChild(titulo);

  resultadoDiv3.appendChild(nombre);

  resultadoDiv3.appendChild(puntaje);

  resultadoDiv3.appendChild(resumen);

  resultadoDiv3.appendChild(botonReiniciar);


  // Volver a habilitar el formulario inicial
  btnComenzar3.disabled = false;

  inputNombre3.disabled = false;

}


// ==========================================
// REINICIAR JUEGO
// ==========================================

// Restablece todos los datos y devuelve al usuario a la pantalla inicial.
function reiniciar() {

  jugador3 = {
    nombre: "",
    puntos: 0,
    correctas: 0,
    incorrectas: 0
  };

  indicePregunta = 0;

  juegoActivo = false;

  respuestaSeleccionada = false;

  preguntas = [];


  // Limpiar contenido
  resultadoDiv3.innerHTML = "";

  opcionesDiv.innerHTML = "";

  contador.textContent = "";

  preguntaTexto.textContent = "";


  // Volver a la pantalla inicial
  preguntaContainer.hidden = true;

  jugadorInfo.hidden = false;

  inputNombre3.disabled = false;

  inputNombre3.value = "";

  btnComenzar3.disabled = false;

  btnSiguiente.disabled = true;


  inputNombre3.focus();

}


// ==========================================
// COMENZAR JUEGO
// ==========================================

// Inicia una nueva partida, mezcla las preguntas y muestra la primera.
btnComenzar3.addEventListener("click", function () {

  if (juegoActivo) {
    return;
  }

  jugador3.nombre = inputNombre3.value.trim() || "Jugador";


  // Inicializar partida
  jugador3.puntos = 0;

  jugador3.correctas = 0;

  jugador3.incorrectas = 0;

  indicePregunta = 0;

  juegoActivo = true;

  respuestaSeleccionada = false;


  // Mezclar preguntas
  preguntas = mezclarArray(preguntasOriginales);


  // Cambiar pantalla
  jugadorInfo.hidden = true;

  preguntaContainer.hidden = false;

  resultadoDiv3.innerHTML = "";


  mostrarPregunta();

});


// ==========================================
// EVENTO SIGUIENTE
// ==========================================

btnSiguiente.addEventListener("click", siguientePregunta);


// ==========================================
// MOSTRAR Y OCULTAR INSTRUCCIONES
// ==========================================

// Cambia la visibilidad de las instrucciones y actualiza el texto del botón.
toggleInstrucciones.addEventListener("click", function () {

  const estaOculto = instrucciones.hidden;

  instrucciones.hidden = !estaOculto;

  toggleInstrucciones.textContent = estaOculto
    ? "Ocultar instrucciones"
    : "Ver instrucciones";

  toggleInstrucciones.setAttribute(
    "aria-expanded",
    String(estaOculto)
  );

});
