/**
 * Turismo Perú - Lógica interactiva de frontend
 * Implementa principios de IHC: visibilidad del estado, prevención de errores,
 * control y libertad del usuario, divulgación progresiva y diseño inclusivo.
 * Nota: Todos los datos turísticos y respuestas de IA son ficticios para demostración.
 */

(function () {
  "use strict";

  // Generador de ilustraciones SVG embebidas (evita enlaces externos rotos en GitHub Pages)
  function crearImagenDestinoSVG(titulo, subtitulo, colorFondo) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="260" viewBox="0 0 600 260">
      <rect width="600" height="260" fill="${colorFondo}"/>
      <circle cx="490" cy="65" r="34" fill="#E68A25" opacity="0.9"/>
      <polygon points="0,260 150,115 310,260" fill="#183653" opacity="0.55"/>
      <polygon points="190,260 365,95 560,260" fill="#183653" opacity="0.85"/>
      <rect x="24" y="24" width="220" height="28" rx="6" fill="#FFFFFF" opacity="0.92"/>
      <text x="36" y="43" font-family="sans-serif" font-size="13" font-weight="bold" fill="#183653">DESTINO FICTICIO DE MUESTRA</text>
      <text x="24" y="205" font-family="sans-serif" font-size="26" font-weight="bold" fill="#FFFFFF">${titulo}</text>
      <text x="24" y="232" font-family="sans-serif" font-size="15" fill="#F4F7FA">${subtitulo}</text>
    </svg>`;
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  }

  // Base de datos turística ficticia por segmento
  const DESTINOS = {
    jovenes: [
      {
        id: "jov-huaraz",
        nombre: "Laguna 69 y Cordillera Blanca",
        region: "Huaraz, Áncash",
        precioDia: 140,
        interes: "aventura",
        interesLabel: "Aventura y trekking",
        descripcion: "Caminata de alta montaña con vistas a nevados y campamentos base.",
        coordenadas: "9°00'44\"S 77°36'39\"O - Altitud: 4,600 m s. n. m.",
        imagen: crearImagenDestinoSVG("Cordillera Blanca", "Huaraz • Trekking y aventura", "#274C77")
      },
      {
        id: "jov-mancora",
        nombre: "Ruta de Surf en Máncora y Lobitos",
        region: "Piura",
        precioDia: 210,
        interes: "playa",
        interesLabel: "Playa y surf",
        descripcion: "Olas constantes todo el año, hostales frente al mar y gastronomía norteña.",
        coordenadas: "4°06'28\"S 81°02'50\"O - Nivel del mar",
        imagen: crearImagenDestinoSVG("Máncora y Lobitos", "Piura • Playa y surf", "#1D5B79")
      },
      {
        id: "jov-cusco",
        nombre: "Valle Sagrado y Ruta Alterna",
        region: "Cusco",
        precioDia: 240,
        interes: "cultura",
        interesLabel: "Cultura e historia",
        descripcion: "Recorrido arqueológico en bicicleta, mercados locales y miradores.",
        coordenadas: "13°19'59\"S 72°05'15\"O - Altitud: 2,870 m s. n. m.",
        imagen: crearImagenDestinoSVG("Valle Sagrado", "Cusco • Cultura y ruta alterna", "#2B4162")
      },
      {
        id: "jov-tarapoto",
        nombre: "Cataratas de Ahuashiyacu y Selva Alta",
        region: "Tarapoto, San Martín",
        precioDia: 175,
        interes: "naturaleza",
        interesLabel: "Naturaleza y selva",
        descripcion: "Senderos tropicales, pozas naturales y avistamiento de aves.",
        coordenadas: "6°27'15\"S 76°18'20\"O - Altitud: 465 m s. n. m.",
        imagen: crearImagenDestinoSVG("Selva de Tarapoto", "San Martín • Naturaleza", "#1E5128")
      }
    ],
    familias: [
      {
        id: "fam-paracas",
        nombre: "Reserva Nacional de Paracas",
        region: "Ica",
        precioDia: 260,
        edad: "0-3",
        edadLabel: "Apto desde 0 años (bebés y niños)",
        dificultad: "muy-baja",
        dificultadLabel: "Muy baja (apto cochecitos)",
        descripcion: "Paseo marítimo en embarcación techada y playas tranquilas sin oleaje fuerte.",
        restricciones: "Uso obligatorio de chaleco salvavidas infantil (incluido). Llevar bloqueador solar y gorro.",
        imagen: crearImagenDestinoSVG("Reserva de Paracas", "Ica • Paseo en bote familiar", "#1D5B79")
      },
      {
        id: "fam-oxapampa",
        nombre: "Valle de Oxapampa y Granjas",
        region: "Pasco",
        precioDia: 230,
        edad: "4-7",
        edadLabel: "Ideal de 4 a 7 años",
        dificultad: "baja",
        dificultadLabel: "Baja (caminatas cortas planas)",
        descripcion: "Visita a establos lecheros, talleres de miel y paseos campestres seguros.",
        restricciones: "Se recomienda calzado cerrado antideslizante y casaca ligera impermeable.",
        imagen: crearImagenDestinoSVG("Valle de Oxapampa", "Pasco • Naturaleza y granjas", "#2D6A4F")
      },
      {
        id: "fam-urubamba",
        nombre: "Estancia Familiar en Urubamba",
        region: "Cusco",
        precioDia: 310,
        edad: "8-12",
        edadLabel: "Ideal de 8 a 12 años",
        dificultad: "moderada",
        dificultadLabel: "Moderada (senderos suaves)",
        descripcion: "Talleres de cerámica andina, huertos orgánicos y caminatas cortas guiadas.",
        restricciones: "Altitud 2,870 m s. n. m.: se sugiere hidratación constante y primer día de descanso.",
        imagen: crearImagenDestinoSVG("Estancia Urubamba", "Cusco • Cultura y talleres", "#2B4162")
      }
    ],
    adultos: [
      {
        id: "adu-arequipa",
        nombre: "Centro Histórico y Miradores de Arequipa",
        region: "Arequipa",
        precioDia: 280,
        accesibilidad: "rampas",
        accesibilidadLabel: "Acceso completo con rampas y ascensor",
        proveedor: "Operador Certificado: Andes Confort S.A.C. (Registro MINCETUR ficticio #0412)",
        esfuerzo: "Bajo esfuerzo físico: traslados en van climatizada y recorridos planos.",
        descripcion: "Recorrido cultural pausado por claustros históricos y gastronomía tradicional.",
        imagen: crearImagenDestinoSVG("Arequipa Accesible", "Centro histórico • Rampas y ascensor", "#274C77")
      },
      {
        id: "adu-lima",
        nombre: "Lima Colonial y Malecón de Miraflores",
        region: "Lima",
        precioDia: 240,
        accesibilidad: "sin-altura",
        accesibilidadLabel: "Baja altitud (sin soroche) y veredas planas",
        proveedor: "Operador Certificado: Perú Dorado Tours (Registro MINCETUR ficticio #0198)",
        esfuerzo: "Bajo esfuerzo físico: paradas con bancas cada 150 metros y guía acompañante.",
        descripcion: "Paseo frente al mar, museos con ascensor y almuerzo criollo reservado.",
        imagen: crearImagenDestinoSVG("Lima y Miraflores", "Nivel del mar • Sin esfuerzo físico", "#183653")
      },
      {
        id: "adu-trujillo",
        nombre: "Ruta Moche y Balneario de Huanchaco",
        region: "La Libertad",
        precioDia: 255,
        accesibilidad: "transporte-puerta",
        accesibilidadLabel: "Transporte turístico puerta a puerta",
        proveedor: "Operador Certificado: Norte Seguro E.I.R.L. (Registro MINCETUR ficticio #0734)",
        esfuerzo: "Bajo esfuerzo físico: pasarelas de madera niveladas y visitas guiadas cortas.",
        descripcion: "Cultura milenaria, clima templado todo el año y descanso frente al océano.",
        imagen: crearImagenDestinoSVG("Trujillo y Huanchaco", "La Libertad • Puerta a puerta", "#2B4162")
      }
    ]
  };

  // Estado global de la sesión
  const segment = document.body.getAttribute("data-segment") || "jovenes";
  let destinoSeleccionado = null;
  let itinerarioFamiliar = [
    "Llegada y acomodación tranquila (09:00 AM)",
    "Actividad principal guiada en familia (10:30 AM)",
    "Almuerzo con menú infantil y descanso (01:00 PM)"
  ];

  // Referencias comunes del DOM
  const step1 = document.getElementById("step-1");
  const step2 = document.getElementById("step-2");
  const step3 = document.getElementById("step-3");
  const panelConfirmacion = document.getElementById("panel-confirmacion");
  const detalleConfirmacion = document.getElementById("detalle-confirmacion");
  const formConfirmacion = document.getElementById("form-confirmacion");
  const btnModificarPlan = document.getElementById("btn-modificar-plan");
  const mensajeFinalReserva = document.getElementById("mensaje-final-reserva");

  // Actualizar indicador de pasos (Visibilidad del estado del sistema)
  function actualizarPasos(pasoActual) {
    [step1, step2, step3].forEach((el, idx) => {
      if (!el) return;
      if (idx + 1 <= pasoActual) {
        el.classList.add("active");
      } else {
        el.classList.remove("active");
      }
    });
  }

  // Navegación inferior (Inicio, Viajes, Perfil)
  function inicializarNavegacionInferior() {
    const botonesNav = document.querySelectorAll(".bottom-nav-btn");
    const vistaViajes = document.getElementById("vista-viajes");
    const vistaPerfil = document.getElementById("vista-perfil");
    const seccionesInicio = document.querySelectorAll(
      "main > section:not(#vista-viajes):not(#vista-perfil):not(#panel-confirmacion), main > .flow-steps"
    );

    botonesNav.forEach((btn) => {
      btn.addEventListener("click", () => {
        const tab = btn.getAttribute("data-tab");

        botonesNav.forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-pressed", "true");

        if (tab === "inicio") {
          seccionesInicio.forEach((sec) => (sec.hidden = false));
          if (vistaViajes) vistaViajes.hidden = true;
          if (vistaPerfil) vistaPerfil.hidden = true;
        } else if (tab === "viajes") {
          seccionesInicio.forEach((sec) => (sec.hidden = true));
          if (panelConfirmacion) panelConfirmacion.hidden = true;
          if (vistaViajes) vistaViajes.hidden = false;
          if (vistaPerfil) vistaPerfil.hidden = true;
          renderizarViajesGuardados();
        } else if (tab === "perfil") {
          seccionesInicio.forEach((sec) => (sec.hidden = true));
          if (panelConfirmacion) panelConfirmacion.hidden = true;
          if (vistaViajes) vistaViajes.hidden = true;
          if (vistaPerfil) vistaPerfil.hidden = false;
        }
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
  }

  // Guardar y leer reservas simuladas en localStorage
  function obtenerReservasGuardadas() {
    try {
      return JSON.parse(localStorage.getItem("turismo_peru_reservas") || "[]");
    } catch (e) {
      return [];
    }
  }

  function guardarReserva(nuevaReserva) {
    const actuales = obtenerReservasGuardadas();
    actuales.unshift(nuevaReserva);
    try {
      localStorage.setItem("turismo_peru_reservas", JSON.stringify(actuales));
    } catch (e) {
      // Ignorar si almacenamiento local está restringido
    }
  }

  function renderizarViajesGuardados() {
    const contenedor = document.getElementById("lista-viajes-guardados");
    if (!contenedor) return;
    const reservas = obtenerReservasGuardadas();

    if (reservas.length === 0) {
      contenedor.innerHTML = "<p>Aún no tienes reservas o solicitudes confirmadas en esta sesión.</p>";
      return;
    }

    contenedor.innerHTML = reservas
      .map(
        (r) => `
        <article class="dest-details-box" style="margin-bottom: 0.75rem;">
          <p><strong>${r.destino}</strong> (${r.segmento})</p>
          <p>Titular: ${r.titular} • ${r.detalleExtra}</p>
          <p><small>Estado: Confirmado (Simulación) • Fecha: ${r.fecha}</small></p>
        </article>
      `
      )
      .join("");
  }

  // ==========================================================================
  // LÓGICA SEGMENTO 1: JÓVENES Y VIAJEROS INDEPENDIENTES
  // ==========================================================================
  function inicializarJovenes() {
    const grid = document.getElementById("grid-destinos-jovenes");
    const inputBusqueda = document.getElementById("busqueda-jovenes");
    const selectPrecio = document.getElementById("filtro-precio");
    const selectInteres = document.getElementById("filtro-interes");
    const btnLimpiar = document.getElementById("btn-limpiar-jovenes");
    const estadoResultados = document.getElementById("estado-resultados-jovenes");

    // Calculadora de presupuesto
    const inputDias = document.getElementById("calc-dias");
    const selectEstilo = document.getElementById("calc-estilo");
    const errorDias = document.getElementById("error-calc-dias");
    const calcDestinoNombre = document.getElementById("calc-destino-nombre");
    const calcTotal = document.getElementById("calc-total");

    // Mapa offline
    const mapaDestinoActual = document.getElementById("mapa-destino-actual");
    const btnDescargarMapa = document.getElementById("btn-descargar-mapa");
    const estadoMapa = document.getElementById("estado-mapa");

    // IA y CTA
    const btnIa = document.getElementById("btn-ia-jovenes");
    const selectIa = document.getElementById("ia-preferencia-jovenes");
    const respuestaIa = document.getElementById("respuesta-ia-jovenes");
    const resumenPrevio = document.getElementById("resumen-previo-jovenes");
    const btnPrincipal = document.getElementById("btn-principal-jovenes");

    function calcularPresupuesto() {
      const dias = parseInt(inputDias.value, 10);
      if (isNaN(dias) || dias < 1 || dias > 30) {
        errorDias.textContent = "Ingresa un número válido entre 1 y 30 días.";
        calcTotal.textContent = "S/ 0.00";
        return null;
      }
      errorDias.textContent = "";

      if (!destinoSeleccionado) {
        calcDestinoNombre.textContent = "Ninguno seleccionado";
        calcTotal.textContent = "S/ 0.00";
        return null;
      }

      const factor = parseFloat(selectEstilo.value);
      const total = destinoSeleccionado.precioDia * dias * factor;
      calcDestinoNombre.textContent = `${destinoSeleccionado.nombre} (S/ ${destinoSeleccionado.precioDia}/día)`;
      calcTotal.textContent = `S/ ${total.toFixed(2)}`;
      return { dias, total: total.toFixed(2) };
    }

    function seleccionarDestinoJovenes(destino) {
      destinoSeleccionado = destino;
      actualizarPasos(2);
      renderizarTarjetas();
      const presupuesto = calcularPresupuesto();
      mapaDestinoActual.textContent = `Mapa listo: ${destino.nombre} (${destino.coordenadas})`;
      estadoMapa.textContent = "";
      resumenPrevio.textContent = `Destino elegido: ${destino.nombre} (${destino.region}) — Presupuesto estimado: S/ ${
        presupuesto ? presupuesto.total : destino.precioDia
      }.`;
    }

    function renderizarTarjetas() {
      const texto = inputBusqueda.value.trim().toLowerCase();
      const precioMax = selectPrecio.value;
      const interes = selectInteres.value;

      const filtrados = DESTINOS.jovenes.filter((d) => {
        const coincideTexto =
          d.nombre.toLowerCase().includes(texto) || d.region.toLowerCase().includes(texto);
        const coincidePrecio = precioMax === "todos" || d.precioDia <= parseInt(precioMax, 10);
        const coincideInteres = interes === "todos" || d.interes === interes;
        return coincideTexto && coincidePrecio && coincideInteres;
      });

      estadoResultados.textContent = `Mostrando ${filtrados.length} destino(s) disponible(s).`;

      if (filtrados.length === 0) {
        grid.innerHTML = `<p class="panel">No se encontraron destinos con esos filtros. Prueba ampliar tu presupuesto o limpiar los filtros.</p>`;
        return;
      }

      grid.innerHTML = filtrados
        .map((d) => {
          const esSeleccionado = destinoSeleccionado && destinoSeleccionado.id === d.id;
          return `
            <article class="dest-card ${esSeleccionado ? "selected" : ""}">
              <img src="${d.imagen}" alt="Ilustración representativa de ${d.nombre}" class="dest-img">
              <div class="dest-body">
                <div class="dest-header">
                  <h3 class="dest-title">${d.nombre}</h3>
                  <span class="dest-price">S/ ${d.precioDia}/día</span>
                </div>
                <p class="dest-meta"><strong>Región:</strong> ${d.region} • <strong>Interés:</strong> ${d.interesLabel}</p>
                <p>${d.descripcion}</p>
                <div class="dest-actions">
                  <button type="button" class="btn ${esSeleccionado ? "btn-primary" : "btn-outline"} btn-seleccionar" data-id="${d.id}" aria-pressed="${esSeleccionado}">
                    ${esSeleccionado ? "Destino seleccionado" : "Seleccionar destino"}
                  </button>
                </div>
              </div>
            </article>
          `;
        })
        .join("");

      grid.querySelectorAll(".btn-seleccionar").forEach((btn) => {
        btn.addEventListener("click", () => {
          const encontrado = DESTINOS.jovenes.find((item) => item.id === btn.getAttribute("data-id"));
          if (encontrado) seleccionarDestinoJovenes(encontrado);
        });
      });
    }

    inputBusqueda.addEventListener("input", renderizarTarjetas);
    selectPrecio.addEventListener("change", renderizarTarjetas);
    selectInteres.addEventListener("change", renderizarTarjetas);
    btnLimpiar.addEventListener("click", () => {
      inputBusqueda.value = "";
      selectPrecio.value = "todos";
      selectInteres.value = "todos";
      renderizarTarjetas();
    });

    inputDias.addEventListener("input", () => {
      const res = calcularPresupuesto();
      if (destinoSeleccionado && res) {
        resumenPrevio.textContent = `Destino elegido: ${destinoSeleccionado.nombre} — ${res.dias} día(s) — Total estimado: S/ ${res.total}.`;
      }
    });
    selectEstilo.addEventListener("change", () => {
      const res = calcularPresupuesto();
      if (destinoSeleccionado && res) {
        resumenPrevio.textContent = `Destino elegido: ${destinoSeleccionado.nombre} — ${res.dias} día(s) — Total estimado: S/ ${res.total}.`;
      }
    });

    // Descarga real de archivo de texto como mapa offline
    btnDescargarMapa.addEventListener("click", () => {
      if (!destinoSeleccionado) {
        estadoMapa.textContent = "Primero selecciona un destino arriba para descargar su mapa sin conexión.";
        return;
      }
      const contenido = [
        "TURISMO PERÚ - GUÍA Y MAPA OFFLINE (DATOS FICTICIOS)",
        "====================================================",
        `Destino: ${destinoSeleccionado.nombre}`,
        `Región: ${destinoSeleccionado.region}`,
        `Coordenadas GPS: ${destinoSeleccionado.coordenadas}`,
        `Descripción: ${destinoSeleccionado.descripcion}`,
        "Recomendación: Guarda este archivo en tu teléfono antes de salir de zona con señal."
      ].join("\n");

      const blob = new Blob([contenido], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const enlace = document.createElement("a");
      enlace.href = url;
      enlace.download = `mapa-offline-${destinoSeleccionado.id}.txt`;
      document.body.appendChild(enlace);
      enlace.click();
      document.body.removeChild(enlace);
      URL.revokeObjectURL(url);

      estadoMapa.textContent = `Archivo descargado: mapa-offline-${destinoSeleccionado.id}.txt`;
    });

    // Simulación de IA
    btnIa.addEventListener("click", () => {
      const pref = selectIa.value;
      const sugerencias = {
        adrenalina:
          "<strong>Sugerencia IA (Simulada):</strong> Para adrenalina y fotografía, te recomendamos <em>Laguna 69 y Cordillera Blanca</em> (S/ 140/día). Sal a las 5:00 AM para aprovechar la luz despejada en los nevados.",
        economico:
          "<strong>Sugerencia IA (Simulada):</strong> Si buscas cuidar tu presupuesto y socializar, elige <em>Ruta de Surf en Máncora y Lobitos</em> en modo mochilero, compartiendo traslados locales.",
        desconexion:
          "<strong>Sugerencia IA (Simulada):</strong> Para desconexión natural sin frío extremo, <em>Cataratas de Ahuashiyacu en Tarapoto</em> ofrece rutas autoguiadas accesibles y clima cálido."
      };
      respuestaIa.innerHTML = sugerencias[pref];
      respuestaIa.hidden = false;
    });

    // Botón principal: Reservar
    btnPrincipal.addEventListener("click", () => {
      if (!destinoSeleccionado) {
        resumenPrevio.textContent = "Atención: Selecciona primero un destino de la lista para poder reservar.";
        grid.scrollIntoView({ behavior: "smooth" });
        return;
      }
      const presupuesto = calcularPresupuesto();
      if (!presupuesto) {
        inputDias.focus();
        return;
      }
      actualizarPasos(3);
      detalleConfirmacion.innerHTML = `
        <p><strong>Destino:</strong> ${destinoSeleccionado.nombre} (${destinoSeleccionado.region})</p>
        <p><strong>Duración:</strong> ${presupuesto.dias} día(s)</p>
        <p><strong>Presupuesto total estimado:</strong> S/ ${presupuesto.total}</p>
      `;
      panelConfirmacion.hidden = false;
      mensajeFinalReserva.hidden = true;
      panelConfirmacion.scrollIntoView({ behavior: "smooth" });
    });

    // Seleccionar primer destino por defecto para agilizar flujo (Principio de reducción de pasos)
    seleccionarDestinoJovenes(DESTINOS.jovenes[0]);
  }

  // ==========================================================================
  // LÓGICA SEGMENTO 2: FAMILIAS CON HIJOS PEQUEÑOS
  // ==========================================================================
  function inicializarFamilias() {
    const grid = document.getElementById("grid-destinos-familias");
    const inputBusqueda = document.getElementById("busqueda-familias");
    const selectEdad = document.getElementById("filtro-edad");
    const selectDificultad = document.getElementById("filtro-dificultad");
    const btnLimpiar = document.getElementById("btn-limpiar-familias");
    const estadoResultados = document.getElementById("estado-resultados-familias");

    // Planificador de itinerario modificable
    const selectNuevaAct = document.getElementById("nueva-actividad-select");
    const btnAgregarAct = document.getElementById("btn-agregar-actividad");
    const listaItinerario = document.getElementById("lista-itinerario-familiar");

    // IA y CTA
    const btnIa = document.getElementById("btn-ia-familias");
    const selectIa = document.getElementById("ia-preferencia-familias");
    const respuestaIa = document.getElementById("respuesta-ia-familias");
    const resumenPrevio = document.getElementById("resumen-previo-familias");
    const btnPrincipal = document.getElementById("btn-principal-familias");

    function renderizarItinerario() {
      if (itinerarioFamiliar.length === 0) {
        listaItinerario.innerHTML = `<li class="itinerary-item">No hay actividades en el itinerario. Agrega al menos una arriba.</li>`;
        return;
      }

      listaItinerario.innerHTML = itinerarioFamiliar
        .map(
          (actividad, index) => `
          <li class="itinerary-item">
            <span><strong>${index + 1}.</strong> ${actividad}</span>
            <div class="item-controls">
              <button type="button" class="btn btn-outline btn-small" data-action="up" data-index="${index}" aria-label="Subir actividad ${index + 1}" ${index === 0 ? "disabled" : ""}>Subir</button>
              <button type="button" class="btn btn-outline btn-small" data-action="down" data-index="${index}" aria-label="Bajar actividad ${index + 1}" ${index === itinerarioFamiliar.length - 1 ? "disabled" : ""}>Bajar</button>
              <button type="button" class="btn btn-secondary btn-small" data-action="delete" data-index="${index}" aria-label="Eliminar actividad ${index + 1}">Quitar</button>
            </div>
          </li>
        `
        )
        .join("");

      listaItinerario.querySelectorAll("button").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = parseInt(btn.getAttribute("data-index"), 10);
          const action = btn.getAttribute("data-action");
          if (action === "up" && idx > 0) {
            [itinerarioFamiliar[idx - 1], itinerarioFamiliar[idx]] = [itinerarioFamiliar[idx], itinerarioFamiliar[idx - 1]];
          } else if (action === "down" && idx < itinerarioFamiliar.length - 1) {
            [itinerarioFamiliar[idx + 1], itinerarioFamiliar[idx]] = [itinerarioFamiliar[idx], itinerarioFamiliar[idx + 1]];
          } else if (action === "delete") {
            itinerarioFamiliar.splice(idx, 1);
          }
          renderizarItinerario();
          actualizarResumenFamiliar();
        });
      });
    }

    function actualizarResumenFamiliar() {
      if (!destinoSeleccionado) return;
      resumenPrevio.textContent = `Destino familiar: ${destinoSeleccionado.nombre} • ${itinerarioFamiliar.length} actividad(es) programada(s).`;
    }

    function seleccionarDestinoFamilia(destino) {
      destinoSeleccionado = destino;
      actualizarPasos(2);
      renderizarTarjetas();
      actualizarResumenFamiliar();
    }

    function renderizarTarjetas() {
      const texto = inputBusqueda.value.trim().toLowerCase();
      const edad = selectEdad.value;
      const dificultad = selectDificultad.value;

      const filtrados = DESTINOS.familias.filter((d) => {
        const coincideTexto =
          d.nombre.toLowerCase().includes(texto) || d.region.toLowerCase().includes(texto);
        const coincideEdad = edad === "todos" || d.edad === edad;
        const coincideDificultad = dificultad === "todos" || d.dificultad === dificultad;
        return coincideTexto && coincideEdad && coincideDificultad;
      });

      estadoResultados.textContent = `Mostrando ${filtrados.length} destino(s) apto(s) para familias.`;

      if (filtrados.length === 0) {
        grid.innerHTML = `<p class="panel">No hay destinos familiares con esa combinación. Intenta seleccionar "Todas las edades".</p>`;
        return;
      }

      grid.innerHTML = filtrados
        .map((d) => {
          const esSeleccionado = destinoSeleccionado && destinoSeleccionado.id === d.id;
          return `
            <article class="dest-card ${esSeleccionado ? "selected" : ""}">
              <img src="${d.imagen}" alt="Ilustración familiar de ${d.nombre}" class="dest-img">
              <div class="dest-body">
                <div class="dest-header">
                  <h3 class="dest-title">${d.nombre}</h3>
                  <span class="dest-price">S/ ${d.precioDia}/familia</span>
                </div>
                <p class="dest-meta"><strong>Edad:</strong> ${d.edadLabel}</p>
                <p class="dest-meta"><strong>Dificultad:</strong> ${d.dificultadLabel}</p>
                <p>${d.descripcion}</p>
                <div class="dest-details-box">
                  <strong>Requisitos y restricciones:</strong> ${d.restricciones}
                </div>
                <div class="dest-actions">
                  <button type="button" class="btn ${esSeleccionado ? "btn-primary" : "btn-outline"} btn-seleccionar" data-id="${d.id}" aria-pressed="${esSeleccionado}">
                    ${esSeleccionado ? "Destino seleccionado" : "Elegir para mi familia"}
                  </button>
                </div>
              </div>
            </article>
          `;
        })
        .join("");

      grid.querySelectorAll(".btn-seleccionar").forEach((btn) => {
        btn.addEventListener("click", () => {
          const encontrado = DESTINOS.familias.find((item) => item.id === btn.getAttribute("data-id"));
          if (encontrado) seleccionarDestinoFamilia(encontrado);
        });
      });
    }

    inputBusqueda.addEventListener("input", renderizarTarjetas);
    selectEdad.addEventListener("change", renderizarTarjetas);
    selectDificultad.addEventListener("change", renderizarTarjetas);
    btnLimpiar.addEventListener("click", () => {
      inputBusqueda.value = "";
      selectEdad.value = "todos";
      selectDificultad.value = "todos";
      renderizarTarjetas();
    });

    btnAgregarAct.addEventListener("click", () => {
      itinerarioFamiliar.push(selectNuevaAct.value);
      renderizarItinerario();
      actualizarResumenFamiliar();
    });

    btnIa.addEventListener("click", () => {
      const pref = selectIa.value;
      const sugerencias = {
        animales:
          "<strong>Sugerencia IA (Simulada):</strong> Te sugerimos <em>Valle de Oxapampa</em> en horario de mañana (9:30 AM), cuando los animales de granja están más activos y el clima es templado.",
        lluvia:
          "<strong>Sugerencia IA (Simulada):</strong> Para días lluviosos, prioriza talleres de cerámica cubiertos en <em>Urubamba</em> y museos interactivos con zonas de descanso infantil.",
        cochecito:
          "<strong>Sugerencia IA (Simulada):</strong> <em>Reserva Nacional de Paracas</em> cuenta con embarcaderos planos y senderos cortos compactados ideales para cochecitos."
      };
      respuestaIa.innerHTML = sugerencias[pref];
      respuestaIa.hidden = false;
    });

    // Botón principal: Ver itinerario
    btnPrincipal.addEventListener("click", () => {
      if (!destinoSeleccionado) {
        resumenPrevio.textContent = "Por favor, elige primero un destino familiar para ver tu itinerario.";
        grid.scrollIntoView({ behavior: "smooth" });
        return;
      }
      actualizarPasos(3);
      const listaHtml = itinerarioFamiliar.map((act) => `<li>${act}</li>`).join("");
      detalleConfirmacion.innerHTML = `
        <p><strong>Destino familiar:</strong> ${destinoSeleccionado.nombre} (${destinoSeleccionado.region})</p>
        <p><strong>Requisitos verificados:</strong> ${destinoSeleccionado.restricciones}</p>
        <p><strong>Itinerario personalizado:</strong></p>
        <ul>${listaHtml || "<li>Sin actividades agregadas</li>"}</ul>
      `;
      panelConfirmacion.hidden = false;
      mensajeFinalReserva.hidden = true;
      panelConfirmacion.scrollIntoView({ behavior: "smooth" });
    });

    renderizarItinerario();
    seleccionarDestinoFamilia(DESTINOS.familias[0]);
  }

  // ==========================================================================
  // LÓGICA SEGMENTO 3: ADULTOS MAYORES
  // ==========================================================================
  function inicializarAdultos() {
    const grid = document.getElementById("grid-destinos-adultos");
    const inputBusqueda = document.getElementById("busqueda-adultos");
    const selectAccesibilidad = document.getElementById("filtro-accesibilidad");
    const btnLimpiar = document.getElementById("btn-limpiar-adultos");
    const estadoResultados = document.getElementById("estado-resultados-adultos");

    // Asistente de voz
    const btnLeer = document.getElementById("btn-leer-pantalla");
    const btnMicrofono = document.getElementById("btn-activar-microfono");
    const estadoVoz = document.getElementById("estado-voz-adultos");
    const etiquetaModoVoz = document.getElementById("etiqueta-modo-voz");

    // IA y CTA
    const btnIa = document.getElementById("btn-ia-adultos");
    const selectIa = document.getElementById("ia-preferencia-adultos");
    const respuestaIa = document.getElementById("respuesta-ia-adultos");
    const resumenPrevio = document.getElementById("resumen-previo-adultos");
    const btnPrincipal = document.getElementById("btn-principal-adultos");

    function seleccionarDestinoAdultos(destino) {
      destinoSeleccionado = destino;
      actualizarPasos(2);
      renderizarTarjetas();
      resumenPrevio.textContent = `Destino seleccionado: ${destino.nombre} (${destino.accesibilidadLabel}). Presione "Solicitar ayuda" para continuar.`;
    }

    function renderizarTarjetas() {
      const texto = inputBusqueda.value.trim().toLowerCase();
      const acc = selectAccesibilidad.value;

      const filtrados = DESTINOS.adultos.filter((d) => {
        const coincideTexto =
          d.nombre.toLowerCase().includes(texto) || d.region.toLowerCase().includes(texto);
        const coincideAcc = acc === "todos" || d.accesibilidad === acc;
        return coincideTexto && coincideAcc;
      });

      estadoResultados.textContent = `Se muestran ${filtrados.length} destino(s) cómodo(s) y accesible(s).`;

      if (filtrados.length === 0) {
        grid.innerHTML = `<p class="panel">No encontramos ese lugar. Presione el botón "Mostrar todos" para ver todas las opciones tranquilas.</p>`;
        return;
      }

      grid.innerHTML = filtrados
        .map((d) => {
          const esSeleccionado = destinoSeleccionado && destinoSeleccionado.id === d.id;
          return `
            <article class="dest-card ${esSeleccionado ? "selected" : ""}">
              <img src="${d.imagen}" alt="Ilustración tranquila de ${d.nombre}" class="dest-img">
              <div class="dest-body">
                <div class="dest-header">
                  <h3 class="dest-title">${d.nombre}</h3>
                  <span class="dest-price">S/ ${d.precioDia}/día</span>
                </div>
                <p class="dest-meta"><strong>Accesibilidad:</strong> ${d.accesibilidadLabel}</p>
                <p>${d.descripcion}</p>
                <div class="dest-details-box">
                  <p style="margin:0 0 0.4rem 0;"><strong>Actividad tranquila:</strong> ${d.esfuerzo}</p>
                  <p style="margin:0;"><strong>Proveedor verificado:</strong> ${d.proveedor}</p>
                </div>
                <div class="dest-actions">
                  <button type="button" class="btn ${esSeleccionado ? "btn-primary" : "btn-outline"} btn-seleccionar" data-id="${d.id}" aria-pressed="${esSeleccionado}">
                    ${esSeleccionado ? "Destino elegido" : "Elegir este destino"}
                  </button>
                </div>
              </div>
            </article>
          `;
        })
        .join("");

      grid.querySelectorAll(".btn-seleccionar").forEach((btn) => {
        btn.addEventListener("click", () => {
          const encontrado = DESTINOS.adultos.find((item) => item.id === btn.getAttribute("data-id"));
          if (encontrado) seleccionarDestinoAdultos(encontrado);
        });
      });
    }

    inputBusqueda.addEventListener("input", renderizarTarjetas);
    selectAccesibilidad.addEventListener("change", renderizarTarjetas);
    btnLimpiar.addEventListener("click", () => {
      inputBusqueda.value = "";
      selectAccesibilidad.value = "todos";
      renderizarTarjetas();
    });

    // Implementación de Síntesis de Voz del navegador (con respaldo visual simulado)
    btnLeer.addEventListener("click", () => {
      const mensajeLectura = destinoSeleccionado
        ? `Bienvenido a Turismo Perú, sección Viaja con tranquilidad. Tiene seleccionado ${destinoSeleccionado.nombre}, con ${destinoSeleccionado.accesibilidadLabel} y ${destinoSeleccionado.esfuerzo}`
        : "Bienvenido a Turismo Perú, sección Viaja con tranquilidad. Puede elegir entre Arequipa, Lima o Trujillo con proveedores verificados.";

      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(mensajeLectura);
        utterance.lang = "es-PE";
        utterance.rate = 0.92;
        window.speechSynthesis.speak(utterance);
        etiquetaModoVoz.textContent = "Voz activa del navegador";
        estadoVoz.textContent = `Leyendo en voz alta: "${mensajeLectura}"`;
      } else {
        etiquetaModoVoz.textContent = "Simulación de lectura (navegador sin audio)";
        estadoVoz.textContent = `[Lectura simulada]: ${mensajeLectura}`;
      }
    });

    // Reconocimiento de voz o simulación claramente identificada
    btnMicrofono.addEventListener("click", () => {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.lang = "es-PE";
        estadoVoz.textContent = "Escuchando... Diga por ejemplo: Arequipa, Lima o Trujillo.";

        recognition.onresult = (event) => {
          const transcripcion = event.results[0][0].transcript;
          inputBusqueda.value = transcripcion;
          renderizarTarjetas();
          estadoVoz.textContent = `Usted dijo: "${transcripcion}". Lista actualizada.`;
        };

        recognition.onerror = () => {
          // Respaldo simulado si no hay permisos de micrófono
          inputBusqueda.value = "Lima";
          renderizarTarjetas();
          etiquetaModoVoz.textContent = "Simulación de voz activada";
          estadoVoz.textContent =
            "Simulación de voz (micrófono no disponible): Se aplicó búsqueda por voz para 'Lima'.";
        };

        recognition.start();
      } else {
        inputBusqueda.value = "Arequipa";
        renderizarTarjetas();
        etiquetaModoVoz.textContent = "Simulación de voz activada";
        estadoVoz.textContent =
          "Simulación de voz (navegador incompatible con micrófono): Se buscó automáticamente 'Arequipa'.";
      }
    });

    btnIa.addEventListener("click", () => {
      const pref = selectIa.value;
      const sugerencias = {
        descanso:
          "<strong>Recomendación IA (Simulada):</strong> <em>Lima Colonial y Malecón de Miraflores</em> es ideal para descansar sin cambios de altitud, con paseos planos frente al mar.",
        gastronomia:
          "<strong>Recomendación IA (Simulada):</strong> <em>Centro Histórico de Arequipa</em> ofrece picanterías tradicionales con acceso en rampa y traslados directos puerta a puerta.",
        asistencia:
          "<strong>Recomendación IA (Simulada):</strong> <em>Ruta Moche en Trujillo</em> incluye operador verificado con guía permanente y pausas programadas cada 30 minutos."
      };
      respuestaIa.innerHTML = sugerencias[pref];
      respuestaIa.hidden = false;
    });

    // Botón principal: Solicitar ayuda
    btnPrincipal.addEventListener("click", () => {
      actualizarPasos(3);
      const infoDestino = destinoSeleccionado
        ? `<p><strong>Destino elegido:</strong> ${destinoSeleccionado.nombre} (${destinoSeleccionado.region})</p>
           <p><strong>Operador asignado:</strong> ${destinoSeleccionado.proveedor}</p>`
        : `<p><strong>Destino elegido:</strong> Aún sin definir (un asesor le ayudará a elegir por teléfono).</p>`;

      detalleConfirmacion.innerHTML = infoDestino;
      panelConfirmacion.hidden = false;
      mensajeFinalReserva.hidden = true;
      panelConfirmacion.scrollIntoView({ behavior: "smooth" });
    });

    seleccionarDestinoAdultos(DESTINOS.adultos[0]);
  }

  // ==========================================================================
  // MANEJO COMPARTIDO DE CONFIRMACIÓN Y CONTROL DE ERRORES
  // ==========================================================================
  function inicializarConfirmacion() {
    if (!formConfirmacion) return;

    btnModificarPlan.addEventListener("click", () => {
      panelConfirmacion.hidden = true;
      actualizarPasos(2);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    formConfirmacion.addEventListener("submit", (e) => {
      e.preventDefault();
      const inputNombre = document.getElementById("nombre-viajero");
      const errorNombre = document.getElementById("error-nombre-viajero");
      const nombre = inputNombre.value.trim();

      let valido = true;

      if (nombre.length < 3) {
        errorNombre.textContent = "Por favor, ingresa un nombre válido (mínimo 3 caracteres).";
        inputNombre.focus();
        valido = false;
      } else {
        errorNombre.textContent = "";
      }

      // Validación extra de teléfono en pantalla de adultos mayores
      const inputTelefono = document.getElementById("telefono-adulto");
      const errorTelefono = document.getElementById("error-telefono-adulto");
      let telefonoTexto = "";

      if (inputTelefono && errorTelefono) {
        const tel = inputTelefono.value.trim();
        if (!/^\d{9}$/.test(tel)) {
          errorTelefono.textContent = "Ingrese un número de teléfono válido de 9 dígitos.";
          if (valido) inputTelefono.focus();
          valido = false;
        } else {
          errorTelefono.textContent = "";
          telefonoTexto = ` • Teléfono: ${tel}`;
        }
      }

      if (!valido) return;

      const nombreDestino = destinoSeleccionado ? destinoSeleccionado.nombre : "Asesoría personalizada";
      const nombresSegmento = {
        jovenes: "Jóvenes y viajeros independientes",
        familias: "Familias con hijos pequeños",
        adultos: "Adultos mayores"
      };

      guardarReserva({
        destino: nombreDestino,
        segmento: nombresSegmento[segment],
        titular: nombre,
        detalleExtra: `Plan verificado${telefonoTexto}`,
        fecha: new Date().toLocaleDateString("es-PE")
      });

      mensajeFinalReserva.innerHTML = `
        <strong>¡Confirmación registrada con éxito!</strong><br>
        Titular: ${nombre} • Destino: ${nombreDestino}.<br>
        Puedes revisar este registro en la pestaña inferior <strong>"Viajes"</strong>. (Simulación educativa sin cobros reales).
      `;
      mensajeFinalReserva.hidden = false;
    });
  }

  // Inicialización general
  inicializarNavegacionInferior();
  inicializarConfirmacion();

  if (segment === "jovenes") inicializarJovenes();
  if (segment === "familias") inicializarFamilias();
  if (segment === "adultos") inicializarAdultos();
})();