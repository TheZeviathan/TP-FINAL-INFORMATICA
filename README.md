# Garbo – Centro Integral de Dermocosmética

## Descripción del proyecto

Garbo es un centro integral de dermocosmética. Su objetivo es ofrecer información sobre los tratamientos, comunicar la identidad del establecimiento y brindar una experiencia de navegación clara, visual e interactiva.

El sitio fue desarrollado utilizando HTML5, CSS3 y JavaScript, con Bootstrap como framework CSS y Leaflet como biblioteca JavaScript para la implementación del mapa interactivo. También incorpora servicios externos como Nominatim, para la geocodificación de direcciones, y Formspree, para gestionar el envío real de los mensajes del formulario de contacto.

## Acceso al proyecto

- **Sitio publicado:** https://thezeviathan.github.io/TP-FINAL-INFORMATICA/
- **Repositorio de GitHub:** https://github.com/TheZeviathan/TP-FINAL-INFORMATICA

## Tecnologías utilizadas

- **HTML5:** estructura y organización semántica del contenido.
- **CSS3:** diseño visual, estilos, animaciones y adaptabilidad.
- **JavaScript:** interactividad, validaciones y funcionalidades dinámicas.
- **Bootstrap 5.3.2:** framework CSS para el diseño responsive y los componentes de interfaz.
- **Bootstrap JavaScript Bundle:** comportamiento interactivo de componentes, como el menú de navegación.
- **Leaflet:** biblioteca JavaScript para la visualización del mapa interactivo.
- **Nominatim / OpenStreetMap:** servicio de geocodificación utilizado para obtener las coordenadas geográficas de una dirección.
- **CARTO:** proveedor de teselas cartográficas utilizadas en la visualización del mapa.
- **Formspree:** servicio externo que permite recibir y gestionar los mensajes enviados desde el formulario de contacto.

## Estructura del proyecto

```text
TP-FINAL-INFORMATICA/
│
├── css/
│   └── styles.css
│
├── imgs/
│   └── Imágenes e iconos del sitio
│
├── js/
│   ├── gallery.js
│   ├── juego.js
│   └── verificador.js
│
├── tratamientos/
│   ├── dermapen.html
│   ├── limpieza-profunda.html
│   ├── peeling-estacional.html
│   ├── radiofrecuencia.html
│   ├── tratamiento-capilar.html
│   └── tratamiento-corporal.html
│
├── contacto.html
├── creditos.html
├── galeria.html
├── index.html
└── juego.html
```

## Secciones del sitio

- **Inicio:** presentación institucional de Garbo, identidad, valores y tratamientos.
- **Tratamientos:** páginas individuales con información sobre los diferentes servicios.
- **Galería:** carrusel interactivo de imágenes relacionadas con la dermocosmética.
- **Juego:** actividad interactiva desarrollada con JavaScript.
- **Contacto:** información institucional, mapa de ubicación y formulario de contacto.
- **Créditos:** reconocimiento de las tecnologías y recursos utilizados.

## Funcionalidades principales

### Navegación

El sitio cuenta con una barra de navegación compartida entre sus páginas. Se utiliza Bootstrap para adaptar el menú a distintos tamaños de pantalla, facilitando la navegación tanto en dispositivos móviles como en computadoras.

### Galería

La galería presenta imágenes mediante un carrusel de Bootstrap y utiliza JavaScript para complementar su funcionamiento y gestionar la interacción con sus elementos.

### Juego

Se incorpora un juego de trivia sobre Garbo y sus tratamientos, programado en JavaScript. Su comportamiento se encuentra definido en `js/juego.js`.

La actividad permite al usuario interactuar con preguntas y respuestas relacionadas con los contenidos del sitio.

### Formulario de contacto

El formulario permite ingresar datos personales y un mensaje para comunicarse con el establecimiento.

La validación de los campos se realiza mediante JavaScript, comprobando que la información ingresada sea correcta antes de permitir el envío. Entre las verificaciones se incluyen:

- Comprobación de campos obligatorios.
- Validación del formato del correo electrónico.
- Verificación de que el nombre no incluya números y contenga caracteres permitidos.
- Validación del número de teléfono.
- Visualización de mensajes de error y confirmación para informar al usuario sobre el resultado de la operación.

Para realizar el envío se utiliza **Formspree**, un servicio externo que recibe los datos del formulario y gestiona su envío al correo electrónico configurado.

La comunicación se realiza mediante `fetch()`, utilizando una solicitud HTTP `POST` y procesando la respuesta del servicio en formato JSON. También se contemplan posibles errores mediante verificaciones de respuesta y bloques `try/catch`.

De esta manera, el formulario realiza un envío real a través de un servicio externo, sin necesidad de implementar un servidor propio.

### Mapa interactivo y API pública

