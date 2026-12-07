document.addEventListener('DOMContentLoaded', () => {
    // --- NAVEGACIÓN ENTRE APARTADOS Y MENÚ MÓVIL ---
    const navBtns = document.querySelectorAll('.nav-btn');
    const secciones = document.querySelectorAll('.seccion');
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('open');
    });

    navBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            navBtns.forEach(b => b.classList.remove('active'));
            secciones.forEach(s => s.classList.remove('active'));

            btn.classList.add('active');
            const targetId = btn.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');

            // Cerrar menú en móvil tras seleccionar
            navLinks.classList.remove('open');
        });
    });

    // --- DATOS INICIALES: MONITOREO DE BUSES (NIVEL 2 Y 3) ---
    let busesData = [
        { id: 'Bus 101', ruta: 'Línea Azul', estado: 'cerca', etiqueta: 'Cerca (2 min)', ubicacion: 'A 300m de Estación Central', posX: 46 },
        { id: 'Bus 204', ruta: 'Expreso Sur', estado: 'retrasado', etiqueta: 'Retrasado (+12 min)', ubicacion: 'Congestión en Av. Principal', posX: 25 },
        { id: 'Bus 309', ruta: 'Ruta Centro', estado: 'en-ruta', etiqueta: 'En ruta', ubicacion: 'Rumbo a Terminal Sur', posX: 72 },
        { id: 'Bus 412', ruta: 'Troncal Norte', estado: 'cerca', etiqueta: 'Cerca (1 min)', ubicacion: 'Llegando a Paradero Norte', posX: 14 }
    ];

    const mapaSimulado = document.getElementById('mapaSimulado');
    const listaBuses = document.getElementById('listaBuses');
    const filtroEstadoBus = document.getElementById('filtroEstadoBus');
    const btnSimularMovimiento = document.getElementById('btnSimularMovimiento');

    function renderizarMonitoreo() {
        // Limpiar marcadores previos en mapa
        document.querySelectorAll('.bus-marker').forEach(m => m.remove());
        listaBuses.innerHTML = '';

        const filtro = filtroEstadoBus.value;

        busesData.forEach(bus => {
            // Dibujar en el mapa en tiempo real
            const marker = document.createElement('div');
            marker.className = `bus-marker ${bus.estado}`;
            marker.style.left = `${bus.posX}%`;
            marker.textContent = `🚌 ${bus.id}`;
            marker.title = `${bus.id} (${bus.ruta}) - ${bus.ubicacion}`;
            mapaSimulado.appendChild(marker);

            // Filtrar y dibujar tarjetas de estado (Tercer nivel)
            if (filtro === 'todos' || bus.estado === filtro) {
                const item = document.createElement('div');
                item.className = `bus-item ${bus.estado}`;
                item.innerHTML = `
                    <div class="bus-item-header">
                        <span>${bus.id} - ${bus.ruta}</span>
                        <span class="tag-estado tag-${bus.estado}">${bus.etiqueta}</span>
                    </div>
                    <p>📍 ${bus.ubicacion}</p>
                `;
                listaBuses.appendChild(item);
            }
        });
    }

    filtroEstadoBus.addEventListener('change', renderizarMonitoreo);

    btnSimularMovimiento.addEventListener('click', () => {
        busesData = busesData.map(bus => {
            let nuevaPos = bus.posX + Math.floor(Math.random() * 12) + 4;
            if (nuevaPos > 88) nuevaPos = 12;
            return { ...bus, posX: nuevaPos };
        });
        renderizarMonitoreo();
    });

    // --- APARTADO 2: FRECUENCIAS Y RETRASOS ---
    const alertasRetraso = [
        { unidad: 'Bus 204 - Expreso Sur', frecuencia: 'Cada 10 min', retraso: '+12 min', motivo: 'Tráfico intenso por accidente vial', estado: 'Activo' },
        { unidad: 'Bus 108 - Línea Verde', frecuencia: 'Cada 15 min', retraso: '+7 min', motivo: 'Alta demanda de pasajeros en hora punta', estado: 'Activo' },
        { unidad: 'Bus 309 - Ruta Centro', frecuencia: 'Cada 8 min', retraso: '0 min', motivo: 'Operando dentro de frecuencia normal', estado: 'Normal' }
    ];

    const tablaRetrasosBody = document.getElementById('tablaRetrasosBody');

    function renderizarRetrasos() {
        tablaRetrasosBody.innerHTML = '';
        alertasRetraso.forEach(item => {
            const tr = document.createElement('tr');
            const colorEstado = item.estado === 'Activo' ? 'color: #dc2626; font-weight: 600;' : 'color: #059669; font-weight: 600;';
            tr.innerHTML = `
                <td><strong>${item.unidad}</strong></td>
                <td>${item.frecuencia}</td>
                <td>${item.retraso}</td>
                <td>${item.motivo}</td>
                <td style="${colorEstado}">${item.estado}</td>
            `;
            tablaRetrasosBody.appendChild(tr);
        });
    }

    // --- APARTADO 3: AVISO DE PASAJERO ---
    const avisosPasajeros = [
        { bus: 'Bus 204 - Expreso Sur', tipo: 'Demora', detalle: 'Demora aproximada de 12 minutos por congestión vehicular.', hora: 'Hace 5 min' },
        { bus: 'Bus 309 - Ruta Centro', tipo: 'Cambio de ruta', detalle: 'Desvío por Av. Secundaria debido a mantenimiento vial.', hora: 'Hace 18 min' }
    ];

    const formAvisoPasajero = document.getElementById('formAvisoPasajero');
    const contenedorAvisos = document.getElementById('contenedorAvisos');

    function renderizarAvisos() {
        contenedorAvisos.innerHTML = '';
        avisosPasajeros.forEach(aviso => {
            const clasePill = aviso.tipo === 'Demora' ? 'pill-demora' : 'pill-ruta';
            const card = document.createElement('div');
            card.className = 'alerta-card';
            card.innerHTML = `
                <div class="alerta-card-top">
                    <strong>${aviso.bus}</strong>
                    <span class="pill ${clasePill}">${aviso.tipo}</span>
                </div>
                <p>${aviso.detalle}</p>
                <span class="alerta-meta">Publicado: ${aviso.hora}</span>
            `;
            contenedorAvisos.appendChild(card);
        });
    }

    formAvisoPasajero.addEventListener('submit', (e) => {
        e.preventDefault();
        const bus = document.getElementById('busAviso').value;
        const tipo = document.getElementById('tipoAviso').value;
        const detalle = document.getElementById('detalleAviso').value.trim();

        avisosPasajeros.unshift({
            bus,
            tipo,
            detalle,
            hora: 'Justo ahora'
        });

        renderizarAvisos();
        formAvisoPasajero.reset();
    });

    // --- APARTADO 4: INCIDENCIAS (PASAJEROS Y CONDUCTORES) ---
    const incidenciasLista = [
        { dirigido: 'Pasajeros y Conductores', unidad: 'Bus 204', gravedad: 'Alta', descripcion: 'Cierre de carril exclusivo en cruce norte. Conductores tomar vía alterna; pasajeros considerar tiempo extra.', hora: '10:15 AM' },
        { dirigido: 'Conductores', unidad: 'Todas las rutas', gravedad: 'Media', descripcion: 'Calzada húmeda por llovizna en zona sur. Reducir velocidad preventiva.', hora: '09:30 AM' }
    ];

    const formIncidencia = document.getElementById('formIncidencia');
    const contenedorIncidencias = document.getElementById('contenedorIncidencias');

    function renderizarIncidencias() {
        contenedorIncidencias.innerHTML = '';
        incidenciasLista.forEach(inc => {
            const claseGravedad = inc.gravedad === 'Alta' ? 'pill-alta' : (inc.gravedad === 'Media' ? 'pill-media' : 'pill-baja');
            const card = document.createElement('div');
            card.className = 'alerta-card';
            card.innerHTML = `
                <div class="alerta-card-top">
                    <strong>Para: ${inc.dirigido} (${inc.unidad})</strong>
                    <span class="pill ${claseGravedad}">Prioridad ${inc.gravedad}</span>
                </div>
                <p>${inc.descripcion}</p>
                <span class="alerta-meta">Reportado: ${inc.hora}</span>
            `;
            contenedorIncidencias.appendChild(card);
        });
    }

    formIncidencia.addEventListener('submit', (e) => {
        e.preventDefault();
        const dirigido = document.getElementById('dirigidoIncidencia').value;
        const unidad = document.getElementById('unidadIncidencia').value.trim();
        const gravedad = document.getElementById('gravedadIncidencia').value;
        const descripcion = document.getElementById('descripcionIncidencia').value.trim();

        const ahora = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        incidenciasLista.unshift({
            dirigido,
            unidad,
            gravedad,
            descripcion,
            hora: ahora
        });

        renderizarIncidencias();
        formIncidencia.reset();
    });

    // Inicializar vistas
    renderizarMonitoreo();
    renderizarRetrasos();
    renderizarAvisos();
    renderizarIncidencias();
});
