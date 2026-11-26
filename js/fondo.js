/* NodoFirme · fondo de ciudad nocturna.
   Un vídeo fijo detrás de toda la página; el desplazamiento de la página avanza el vídeo
   (la cámara se desliza sobre la ciudad). No cambia la estructura del HTML: el elemento se crea aquí.
   Sin JavaScript o si el vídeo no carga, se ve el degradado de marca de estilos.css. */
(function () {
  var BASE = 'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/';
  var ESCRITORIO = BASE + '65fdef53-5686-4659-8761-52d61bf1a4f7.mp4'; // 1920×1080
  var MOVIL = BASE + '9a30e5e9-9f03-4755-9bc1-7bcf1510aab3.mp4';      // 1280×720
  var POSTER = BASE + '33150b94-09f7-47da-a7c9-3ae76c2dd7eb.jpg';

  var sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Con movimiento reducido: solo la imagen fija, sin descargar el vídeo.
  if (sinMovimiento) {
    var imagen = document.createElement('img');
    imagen.className = 'fondo-video';
    imagen.src = POSTER;
    imagen.alt = '';
    imagen.setAttribute('aria-hidden', 'true');
    document.body.insertBefore(imagen, document.body.firstChild);
    return;
  }

  var video = document.createElement('video');
  video.className = 'fondo-video';
  video.muted = true;
  video.defaultMuted = true;
  video.playsInline = true;
  video.preload = 'auto';
  video.poster = POSTER;
  video.setAttribute('muted', '');
  video.setAttribute('playsinline', '');
  video.setAttribute('aria-hidden', 'true');
  video.tabIndex = -1;
  video.src = window.matchMedia('(max-width: 900px)').matches ? MOVIL : ESCRITORIO;
  document.body.insertBefore(video, document.body.firstChild);

  var actual = 0;      // tiempo suavizado
  var animando = false;

  function progreso() {
    var recorrido = document.documentElement.scrollHeight - window.innerHeight;
    if (recorrido <= 0) return 0;
    return Math.min(1, Math.max(0, window.scrollY / recorrido));
  }

  function objetivo() {
    if (!isFinite(video.duration) || !video.duration) return 0;
    return progreso() * (video.duration - 1 / 48);
  }

  function paso() {
    var meta = objetivo();
    actual += (meta - actual) * 0.2;
    if (!video.seeking && Math.abs(video.currentTime - actual) > 1 / 60) {
      video.currentTime = actual;
    }
    // Sigue mientras no haya llegado al objetivo.
    if (Math.abs(meta - actual) > 1 / 120) {
      requestAnimationFrame(paso);
    } else {
      animando = false;
    }
  }

  function arrancar() {
    if (animando) return;
    animando = true;
    requestAnimationFrame(paso);
  }

  window.addEventListener('scroll', arrancar, { passive: true });
  window.addEventListener('resize', arrancar);
  video.addEventListener('loadedmetadata', function () {
    actual = objetivo();
    arrancar();
  });
  video.addEventListener('seeked', arrancar);
  // Si el vídeo no se puede cargar, se quita y queda el degradado de marca.
  video.addEventListener('error', function () {
    if (video.parentNode) video.parentNode.removeChild(video);
  });
})();