La página de contacto incorpora un mapa interactivo mediante la biblioteca Leaflet y utiliza el servicio Nominatim de OpenStreetMap para obtener las coordenadas geográficas de una dirección.

La consulta se realiza utilizando `fetch()` y `async/await`. La respuesta se procesa en formato JSON y se utilizan los datos obtenidos para mostrar la ubicación mediante un marcador en el mapa.

La implementación contempla verificaciones de respuesta, validación de los resultados y manejo de errores mediante bloques `try/catch`.

El mapa utiliza teselas cartográficas de CARTO basadas en datos de OpenStreetMap, conservando las atribuciones correspondientes.

## API y servicios externos

El proyecto utiliza dos servicios externos con objetivos diferentes:

### Nominatim

- **Sitio oficial:** https://nominatim.org/
- **Función:** geocodificación de direcciones.
- **Datos obtenidos:** coordenadas geográficas correspondientes a una dirección.
- **Consulta:** se realiza una solicitud HTTP mediante `fetch()` y `async/await`.
- **Procesamiento:** la respuesta se recibe en formato JSON y se extraen los datos necesarios para obtener la latitud y longitud.
- **Uso dentro del sitio:** las coordenadas se utilizan para posicionar un marcador en el mapa interactivo de la página de contacto.
- **Manejo de errores:** se comprueba el estado de la respuesta y la existencia de resultados. Si la consulta falla o no devuelve datos, se informa al usuario mediante un mensaje de estado.

### Formspree

- **Sitio oficial:** https://formspree.io/
- **Función:** recepción y gestión de los mensajes enviados desde el formulario de contacto.
- **Implementación:** envío de datos mediante una solicitud HTTP `POST` utilizando `fetch()`.
- **Procesamiento:** se comprueba el resultado de la solicitud y se procesa la respuesta JSON.
- **Uso dentro del sitio:** permite que los mensajes enviados desde el formulario lleguen al correo electrónico configurado, sin implementar un backend propio.
- **Manejo de errores:** si el servicio no acepta el envío o se produce un problema de conexión, se informa al usuario y se permite volver a intentarlo.

Formspree se utiliza como API de un servicio externo para el envío de información, mientras que Nominatim se utiliza como API pública para consultar datos geográficos.

### Otras tecnologías y recursos externos

- **Bootstrap:** https://getbootstrap.com/
- **Leaflet:** https://leafletjs.com/
- **OpenStreetMap:** https://www.openstreetmap.org/
- **CARTO:** https://carto.com/

La utilización de Nominatim debe respetar sus políticas de uso. La implementación realiza una consulta puntual y no está destinada a búsquedas automáticas repetitivas.

## Instalación y ejecución

Para ejecutar el proyecto localmente:

1. Descargar o clonar el repositorio.
2. Abrir la carpeta `TP-FINAL-INFORMATICA` en Visual Studio Code.
3. Instalar la extensión **Live Server**, si todavía no está instalada.
4. Abrir `index.html`.
5. Seleccionar la opción **Open with Live Server**.
6. Navegar por las diferentes secciones del sitio.

Se recomienda utilizar Live Server porque algunas funcionalidades que realizan solicitudes a servicios externos pueden no funcionar correctamente al abrir los archivos directamente mediante `file://`.

## Autoría

- **Proyecto:** Garbo – Centro Integral de Dermocosmética.
- **Asignatura:** Informática General 2026.
- **Turno:** Noche.
- **Tipo de entrega:** Trabajo Práctico Final.
- **Año:** 2026.
- **Autor:** Ivan Gianfrancesco.
- **Correo electrónico:** gianfrancesco.ivan@gmail.com

## Uso de inteligencia artificial

Durante el desarrollo del proyecto se utilizaron herramientas de inteligencia artificial como apoyo en distintas etapas del proceso.

- **Microsoft Copilot:** se utilizó para realizar consultas técnicas, resolver errores de código, explorar alternativas de implementación y obtener orientación durante el desarrollo.
- **Google Gemini:** se utilizó para profundizar en la comprensión de la implementación de APIs y ampliar algunos contenidos textuales de las páginas del sitio.
- **ChatGPT:** se utilizó como herramienta de asistencia para revisar y corregir código, desarrollar funcionalidades, resolver dificultades técnicas y organizar la documentación del proyecto.

Las respuestas generadas por estas herramientas fueron utilizadas como material de consulta y asistencia. Las implementaciones se revisaron y adaptaron a las necesidades del proyecto, tomando las decisiones finales sobre el diseño, la estructura y las funcionalidades desarrolladas.

## Documentación y presentación

- **PDF de documentación:** pendiente de incorporar.
- **Archivo de apoyo visual para la presentación:** pendiente de incorporar.

Estos archivos se agregarán al repositorio una vez finalizados.

---

**Garbo – Centro Integral de Dermocosmética**  
Trabajo Práctico Final de Informática General · 2026 · Turno Noche
