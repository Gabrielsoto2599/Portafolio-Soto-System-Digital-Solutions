/* ==========================================================
   LÓGICA MAESTRA: SOTO SYSTEM DIGITAL SOLUTION
   ========================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    /* ==========================================
     LÓGICA BLOQUE 0: GATEKEEPER / COOKIE GATE
     ========================================== */
    
    // Seleccionamos el botón de entrada y el contenedor del bloque 0
    const btnEntrar = document.getElementById('btn-activar-sesion');
    const bloqueGatekeeper = document.getElementById('bloque-0');
    
    // Si ambos elementos existen en el DOM, inicializamos el escucha de eventos
    if (btnEntrar && bloqueGatekeeper) {
        btnEntrar.addEventListener('click', () => {
            
            // Aseguramos que el bloque tenga transiciones nativas de Tailwind aplicadas
            bloqueGatekeeper.classList.add('transition-all', 'duration-700', 'ease-in-out');
            
            // Desvanecemos el bloque y deshabilitamos cualquier interacción del ratón
            bloqueGatekeeper.classList.add('opacity-0', 'pointer-events-none');
            
            // Una vez terminada la animación (700ms), lo removemos del flujo visual
            setTimeout(() => {
                bloqueGatekeeper.classList.add('hidden');
            }, 700);
        });
    }


/* ==========================================================
   LÓGICA BLOQUE 2: TRAYECTORIA Y STACK TECNOLÓGICO
   ========================================================== */

function inicializarTrayectoria() {
    // Sincronizamos con el ID real de tu Cuadro 2 ('cuadro-2')
    const contenedor = document.getElementById('cuadro-2');
    
    // Seleccionamos los elementos numéricos que van a incrementar
    const contadores = contenedor ? contenedor.querySelectorAll('.text-5xl.font-black') : [];

    // Función encargada de realizar la animación matemática de conteo
    const animarConteo = (elemento) => {
        const valorDestino = parseInt(elemento.innerText, 10);
        let valorActual = 0;
        // Calculamos la velocidad en base al número final para que terminen al mismo tiempo
        const duracionTotal = 1500; // 1.5 segundos de animación
        const intervaloTiempo = 30; // Actualización cada 30ms
        const pasos = duracionTotal / intervaloTiempo;
        const incremento = valorDestino / pasos;

        const timer = setInterval(() => {
            valorActual += incremento;
            if (valorActual >= valorDestino) {
                // Formateamos con un cero a la izquierda si el valor es menor a 10
                elemento.innerText = valorDestino < 10 ? `0${valorDestino}` : valorDestino;
                clearInterval(timer);
            } else {
                const valorRenderizado = Math.floor(valorActual);
                elemento.innerText = valorRenderizado < 10 ? `0${valorRenderizado}` : valorRenderizado;
            }
        }, intervaloTiempo);
    };

    // Configuramos el observador de intersección para disparar los efectos visuales
    const observer = new IntersectionObserver((entries, self) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // 1. Transición de desvanecimiento de la sección
                entry.target.classList.remove('opacity-0');
                entry.target.classList.add('opacity-100');

                // 2. Disparador del conteo numérico progresivo
                contadores.forEach(contador => animarConteo(contador));

                // Dejamos de observar para que la animación solo se ejecute la primera vez que se visualiza
                self.unobserve(entry.target);
            }
        });
    }, { 
        threshold: 0.15, // Se activa cuando el 15% de la sección es visible
        rootMargin: "0px 0px -50px 0px" // Margen de seguridad inferior
    });

    if (contenedor) {
        // Inicializamos la sección oculta y preparamos las clases de transición de Tailwind
        contenedor.classList.add('transition-all', 'duration-1000', 'opacity-0');
        observer.observe(contenedor);
        console.log("Sistema: Bloque 2 (Trayectoria) acoplado al observador de eventos.");
    }
}

// Ejecutamos la inicialización del módulo
inicializarTrayectoria();

