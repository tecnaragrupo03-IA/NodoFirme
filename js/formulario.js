/* NodoFirme · formulario de contacto por pasos.
   Mejora progresiva: sin JavaScript el formulario se ve completo y funciona igual. */
(function () {
  var form = document.querySelector('#contacto form');
  if (!form) return;

  var pasos = Array.prototype.slice.call(form.querySelectorAll('.paso'));
  var btnAtras = form.querySelector('[data-accion="atras"]');
  var btnSiguiente = form.querySelector('[data-accion="siguiente"]');
  var btnEnviar = form.querySelector('button[type="submit"]');
  var texto = form.querySelector('.progreso-texto');
  var relleno = form.querySelector('.progreso-relleno');
  if (!pasos.length || !btnAtras || !btnSiguiente || !btnEnviar || !texto || !relleno) return;

  var MENSAJES = {
    nombre: { vacio: 'Necesitamos tu nombre para saber cómo llamarte.' },
    email: {
      vacio: 'Necesitamos tu correo para poder responderte.',
      formato: 'Revisa el correo: debería tener un formato como nombre@empresa.es.'
    },
    empleados: { formato: 'Escribe un número entero de 1 en adelante, o déjalo en blanco.' }
  };

  var actual = 0;

  function campoDe(paso) {
    return paso.querySelector('input, textarea');
  }

  function errorDe(campo) {
    return document.getElementById(campo.id + '-error');
  }

  function mostrarError(campo, mensaje) {
    var caja = errorDe(campo);
    if (caja) caja.textContent = mensaje;
    if (mensaje) campo.setAttribute('aria-invalid', 'true');
    else campo.removeAttribute('aria-invalid');
  }

  // Devuelve el mensaje de error del campo, o '' si es válido.
  function validar(campo) {
    var textos = MENSAJES[campo.id] || {};
    if (campo.required && campo.value.trim() === '') {
      return textos.vacio || 'Este dato nos hace falta para continuar.';
    }
    if (!campo.validity.valid) {
      return textos.formato || 'Revisa este dato, por favor.';
    }
    return '';
  }

  function validarPaso(indice) {
    var campo = campoDe(pasos[indice]);
    var mensaje = validar(campo);
    mostrarError(campo, mensaje);
    return mensaje === '';
  }

  function mostrar(indice, direccion, enfocar) {
    actual = indice;
    pasos.forEach(function (paso, i) {
      var activo = i === indice;
      paso.hidden = !activo;
      paso.inert = !activo;
      paso.classList.remove('entra-adelante', 'entra-atras');
    });
    if (direccion) {
      pasos[indice].classList.add(direccion > 0 ? 'entra-adelante' : 'entra-atras');
    }

    var ultimo = indice === pasos.length - 1;
    btnAtras.hidden = indice === 0;
    btnSiguiente.hidden = ultimo;
    btnEnviar.hidden = !ultimo;

    texto.textContent = 'Paso ' + (indice + 1) + ' de ' + pasos.length;
    relleno.style.width = ((indice + 1) / pasos.length * 100) + '%';

    if (enfocar) campoDe(pasos[indice]).focus();
  }

  function siguiente() {
    if (actual >= pasos.length - 1) return;
    if (validarPaso(actual)) mostrar(actual + 1, 1, true);
    else campoDe(pasos[actual]).focus();
  }

  function atras() {
    if (actual <= 0) return;
    mostrar(actual - 1, -1, true);
  }

  btnSiguiente.addEventListener('click', siguiente);
  btnAtras.addEventListener('click', atras);

  // Enter en un campo de una línea avanza; en el textarea hace salto de línea.
  form.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' || e.isComposing) return;
    if (e.target.tagName !== 'INPUT') return;
    e.preventDefault();
    siguiente();
  });

  // Al corregir un dato se retira el aviso.
  form.addEventListener('input', function (e) {
    if (e.target.getAttribute('aria-invalid') === 'true') mostrarError(e.target, '');
  });

  // Al enviar se revisan todos los pasos; si alguno falla, se vuelve a él.
  // Si todo es válido no se hace nada más: se mantiene el comportamiento nativo del formulario.
  form.addEventListener('submit', function (e) {
    for (var i = 0; i < pasos.length; i++) {
      if (!validarPaso(i)) {
        e.preventDefault();
        mostrar(i, i < actual ? -1 : 1, true);
        return;
      }
    }
  });

  // Activación del modo por pasos (la validación pasa a hacerla este script).
  form.noValidate = true;
  form.classList.add('form-pasos');
  mostrar(0, 0, false);
})();
