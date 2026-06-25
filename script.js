
// Al inicio de tu script, carga lo que ya existe
let historicoEntregas = JSON.parse(localStorage.getItem('entregas_dar')) || [];

// Modifica tu función de inserción para que guarde:
function registrarEntregaPersistente(datos) {
    historicoEntregas.push(datos);
    localStorage.setItem('entregas_dar', JSON.stringify(historicoEntregas));
    renderizarDashboard();
}

let asignacionesRealizadas = [];

// Estado interno extendido según requerimientos de imagen_c50a48.jpg
let estadoPortafolio = {
    confirmadoBase: false,
    archivos: { alto: null, medio: null, bajo: null },
    estadoFlujo: 'En Edición'
};
function validarYEnviarPortafolio() {
    // 1. VALIDACIÓN ESTRICTA
    const inst = document.getElementById('input-instrumento')?.value.trim();
    const punt = document.getElementById('input-puntaje')?.value.trim();
    const just = document.getElementById('input-justificacion')?.value.trim();

    if (!estadoPortafolio.confirmadoBase) {
        alert('❌ Error: Debe confirmar los datos académicos iniciales.');
        return;
    }
    if (!inst || !punt || !just) {
        alert('❌ Error: Faltan campos obligatorios en la justificación pedagógica.');
        return;
    }
    if (!estadoPortafolio.archivos.alto || !estadoPortafolio.archivos.medio || !estadoPortafolio.archivos.bajo) {
        alert('❌ Bloqueo DAR: Debe cargar las 3 muestras (Alto, Medio, Bajo).');
        return;
    }

    // 2. CAPTURA DE DATOS
    const docente = document.getElementById('docente-text').innerText;
    const materia = document.getElementById('curso-text').innerText;
    const carrera = "Computación"; // Puedes cambiar esto según el select del registro

    // 3. INSERCIÓN DINÁMICA (Añade fila al Dashboard)
    const contenedor = document.getElementById('lista-carreras-dinamica');
    const nuevaFila = `
            <div class="flex flex-col lg:flex-row lg:justify-between lg:items-center pt-4 space-y-3 lg:space-y-0 animate-fade-in border-t border-gray-100">
                <div class="space-y-0.5">
                    <h4 class="font-black text-sm text-gray-900">Carrera de ${carrera}</h4>
                    <p class="text-xs text-gray-500">Materia: <strong class="text-gray-700">${materia}</strong></p>
                    <p class="text-[10px] text-gray-400 font-bold uppercase">Docente: ${docente}</p>
                </div>
                <div class="flex flex-wrap items-center gap-4">
                    <div class="flex items-center space-x-2 bg-gray-50 px-2 py-1 rounded-lg border border-gray-100">
                        <span class="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">Completo</span>
                        <div class="w-24 bg-gray-200 h-1.5 rounded-full overflow-hidden">
                            <div class="bg-emerald-500 h-full" style="width: 100%"></div>
                        </div>
                        <span class="text-[11px] font-mono font-bold text-gray-600">100%</span>
                    </div>
                    <div class="flex items-center space-x-1.5 text-[10px]">
                        <button class="px-2.5 py-1.5 bg-blue-50 text-[#008FD0] font-bold rounded-lg border">Verificar Cobertura</button>
                        <button class="px-2.5 py-1.5 bg-emerald-600 text-white font-bold rounded-lg">Exportar Evidencias</button>
                        <button class="px-2 py-1.5 text-gray-400 hover:text-gray-600">📁 Histórico</button>
                    </div>
                </div>
            </div>
        `;
    contenedor.insertAdjacentHTML('beforeend', nuevaFila);

    // 4. ACTUALIZACIÓN DE CONTADORES (Dashboard)
    const elEntregados = document.getElementById('dash-entregados');
    const elDesarrollo = document.getElementById('dash-desarrollo');

    let valorActual = parseInt(elEntregados.innerText);
    let desarrolloActual = parseInt(elDesarrollo.innerText);

    elEntregados.innerHTML = (valorActual + 1) + ' <span class="text-xs font-normal text-gray-400">(45.2%)</span>';
    elDesarrollo.innerText = (desarrolloActual - 1);

    // 5. CIERRE DE FLUJO
    alert('🚀 ¡Éxito! El portafolio ha sido validado, firmado digitalmente y enviado al módulo DAR.');
    cambiarPantalla('dashboard');
}