/* ==========================================
     LÓGICA BLOQUE 3: EVIDENCIA TÉCNICA / PROYECTOS
     ========================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Seleccionamos todas las tarjetas de proyecto en el bloque 3
    const tarjetasProyecto = document.querySelectorAll('#cuadro-3 .group');

    tarjetasProyecto.forEach(tarjeta => {
        // Efecto al entrar el mouse
        tarjeta.addEventListener('mouseenter', () => {
            tarjeta.classList.add('shadow-[0px_0px_20px_rgba(59,130,246,0.3)]');
        });

        // Efecto al salir el mouse
        tarjeta.addEventListener('mouseleave', () => {
            tarjeta.classList.remove('shadow-[0px_0px_20px_rgba(59,130,246,0.3)]');
        });
    });

    console.log("Sistema: Bloque 3 inicializado. Interacción de tarjetas activa.");
});

/* ==========================================================
   LÓGICA BLOQUE 4: COMPARATIVA SAAS (EL VALOR)
   ========================================================== */

function inicializarComparativaSaaS() {
    // Seleccionamos las celdas de la columna premium (Soto System)
    const celdasPremium = document.querySelectorAll('#cuadro-4 table tbody tr td:nth-child(3)');

    celdasPremium.forEach(celda => {
        // Aseguramos que la celda tenga una transición fluida por CSS nativo
        celda.classList.add('transition-all', 'duration-300', 'ease-in-out');

        // Efecto de enfoque: Al entrar el mouse, iluminamos y damos presencia tecnológica
        celda.addEventListener('mouseenter', () => {
            // Removemos el color base y aplicamos el azul eléctrico corporativo con un sutil reajuste de tamaño
            celda.classList.remove('text-white', 'text-blue-400');
            celda.classList.add('text-blue-500', 'scale-[1.01]', 'font-black');
        });

        // Efecto de salida: Restauramos los valores premium del HTML original
        celda.addEventListener('mouseleave', () => {
            celda.classList.remove('text-blue-500', 'scale-[1.01]', 'font-black');
            
            // Evaluamos la celda para devolverle su color de marca exacto según el diseño
            if (celda.textContent.includes('99.9%')) {
                celda.classList.add('text-blue-400'); // Resalta el uptime final
            } else {
                celda.classList.add('text-white');
            }
        });
    });

    console.log("Sistema: Bloque 4 inicializado. Comparativa dinámica acoplada con Tailwind.");
}

// Ejecutamos la inicialización (Llamar idealmente dentro del DOMContentLoaded principal de tu app.js)
inicializarComparativaSaaS();

/* ==========================================================
   LÓGICA BLOQUE 5: GALERÍA DE EVIDENCIA VISUAL (LIGHTBOX NATIVO)
   ========================================================== */

function inicializarGaleriaEvidencia() {
    // Seleccionamos todos los contenedores de capturas en el Cuadro 5
    const capturas = document.querySelectorAll('#cuadro-5 .group');

    // Creamos dinámicamente el contenedor del Lightbox para no saturar tu HTML
    const lightbox = document.createElement('div');
    lightbox.id = 'soto-lightbox';
    // Estilos premium: Fondo oscuro traslúcido, centrado absoluto y oculto por defecto
    lightbox.className = 'fixed inset-0 bg-black/90 backdrop-blur-md z-[100] flex flex-col items-center justify-center opacity-0 pointer-events-none transition-all duration-300 ease-in-out';
    
    // Inyectamos la estructura del modal (Imagen expandida + Botón de cierre con icono)
    lightbox.innerHTML = `
        <div class="relative max-w-4xl max-h-[80vh] px-4 group">
            <button id="lightbox-close" class="absolute -top-12 right-4 text-gray-400 hover:text-white text-sm font-bold uppercase tracking-widest transition-colors flex items-center gap-1 cursor-pointer">
                <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
                Cerrar
            </button>
            <img id="lightbox-img" src="" alt="Vista Expandida" class="w-full h-full object-contain rounded-lg border border-gray-800 shadow-[0_0_50px_rgba(59,130,246,0.15)]">
            <p id="lightbox-caption" class="text-center text-gray-400 text-sm mt-4 font-sans italic"></p>
        </div>
    `;
    
    // Inyectamos el Lightbox al final del body
    document.body.appendChild(lightbox);

    const lightboxImg = lightbox.querySelector('#lightbox-img');
    const lightboxCaption = lightbox.querySelector('#lightbox-caption');
    const btnCerrar = lightbox.querySelector('#lightbox-close');

    // Funciones de control de estado del Modal
    const abrirLightbox = (src, alt, description) => {
        lightboxImg.src = src;
        lightboxImg.alt = alt;
        lightboxCaption.textContent = description;
        
        // Animación de entrada fluida mediante clases de Tailwind
        lightbox.classList.remove('opacity-0', 'pointer-events-none');
        lightbox.classList.add('opacity-100');
        document.body.style.overflow = 'hidden'; // Bloquea el scroll del fondo
    };

    const cerrarLightbox = () => {
        lightbox.classList.remove('opacity-100');
        lightbox.classList.add('opacity-0', 'pointer-events-none');
        document.body.style.overflow = ''; // Devuelve el scroll al portafolio
    };

    // Asignamos los escuchas de eventos a cada captura de la cuadrícula
    capturas.forEach(captura => {
        captura.addEventListener('click', () => {
            const imgElement = captura.querySelector('img');
            const titleElement = captura.querySelector('h3');
            const descElement = captura.querySelector('p');

            if (imgElement) {
                const src = imgElement.getAttribute('src');
                const alt = imgElement.getAttribute('alt') || 'Evidencia Técnica';
                const description = titleElement && descElement 
                    ? `${titleElement.textContent} — ${descElement.textContent}` 
                    : alt;
                
                abrirLightbox(src, alt, description);
                console.log(`Sistema: Inspección detallada activada para: ${alt}`);
            }
        });
    });

    // Eventos de cierre (Haciendo clic en el botón o fuera de la imagen)
    btnCerrar.addEventListener('click', cerrarLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) cerrarLightbox();
    });

    // Accesibilidad total: Cerrar el visor si se pulsa la tecla Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') cerrarLightbox();
    });

    console.log("Sistema: Bloque 5 inicializado. Galería con Lightbox nativo activa.");
}

