:root {
    --primary: #0f4c81;
    --primary-dark: #093154;
    --accent: #00a8e8;
    --bg-body: #f4f7fa;
    --bg-card: #ffffff;
    --text-main: #1e293b;
    --text-muted: #64748b;
    --border: #e2e8f0;
    --success: #10b981;
    --warning: #f59e0b;
    --danger: #ef4444;
    --shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
}

* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
}

body {
    background-color: var(--bg-body);
    color: var(--text-main);
    line-height: 1.5;
}

/* NAVEGACIÓN */
.navbar {
    background-color: var(--primary);
    color: #fff;
    padding: 0.9rem 5%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    position: sticky;
    top: 0;
    z-index: 1000;
    box-shadow: 0 2px 10px rgba(0,0,0,0.15);
}

.logo {
    display: flex;
    align-items: center;
    gap: 0.6rem;
}

.logo-icon {
    font-size: 1.6rem;
}

.logo h1 {
    font-size: 1.4rem;
    font-weight: 700;
    letter-spacing: 0.5px;
}

.logo span {
    color: var(--accent);
}

.nav-links {
    display: flex;
    gap: 0.5rem;
}

.nav-btn {
    background: transparent;
    border: none;
    color: #cbd5e1;
    padding: 0.6rem 1rem;
    border-radius: 6px;
    cursor: pointer;
    font-size: 0.95rem;
    font-weight: 500;
    transition: all 0.25s ease;
}

.nav-btn:hover {
    background: rgba(255, 255, 255, 0.1);
    color: #fff;
}

.nav-btn.active {
    background: var(--accent);
    color: #fff;
    font-weight: 600;
}

.menu-toggle {
    display: none;
    background: transparent;
    border: none;
    color: #fff;
    font-size: 1.6rem;
    cursor: pointer;
}

/* CONTENEDOR PRINCIPAL */
.container {
    max-width: 1280px;
    margin: 1.5rem auto;
    padding: 0 1rem;
}

.seccion {
    display: none;
    animation: fadeIn 0.3s ease;
}

.seccion.active {
    display: block;
}

@keyframes fadeIn {
    from { opacity: 0; transform: translateY(6px); }
    to { opacity: 1; transform: translateY(0); }
}

.seccion-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 1.2rem;
    padding-bottom: 0.6rem;
    border-bottom: 2px solid var(--border);
}

.seccion-header h2 {
    font-size: 1.5rem;
    color: var(--primary-dark);
}

.badge-live {
    background: rgba(16, 185, 129, 0.15);
    color: var(--success);
    padding: 0.3rem 0.8rem;
    border-radius: 20px;
    font-size: 0.85rem;
    font-weight: 600;
}

/* TARJETAS Y GRIDS */
.card {
    background: var(--bg-card);
    border-radius: 12px;
    padding: 1.4rem;
    box-shadow: var(--shadow);
    border: 1px solid var(--border);
    margin-bottom: 1.5rem;
}

.card h3 {
    font-size: 1.1rem;
    margin-bottom: 1rem;
    color: var(--primary);
}

.grid-monitoreo {
    display: grid;
    grid-template-columns: 1.6fr 1fr;
    gap: 1.5rem;
}

.grid-dos-columnas {
    display: grid;
    grid-template-columns: 1fr 1.2fr;
    gap: 1.5rem;
}

