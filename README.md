# Garbo – Centro Integral de Dermocosmética

## Descripción del proyecto

Garbo es un centro integral de dermocosmética. Su objetivo es ofrecer información sobre los tratamientos, comunicar la identidad del establecimiento y brindar una experiencia de navegación clara, visual e interactiva.

El sitio fue desarrollado utilizando HTML5, CSS3 y JavaScript, con Bootstrap como framework CSS y Leaflet para la implementación del mapa interactivo.

## Tecnologías utilizadas

- **HTML5:** estructura y organización del contenido.
- **CSS3:** diseño visual, estilos y adaptabilidad.
- **JavaScript:** interactividad y funcionalidades dinámicas.
- **Bootstrap 5.3.2:** framework CSS para el diseño responsive y componentes de interfaz.
- **Bootstrap JavaScript Bundle:** comportamiento interactivo de componentes, como el menú de navegación.
- **Leaflet:** biblioteca JavaScript para la visualización del mapa.
- **Nominatim / OpenStreetMap:** servicio de geocodificación y datos cartográficos.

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
- **Contacto:** información institucional, mapa de ubicación y formulario.
- **Créditos:** reconocimiento de las tecnologías y recursos utilizados.

## Funcionalidades principales

### Navegación

El sitio cuenta con una barra de navegación compartida entre sus páginas. Se utiliza Bootstrap para adaptar el menú a distintos tamaños de pantalla.

### Galería

La galería presenta imágenes mediante un carrusel de Bootstrap y utiliza JavaScript para complementar su funcionamiento.

### Juego

Se incorpora un juego de trivia sobre garvo y sus tratamientos, programado en JavaScript, cuyo comportamiento se encuentra definido en `js/juego.js`.

### Formulario de contacto

El formulario permite ingresar datos personales y un mensaje. JavaScript realiza comprobaciones sobre los campos ingresados.

**Importante:** la versión actual valida los datos y genera una descarga de texto con la información ingresada. No realiza todavía el envío real del mensaje a un servidor o correo electrónico.

### Mapa interactivo y API pública

La página de contacto incorpora un mapa mediante Leaflet y utiliza el servicio Nominatim de OpenStreetMap para obtener las coordenadas geográficas de una dirección.

La consulta se realiza utilizando `fetch()` y `async/await`. La respuesta se procesa en formato JSON y se contemplan errores mediante verificaciones de respuesta y bloques `try/catch`.

El mapa utiliza datos cartográficos de OpenStreetMap y debe conservar su correspondiente atribución.

## API y servicios externos

- **Nominatim:** https://nominatim.org/
- **OpenStreetMap:** https://www.openstreetmap.org/
- **Leaflet:** https://leafletjs.com/

La utilización de Nominatim debe respetar sus políticas de uso. La implementación realiza una consulta puntual y no está destinada a búsquedas automáticas repetitivas.

## Instalación y ejecución

El proyecto no requiere un proceso de compilación previo.

Para ejecutarlo localmente:

1. Descargar o clonar el repositorio.
2. Abrir la carpeta `TP-FINAL-INFORMATICA` en Visual Studio Code.
3. Instalar la extensión **Live Server**, si todavía no está instalada.
4. Abrir `index.html`.
5. Seleccionar la opción **Open with Live Server**.
6. Navegar por las diferentes secciones del sitio.

Se recomienda utilizar Live Server porque algunas funcionalidades que realizan solicitudes a servicios externos pueden no funcionar correctamente al abrir los archivos directamente mediante `file://`.

## Publicación

El proyecto puede publicarse mediante un servicio de alojamiento de sitios estáticos, como GitHub Pages, siempre que se mantengan las rutas relativas y los recursos externos necesarios estén disponibles.

## Autoría

- **Proyecto:** Garbo – Centro Integral de Dermocosmética.
- **Asignatura:** Informática General.
- **Tipo de entrega:** Trabajo Práctico Final.
- **Año:** 2026.
- **Autor/a:** [Completar con nombre y apellido].

## Uso de inteligencia artificial

Durante el desarrollo se utilizó inteligencia artificial como herramienta de apoyo para realizar consultas técnicas, revisar fragmentos de código, resolver dudas y explorar alternativas de implementación.

Las sugerencias fueron revisadas y adaptadas a las necesidades del proyecto.

---

**Garbo – Centro Integral de Dermocosmética**  
Trabajo Práctico Final de Informática General · 2026