// Inicialización modular autónoma
inicializarGaleriaEvidencia();


/* ==========================================================
   LÓGICA BLOQUE 6: APARICIÓN DE PERFIL (CEO & ARCHITECTURE)
   ========================================================== */

function inicializarAnimacionPerfil() {
    const cuadro6 = document.getElementById('cuadro-6');
    // Seleccionamos el nodo que se procesa en el PDF para animar sus componentes internos
    const targetProfile = document.getElementById('pdf-target-profile');

    if (!cuadro6 || !targetProfile) return;

    // Opciones del observador: se activa cuando el 20% de la sección entra en el viewport
    const observerOptions = {
        threshold: 0.2,
        rootMargin: "0px 0px -30px 0px"
    };

    const observer = new IntersectionObserver((entries, self) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Removemos los estados ocultos y disparamos la transición fluida de Tailwind
                targetProfile.classList.remove('opacity-0', 'translate-y-8');
                targetProfile.classList.add('opacity-100', 'translate-y-0');
                
                // Dejamos de observar la sección para que la animación se fije y no afecte futuros renders del PDF
                self.unobserve(entry.target);
                console.log("Sistema: Animación de perfil de fundador ejecutada con éxito.");
            }
        });
    }, observerOptions);

    // Preparación inicial del nodo mediante clases nativas de Tailwind:
    // Mantiene el contenedor listo, pero oculta y desplaza ligeramente el contenido para el efecto de entrada
    targetProfile.classList.add('transition-all', 'duration-1000', 'ease-out', 'opacity-0', 'translate-y-8');
    
    // Activamos la vigilancia del scroll sobre la sección
    observer.observe(cuadro6);
    console.log("Sistema: Bloque 6 inicializado. Observador de perfil activo.");
}

// Ejecutamos la inicialización modular de la sección
inicializarAnimacionPerfil();


/* ==========================================================
   LÓGICA BLOQUE 7: CONTACTO Y DISPARADOR PDF PRO DE PRODUCCIÓN
   ========================================================== */