const baseDatosExcel = {
    "Computación": {
        "SOFG1007": {
            nombre: "INGENIERÍA DE SOFTWARE I",
            ras: [
                { num: "3.a", palabra: "Comunicación Eficaz", desc: "Habilidad para comunicarse efectivamente en español con diversas audiencias de forma oral y escrita, garantizando la correcta estructuración de ideas y la defensa argumentada de soluciones técnicas de ingeniería." },
                { num: "2", palabra: "Diseño en ingeniería", desc: "Diseñar, implementar y evaluar una solución basada en computación para cumplir con un conjunto de requisitos." }
            ]
        },
        "CCPG1034": {
            nombre: "ESTRUCTURAS DE DATOS",
            ras: [
                { num: "1", palabra: "Resolución de problemas", desc: "Analizar un problema computacional complejo y aplicar principios de computación y otras disciplinas relevantes." },
                { num: "6", palabra: "Desarrollo de experimentos", desc: "Aplicar teoría de ciencias computacionales y fundamentos de desarrollo de software para producir soluciones basadas en computación" }
            ]
        }
    },
    "Mecatrónica": {
        "MCTG1011": {
            nombre: "ACTUADORES MECATRÓNICOS",
            ras: [
                { num: "3.a", palabra: "Comunicación en español", desc: "Habilidad para comunicarse efectivamente en español con diversas audiencias (forma oral y escrita)." }
            ]
        }
    }
};

const tareasCanvasMock = {
    tarea1: {
        titulo: "Proyecto Técnico Final: Arquitectura de Software",
        enunciado: "Desarrollar la documentación técnica del sistema incluyendo diagramas de componentes, justificación de patrones arquitectónicos y diseño de la persistencia de datos.",
        rubrica: "Rúbrica Institucional de Proyectos (Estructura 50%, Defensa Oral 50%)",
        calificaciones: 34,
        completud: "Completa"
    },
    tarea2: {
        titulo: "Taller Práctico: Modelado de Casos de Uso",
        enunciado: "Estructurar diagramas detallados y descripciones extendidas para los actores primarios de la plataforma transaccional.",
        rubrica: "No asignada en Canvas",
        calificaciones: 34,
        completud: "Falta Rúbrica"
    }
};

function cambiarPantalla(id) {
    document.querySelectorAll('.seccion-pantalla').forEach(p => p.classList.add('hidden'));
    document.getElementById('pantalla-' + id).classList.remove('hidden');

    // DM-EJE-06: Al volver a entrar a la pantalla, simula recuperación del último avance guardado
    if (id === 'ejecucion' && estadoPortafolio.estadoFlujo === 'En Progreso') {
        console.log("Recuperando estado previo del portafolio...");
    }
}

function actualizarMateriasPorCarrera() {
    const carrera = document.getElementById('reg-carrera').value;
    const selectMat = document.getElementById('reg-materia');
    const selectRA = document.getElementById('reg-ra');
    selectMat.innerHTML = '<option value="">-- Seleccione una asignatura --</option>';
    selectRA.innerHTML = '<option value="">-- Seleccione una asignatura --</option>';
    selectRA.disabled = true;

    if (!carrera || !baseDatosExcel[carrera]) { selectMat.disabled = true; return; }
    selectMat.disabled = false;
    Object.keys(baseDatosExcel[carrera]).forEach(codigo => {
        const opt = document.createElement('option');
        opt.value = codigo;
        opt.innerText = `${codigo} - ${baseDatosExcel[carrera][codigo].nombre}`;
        selectMat.appendChild(opt);
    });
}

function actualizarRAsPorMateria() {
    const carrera = document.getElementById('reg-carrera').value;
    const codigoMat = document.getElementById('reg-materia').value;
    const selectRA = document.getElementById('reg-ra');
    selectRA.innerHTML = "";

    if (!codigoMat || !baseDatosExcel[carrera][codigoMat]) { selectRA.disabled = true; return; }
    selectRA.disabled = false;
    baseDatosExcel[carrera][codigoMat].ras.forEach(ra => {
        const opt = document.createElement('option');
        opt.value = JSON.stringify(ra);
        opt.innerText = `[RA ${ra.num}] ${ra.palabra}`;
        selectRA.appendChild(opt);
    });
}