/* MAPA EN TIEMPO REAL */
.mapa-simulado {
    position: relative;
    height: 340px;
    background: #e2e8f0;
    background-image: 
        radial-gradient(#cbd5e1 1.5px, transparent 1.5px),
        linear-gradient(to right, #f8fafc 1px, transparent 1px),
        linear-gradient(to bottom, #f8fafc 1px, transparent 1px);
    background-size: 20px 20px, 40px 40px, 40px 40px;
    border-radius: 10px;
    border: 2px solid #cbd5e1;
    overflow: hidden;
    margin-bottom: 1rem;
}

.ruta-linea {
    position: absolute;
    top: 50%;
    left: 8%;
    right: 8%;
    height: 6px;
    background: var(--primary);
    border-radius: 4px;
    transform: translateY(-50%);
}

.paradero {
    position: absolute;
    top: 62%;
    transform: translateX(-50%);
    background: #fff;
    padding: 0.25rem 0.6rem;
    border-radius: 6px;
    font-size: 0.75rem;
    font-weight: 600;
    border: 1px solid var(--primary);
    color: var(--primary-dark);
    white-space: nowrap;
}

.bus-marker {
    position: absolute;
    top: 43%;
    transform: translate(-50%, -50%);
    background: var(--primary-dark);
    color: #fff;
    padding: 0.35rem 0.65rem;
    border-radius: 20px;
    font-size: 0.8rem;
    font-weight: 700;
    box-shadow: 0 3px 8px rgba(0,0,0,0.3);
    transition: left 0.8s ease-in-out;
    cursor: pointer;
    z-index: 5;
}

.bus-marker.cerca { background: var(--success); }
.bus-marker.retrasado { background: var(--danger); }

/* ESTADO DE BUSES (TERCER NIVEL) */
.filtros-bus {
    margin-bottom: 1rem;
}

.filtros-bus select {
    width: 100%;
    padding: 0.6rem;
    border-radius: 6px;
    border: 1px solid var(--border);
}

.lista-buses {
    display: flex;
    flex-direction: column;
    gap: 0.8rem;
    max-height: 310px;
    overflow-y: auto;
}

.bus-item {
    border: 1px solid var(--border);
    border-left: 5px solid var(--primary);
    border-radius: 8px;
    padding: 0.85rem;
    background: #f8fafc;
}

.bus-item.cerca { border-left-color: var(--success); }
.bus-item.retrasado { border-left-color: var(--danger); }

.bus-item-header {
    display: flex;
    justify-content: space-between;
    font-weight: 600;
    margin-bottom: 0.3rem;
}

.tag-estado {
    font-size: 0.75rem;
    padding: 0.15rem 0.5rem;
    border-radius: 4px;
    font-weight: 600;
}

.tag-cerca { background: #d1fae5; color: #065f46; }
.tag-en-ruta { background: #e0f2fe; color: #075985; }
.tag-retrasado { background: #fee2e2; color: #991b1b; }

.bus-item p {
    font-size: 0.85rem;
    color: var(--text-muted);
}

/* TABLA FRECUENCIAS Y RETRASOS */
.tabla-responsive {
    overflow-x: auto;
}

.tabla-datos {
    width: 100%;
    border-collapse: collapse;
    text-align: left;
    font-size: 0.92rem;
}

.tabla-datos th, .tabla-datos td {
    padding: 0.85rem;
    border-bottom: 1px solid var(--border);
}

.tabla-datos th {
    background: #f1f5f9;
    color: var(--primary-dark);
    font-weight: 600;
}

/* FORMULARIOS Y BOTONES */
.formulario .form-group {
    margin-bottom: 1rem;
}

.formulario label {
    display: block;
    font-size: 0.9rem;
    font-weight: 600;
    margin-bottom: 0.4rem;
    color: var(--text-main);
}

.formulario input,
.formulario select,
.formulario textarea {
    width: 100%;
    padding: 0.7rem;
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    font-size: 0.95rem;
}

.formulario input:focus,
.formulario select:focus,
.formulario textarea:focus {
    outline: none;
    border-color: var(--accent);
}

.btn-primario {
    width: 100%;
    padding: 0.8rem;
    background: var(--primary);
    color: #fff;
    border: none;
    border-radius: 8px;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.2s;
}

.btn-primario:hover {
    background: var(--primary-dark);
}

.btn-secundario {
    padding: 0.6rem 1rem;
    background: #e2e8f0;
    color: var(--text-main);
    border: none;
    border-radius: 6px;
    font-weight: 600;
    cursor: pointer;
}

.btn-secundario:hover {
    background: #cbd5e1;
}

/* TARJETAS DE AVISOS E INCIDENCIAS */
.lista-tarjetas {
    display: flex;
    flex-direction: column;
    gap: 0.9rem;
    max-height: 400px;
    overflow-y: auto;
}

.alerta-card {
    padding: 1rem;
    border-radius: 8px;
    border: 1px solid var(--border);
    background: #f8fafc;
}

.alerta-card-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.4rem;
}

.pill {
    font-size: 0.75rem;
    font-weight: 700;
    padding: 0.2rem 0.6rem;
    border-radius: 12px;
    text-transform: uppercase;
}

.pill-demora { background: #fef3c7; color: #92400e; }
.pill-ruta { background: #e0e7ff; color: #3730a3; }
.pill-alta { background: #fee2e2; color: #991b1b; }
.pill-media { background: #fef3c7; color: #92400e; }
.pill-baja { background: #d1fae5; color: #065f46; }

.alerta-card p {
    font-size: 0.9rem;
    margin-bottom: 0.4rem;
}

.alerta-meta {
    font-size: 0.78rem;
    color: var(--text-muted);
}

/* DISEÑO RESPONSIVO (MÓVIL Y TABLET) */
@media (max-width: 900px) {
    .grid-monitoreo,
    .grid-dos-columnas {
        grid-template-columns: 1fr;
    }
}

@media (max-width: 768px) {
    .menu-toggle {
        display: block;
    }

    .nav-links {
        display: none;
        flex-direction: column;
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: var(--primary-dark);
        padding: 1rem;
        gap: 0.5rem;
        box-shadow: 0 6px 12px rgba(0,0,0,0.2);
    }

    .nav-links.open {
        display: flex;
    }

    .nav-btn {
        text-align: left;
        width: 100%;
        padding: 0.8rem 1rem;
    }

    .mapa-simulado {
        height: 260px;
    }
}