function inicializarDisparadorDossier() {
    const btnPDF = document.getElementById('btn-descargar-dossier');
    if (!btnPDF) return;

    btnPDF.addEventListener('click', async () => {
        const { jsPDF } = window.jspdf;
        const textoOriginal = btnPDF.innerHTML;
        
        // 1. FEEDBACK VISUAL DE ALTO RENDIMIENTO
        btnPDF.innerHTML = `
            <svg class="animate-spin -ml-1 mr-2 h-4 w-4 text-white inline" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            </svg>
            Compilando Dossier Ejecutivo B2B...
        `;
        btnPDF.disabled = true;

        // 2. DETENER ANIMACIONES Y FORZAR VISIBILIDAD MÁXIMA EN EL DOM
        const cuadro2 = document.getElementById('cuadro-2');
        const perfilInterno = document.getElementById('pdf-target-profile');
        const logoAnimado = document.querySelector('.animate-float-rotate');

        if (cuadro2) cuadro2.classList.remove('opacity-0');
        if (perfilInterno) perfilInterno.classList.remove('opacity-0', 'translate-y-8');
        if (logoAnimado) logoAnimado.style.animation = 'none'; 

        // Dimensiones estándar A4 horizontales ejecutivas para Pitch Decks en pixeles
        const pdfWidth = 842;
        const pdfHeight = 595;
        const documentoPDF = new jsPDF('l', 'px', [pdfWidth, pdfHeight]);

        // Lista estrictamente ordenada de tus secciones para el dossier paginado
        const seccionesDossier = ['cuadro-1', 'cuadro-2', 'cuadro-3', 'cuadro-4', 'cuadro-5', 'cuadro-6', 'cuadro-7'];

        // Opciones de renderizado seguro optimizadas para evitar saturación de memoria de video
        const opcionesCaptura = {
            scale: 1.5, 
            useCORS: true, 
            backgroundColor: "#000000", 
            removeContainer: true
        };

        try {
            console.log("Sistema: Iniciando renderizado secuencial por páginas...");

            for (let i = 0; i < seccionesDossier.length; i++) {
                const element = document.getElementById(seccionesDossier[i]);
                
                if (element) {
                    const canvas = await html2canvas(element, opcionesCaptura);
                    const imgData = canvas.toDataURL('image/png');

                    if (i > 0) {
                        documentoPDF.addPage([pdfWidth, pdfHeight], 'l');
                    }

                    documentoPDF.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
                }
            }

            documentoPDF.save('Dossier_Corporativo_Soto_System.pdf');
            console.log("Sistema: Dossier B2B paginado exportado correctamente.");

        } catch (error) {
            console.error("Sistema - Error de renderizado en GPU, usando ruta de escape:", error);
            window.print();
        } finally {
            // 3. RESTAURAR TOTALMENTE LA INTERFAZ DINÁMICA DE LA WEB
            btnPDF.innerHTML = textoOriginal;
            btnPDF.disabled = false;
            
            if (logoAnimado) logoAnimado.style.animation = 'floatAndRotate 6s ease-in-out infinite';
        }
    }); // Cierre del addEventListener

    console.log("Sistema: Módulo de paginación blindado acoplado para producción.");
} // Cierre de inicializarDisparadorDossier()

/* ==========================================================
   LÓGICA DE CONTACTO: REDIRECCIÓN INTEGRAL A GMAIL WEB
   ========================================================== */
function inicializarCopiadoContacto() {
    const btnCorreo = document.getElementById('btn-contacto-correo');
    const correoText = "gabrielsotocastro@gmail.com";
    
    if (btnCorreo) {
        btnCorreo.addEventListener('click', (e) => {
            // Detenemos el mailto nativo inestable para forzar la API de Gmail Web
            e.preventDefault();
            console.log("Sistema: Redireccionando a la interfaz de redacción de Gmail.");
            
            // URL oficial para redactar un mensaje limpio en Gmail Web con tu destinatario
            const gmailUrl = "https://mail.google.com/mail/?extsrc=mailto&url=mailto:" + correoText;

            window.open(gmailUrl, '_blank');
        });
    }
}

/* ==========================================================
   LÓGICA DE DESCARGA: DOSSIER CORPORATIVO
   ========================================================== */
function inicializarDescargaDossier() {
    const btnDossier = document.getElementById('btn-descargar-dossier');
    
    if (btnDossier) {
        btnDossier.addEventListener('click', () => {
            // Crea un elemento de enlace temporal
            const link = document.createElement('a');
            link.href = 'assets/dossier_soto_system.pdf'; // Ruta a tu PDF
            link.download = 'Dossier_Soto_System_Digital_Solution.pdf';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        });
    }
}

/* ==========================================================
   INICIALIZACIÓN SECO DE PRODUCCIÓN (SIN ERRORES SINTÁCTICOS)
   ========================================================== */
function inicializarModulos() {
    inicializarDisparadorDossier();
    inicializarCopiadoContacto();
    inicializarDescargaDossier();
}

// Inicialización segura cuando el DOM está completamente mapeado
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inicializarModulos);
} else {
    inicializarModulos();
}
 });