function procesarInstanciacionGlobal() {
    const carrera = document.getElementById('reg-carrera').value;
    const codigoMat = document.getElementById('reg-materia').value;
    const doc = document.getElementById('reg-docente').value.trim();
    const par = document.getElementById('reg-paralelo').value.trim();
    const mal = document.getElementById('reg-malla').value.trim();
    const raStr = document.getElementById('reg-ra').value;

    if (!carrera || !codigoMat || !doc || !par || !mal || !raStr) {
        alert("❌ Todos los campos son obligatorios.");
        return;
    }

    const raData = JSON.parse(raStr);
    const nombreMat = baseDatosExcel[carrera][codigoMat].nombre;

    document.getElementById('docente-text').innerText = doc;
    document.getElementById('curso-text').innerText = `${nombreMat} (${codigoMat})`;
    document.getElementById('paralelo-text').innerText = `${par} / ${mal}`;
    document.getElementById('ra-title-text').innerText = `RA ${raData.num}. ${raData.palabra}`;
    document.getElementById('ra-desc-text').innerText = `"${raData.desc}"`;

    alert(`🚀 Plan asignado al entorno del Docente (${doc}).`);
    cambiarPantalla('ejecucion');
}

// CONTROLADORES ESPECÍFICOS DE LAS HISTORIAS DE USUARIO (IMAGEN image_c50a48.jpg)

// HU-DOC-001: Solicitud de ajuste de dato precargado
function solicitarAjusteBase() {
    const observacion = prompt("Detalle el error detectado en los datos precargados para notificar al administrador:");
    if (observacion) {
        alert("✓ Solicitud enviada. El administrador atenderá la corrección del dato precargado.");
    }
}

// HU-DOC-001: Confirmación de datos correctos
function confirmarDatosCorrectos() {
    estadoPortafolio.confirmadoBase = true;
    document.getElementById('btn-confirmar-datos').className = "text-xs bg-emerald-600 text-white font-semibold px-4 py-1.5 rounded-lg transition shadow-sm cursor-not-allowed";
    document.getElementById('btn-confirmar-datos').innerText = "✓ Datos Confirmados";
    alert("El sistema registró la confirmación y permitirá continuar con la elaboración.");
}

// HU-DOC-004: Registro o adjunto de política del curso
function manejarPoliticaCurso() {
    const input = document.getElementById('file-politica');
    if (input.files.length > 0) {
        estadoPortafolio.politicaCurso = input.files[0].name;
        document.getElementById('label-politica').className = "text-xs text-emerald-600 font-bold font-mono";
        document.getElementById('label-politica').innerText = `✓ Asociado: ${input.files[0].name}`;
        actualizarFilaEvidenciasVisuales();
    }
}

// DM-EJE-02 / DM-EJE-03: Ver detalle de la tarea de Canvas y asociar a un RA
function verDetalleTarea(key) {
    const data = tareasCanvasMock[key];
    const box = document.getElementById('detalle-canvas-box');

    box.innerHTML = `
                <div class="space-y-2">
                    <h4 class="font-bold text-gray-900 text-xs">${data.titulo}</h4>
                    <p class="text-[11px] text-gray-600 leading-tight"><span class="font-bold text-gray-400">ENUNCIADO:</span> ${data.enunciado}</p>
                    <p class="text-[11px] text-gray-600"><span class="font-bold text-gray-400">RÚBRICA:</span> ${data.rubrica}</p>
                    <p class="text-[11px] text-gray-600"><span class="font-bold text-gray-400">CALIFICACIONES:</span> ${data.calificaciones} estudiantes evaluados</p>
                </div>
                <div class="pt-2 border-t flex items-center justify-between">
                    <span class="text-[10px] italic ${data.completud === 'Completa' ? 'text-gray-400' : 'text-amber-600 font-medium'}">
                        ${data.completud === 'Completa' ? '✓ Cumple regla de integridad' : '⚠ Advertencia: Tarea incompleta'}
                    </span>
                    <button onclick="asociarTareaAlRA('${key}')" class="bg-espol-blue hover:bg-blue-700 text-white text-[11px] font-bold px-3 py-1.5 rounded transition">
                        Asociar Actividad al RA
                    </button>
                </div>
            `;
}

function asociarTareaAlRA(key) {
    estadoPortafolio.tareaAsociadaCanvas = tareasCanvasMock[key];
    alert(`✓ Tarea vinculada con éxito. El sistema indexará la rúbrica y enunciados de: "${tareasCanvasMock[key].titulo}"`);
    registrarAvanceProgreso();
}

