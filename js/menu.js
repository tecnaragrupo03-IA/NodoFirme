/* NodoFirme · menú hamburguesa (mejora progresiva)
   Sin JavaScript el menú se ve entero. Con JavaScript se añade la clase "js"
   a <html> y, en pantallas de hasta 760px, el CSS lo colapsa tras un botón. */
(function () {
  var raiz = document.documentElement;
  raiz.classList.add('js');

  var boton = document.querySelector('.menu-toggle');
  var menu = document.getElementById('menu-principal');
  if (!boton || !menu) return;

  var pantallaAncha = window.matchMedia('(min-width: 761px)');

  function abrir() {
    menu.classList.add('abierto');
    boton.setAttribute('aria-expanded', 'true');
    boton.setAttribute('aria-label', 'Cerrar menú');
  }

  function cerrar() {
    menu.classList.remove('abierto');
    boton.setAttribute('aria-expanded', 'false');
    boton.setAttribute('aria-label', 'Abrir menú');
  }

  boton.addEventListener('click', function () {
    if (menu.classList.contains('abierto')) {
      cerrar();
    } else {
      abrir();
    }
  });

  // Al pulsar un enlace el menú se cierra (la navegación sigue su curso).
  menu.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('a')) cerrar();
  });

  // Escape cierra el menú y devuelve el foco al botón.
  document.addEventListener('keydown', function (e) {
    if ((e.key === 'Escape' || e.key === 'Esc') && menu.classList.contains('abierto')) {
      cerrar();
      boton.focus();
    }
  });

  // Al volver a pantalla ancha se restablece el estado cerrado.
  function alCambiarAncho(e) {
    if (e.matches) cerrar();
  }
  if (pantallaAncha.addEventListener) {
    pantallaAncha.addEventListener('change', alCambiarAncho);
  } else if (pantallaAncha.addListener) {
    pantallaAncha.addListener(alCambiarAncho);
  }
})();