// DM-EJE-04: Transición de catálogo de estados de avance (En Edición -> En Progreso)
function registrarAvanceProgreso() {
    if (estadoPortafolio.estadoFlujo === 'En Edición') {
        estadoPortafolio.estadoFlujo = 'En Progreso';
        const badge = document.getElementById('badge-estado-docente');
        badge.innerText = "Estado: En Progreso";
        badge.className = "text-xs bg-blue-100 text-blue-800 font-semibold px-3 py-1 rounded-full border border-blue-200 transition-all duration-300";
    }
}

// DM-EJE-05: Carga de muestras calificadas (Display Material) + Validación de archivos
function manejarSubidaArchivo(nivel) {
    const input = document.getElementById(`file-${nivel}`);
    const label = document.getElementById(`label-${nivel}`);
    const tarjeta = document.getElementById(`card-${nivel}`);

    if (input.files && input.files.length > 0) {
        const file = input.files[0];

        // Validación de extensiones permitidas y tamaño (DM-EJE-05 - Escenario 5)
        if (file.type !== "application/pdf") {
            alert("❌ Archivo denegado. Solo se permiten documentos en formato PDF.");
            input.value = "";
            return;
        }
        if (file.size > 15 * 1024 * 1024) { // Max 15MB
            alert("❌ El tamaño del archivo supera el límite permitido instituncional de 15MB.");
            input.value = "";
            return;
        }

        estadoPortafolio.archivos[nivel] = file.name;
        label.innerText = `✓ ${file.name}`;
        label.className = "text-[11px] font-mono text-gray-700 font-semibold truncate px-1";

        let borderStyle = nivel === 'alto' ? 'border-emerald-300 bg-emerald-50/30' : (nivel === 'medio' ? 'border-amber-300 bg-amber-50/30' : 'border-red-300 bg-red-50/30');
        tarjeta.className = `border-2 border-dashed ${borderStyle} p-4 rounded-xl text-center flex flex-col justify-between h-40 shadow-sm transition-colors`;

        registrarAvanceProgreso();
        actualizarFilaEvidenciasVisuales();
    }
}

// DM-EJE-05 - Escenario 6: Visualización de las evidencias en un listado interno
function actualizarFilaEvidenciasVisuales() {
    const wrapper = document.getElementById('lista-evidencias-cargadas');
    const ul = document.getElementById('ul-evidencias');
    ul.innerHTML = "";
    let counter = 0;

    if (estadoPortafolio.politicaCurso) {
        ul.innerHTML += `<li><strong>Política del Curso:</strong> ${estadoPortafolio.politicaCurso}</li>`;
        counter++;
    }
    Object.keys(estadoPortafolio.archivos).forEach(n => {
        if (estadoPortafolio.archivos[n]) {
            ul.innerHTML += `<li class="capitalize"><strong>Muestra Rendimiento ${n}:</strong> ${estadoPortafolio.archivos[n]}</li>`;
            counter++;
        }
    });

    if (counter > 0) wrapper.classList.remove('hidden');
}

// DM-EJE-06: Guardado Parcial de asociaciones y anexos
function guardarProgresoBorrador(mostrarAlerta = true) {
    localStorage.setItem('espol_portafolio_draft', JSON.stringify(estadoPortafolio));
    if (mostrarAlerta) alert("💾 Progreso guardado de manera local. Se conservarán asociaciones de tareas, cuestionarios y anexos.");
}

// DM-EJE-07: Vista previa del portafolio consolidado y control de calidad visual
function abrirPrevisualizacionConsolidado() {
    document.getElementById('p-materia').innerText = document.getElementById('curso-text').innerText;
    document.getElementById('p-docente').innerText = document.getElementById('docente-text').innerText;
    document.getElementById('p-ra').innerText = document.getElementById('ra-title-text').innerText;

    const inst = document.getElementById('input-instrumento').value.trim();
    const just = document.getElementById('input-justificacion').value.trim();

    document.getElementById('p-instrumento').innerText = inst ? inst : "No especificado";
    document.getElementById('p-justificacion').innerText = just ? just : "No especificado";

    // Verificar si existen secciones vacías o advertencias (Escenario 2)
    const alertBox = document.getElementById('preview-alert-box');
    if (!inst || !just || !estadoPortafolio.archivos.alto || !estadoPortafolio.archivos.medio || !estadoPortafolio.archivos.bajo) {
        alertBox.classList.remove('hidden');
    } else {
        alertBox.classList.add('hidden');
    }

    // Renderizado de archivos adjuntos
    const fileBox = document.getElementById('p-archivos-box');
    fileBox.innerHTML = "";
    if (estadoPortafolio.politicaCurso) fileBox.innerHTML += `<div class="p-2 bg-gray-100 rounded">📄 Política: ${estadoPortafolio.politicaCurso}</div>`;
    Object.keys(estadoPortafolio.archivos).forEach(n => {
        if (estadoPortafolio.archivos[n]) fileBox.innerHTML += `<div class="p-2 bg-gray-100 rounded capitalize">📄 Muestra ${n}: ${estadoPortafolio.archivos[n]}</div>`;
    });

    document.getElementById('modal-previsualizacion').classList.remove('hidden');
}

function cerrarPrevisualizacion() {
    document.getElementById('modal-previsualizacion').classList.add('hidden'); // Retorno a edición (Escenario 3)
}

// VALIDACIÓN INSTITUCIONAL COMPLETA ANTES DE ENVIAR (DM-EJE-05 - Escenario 4)


/**
 * Inyecta un nuevo registro en el Dashboard manteniendo los existentes
 */
function agregarNuevaCarreraAlDashboard(nombreCarrera, nombreMateria, docente) {
    const contenedor = document.getElementById('lista-carreras-dinamica');

    // Creamos el nuevo bloque HTML siguiendo EXACTAMENTE tu estructura original
    const nuevaFila = `
        <div class="flex flex-col lg:flex-row lg:justify-between lg:items-center pt-4 space-y-3 lg:space-y-0 animate-fade-in">
            <div class="space-y-0.5">
                <h4 class="font-black text-sm text-gray-900">Carrera de ${nombreCarrera}</h4>
                <p class="text-xs text-gray-500">Materia: <strong class="text-gray-700">${nombreMateria}</strong></p>
                <p class="text-[10px] text-gray-400 font-bold uppercase">Docente: ${docente}</p>
            </div>
            <div class="flex flex-wrap items-center gap-4">
                <div class="flex items-center space-x-2 bg-gray-50 px-2 py-1 rounded-lg border border-gray-100">
                    <span class="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">Completo</span>
                    <div class="w-24 bg-gray-200 h-1.5 rounded-full overflow-hidden">
                        <div class="bg-emerald-500 h-full" style="width: 100%"></div>
                    </div>
                    <span class="text-[11px] font-mono font-bold text-gray-600">100%</span>
                </div>
                <div class="flex items-center space-x-1.5 text-[10px]">
                    <button class="px-2.5 py-1.5 bg-blue-50 text-[#008FD0] font-bold rounded-lg border">Verificar</button>
                    <button class="px-2.5 py-1.5 bg-emerald-600 text-white font-bold rounded-lg">Exportar</button>
                    <button class="px-2 py-1.5 text-gray-400 hover:text-gray-600">📁 Histórico</button>
                </div>
            </div>
        </div>
    `;

    // Inyectamos al final del contenedor existente
    contenedor.insertAdjacentHTML('beforeend', nuevaFila);
}

/**
 * Actualiza los contadores de arriba (18 -> 19, 14 -> 13)
 */
function actualizarContadoresDashboard() {
    // Actualizar Entregados
    const elEntregados = document.getElementById('dash-entregados');
    let valorActual = parseInt(elEntregados.innerText);
    elEntregados.innerHTML = (valorActual + 1) + ' <span class="text-xs font-normal text-gray-400">(45.2%)</span>';

    // Actualizar En Desarrollo
    const elDesarrollo = document.getElementById('dash-desarrollo');
    let desarrolloActual = parseInt(elDesarrollo.innerText);
    elDesarrollo.innerText = (desarrolloActual - 1);
}
function supervisarCumplimientoInstitucional() {
    //buscar todos los que tengan menos del 100% de progreso
    const pendientes = document.querySelectorAll('[id^="bar-"][style*="width: 65%"]');

    if (confirm(`⚠️ Se enviarán correos automáticos a ${pendientes.length} docentes con portafolios incompletos. ¿Confirmar?`)) {
        alert("✅ Notificaciones enviadas. Se ha generado un reporte de auditoría en el módulo de seguimiento.");
    }
}


