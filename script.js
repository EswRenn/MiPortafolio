/* ==========================================================================
   PORTAFOLIO ESWIN RENÉ PINEDA DE LEÓN — INTERACTIVIDAD
   ========================================================================== */

// --- 1. DATOS DE PROYECTOS PARA MODAL DINÁMICO ---
const PROYECTOS = {
    'asistencia-visual': {
        badge: 'Proyecto de Graduación · 2026',
        title: 'Sistema Embebido de Asistencia Visual',
        subtitle: 'Prototipo wearable de asistencia para la movilidad con visión por computadora y audio espacial.',
        details: [
            'Desarrollado sobre Raspberry Pi 4 (Linux) utilizando Python como lenguaje principal para el procesamiento en tiempo real.',
            'Integra detección de obstáculos en tiempo real mediante visión por computadora con el modelo YOLOv8, clasificando objetos y estimando proximidad en el entorno.',
            'Emite alertas de audio espaciales mediante Piper TTS para guiar al usuario de forma intuitiva y no intrusiva, validado mediante pruebas de campo.'
        ],
        tech: ['Python', 'Raspberry Pi 4', 'Linux', 'YOLOv8', 'Visión por Computadora', 'Piper TTS', 'Sistemas Embebidos'],
        repo: null
    },
    'smartpos': {
        badge: 'Arquitectura Microservicios · 2026',
        title: 'SmartPOS Express — Portal y Aplicación de Punto de Venta',
        subtitle: 'Plataforma POS centralizada diseñada bajo estándares internacionales de calidad y ciberseguridad.',
        details: [
            'Diseño y prototipado de una plataforma de Punto de Venta centralizada con arquitectura orientada a microservicios contenerizada con Docker.',
            'Frontend construido en React, servicios backend en Spring Boot y persistencia relacional en PostgreSQL bajo metodología ágil Scrum.',
            'Integra controles y lineamientos basados en ISO/IEC 25010 (calidad de software), OWASP ASVS (verificación de seguridad de aplicaciones) y PCI-DSS v4.0.'
        ],
        tech: ['React', 'Spring Boot', 'PostgreSQL', 'Docker', 'Microservicios', 'Scrum', 'ISO/IEC 25010', 'OWASP ASVS', 'PCI-DSS v4.0'],
        repo: 'https://github.com/EswRenn/proyecto-pos-frontend'
    },
    'parqueos-front': {
        badge: 'Desarrollo Web · Frontend',
        title: 'Módulo de Parqueos — Frontend',
        subtitle: 'Aplicación web en React para la gestión visual y monitoreo de espacios de parqueo.',
        details: [
            'Proyecto universitario enfocado en el control de disponibilidad, registro y administración visual de plazas de estacionamiento en tiempo real.',
            'Consumidor de API REST del módulo backend con componentes reutilizables e interfaz limpia.'
        ],
        tech: ['React', 'JavaScript', 'HTML5', 'CSS3', 'API REST'],
        repo: 'https://github.com/EswRenn/FrontendModuloParqueo'
    },
    'parqueos-back': {
        badge: 'Desarrollo Backend · Cloud',
        title: 'Módulo de Parqueos — Backend',
        subtitle: 'API REST robusta desarrollada con Node.js, Oracle Database y despliegue en AWS.',
        details: [
            'Servicios REST encargados de la lógica de negocio, control de accesos, disponibilidad y registro de operaciones del módulo de parqueos.',
            'Integración directa con Oracle Database y configuración de despliegue en la nube con Amazon Web Services (AWS).'
        ],
        tech: ['Node.js', 'API REST', 'Oracle Database', 'AWS'],
        repo: 'https://github.com/EswRenn/BackendModuloParqueo'
    },
    'hoteleria': {
        badge: 'Arquitectura 3 Capas · .NET',
        title: 'Sistema de Hotelería',
        subtitle: 'Sistema comercial de reservación hotelera modelado en 3 servidores.',
        details: [
            'Desarrollado con Visual Studio .NET (C# y ASP.NET) conectado a SQL Server / MySQL.',
            'Estructurado para operar en intranet bajo un modelo de 3 servidores: servidor de base de datos, servidor de servicios API REST y servidor de aplicación.'
        ],
        tech: ['C#', 'ASP.NET', 'API REST', 'SQL Server', 'HTML', 'CSS', 'JavaScript', 'CRUD'],
        repo: 'https://github.com/EswRenn/APIHoteleria'
    },
    'eval-personal': {
        badge: 'Servicios SOAP · Java',
        title: 'Sistema de Evaluación de Personal',
        subtitle: 'Aplicación web para ponderar el desempeño laboral mediante cuestionarios estructurados.',
        details: [
            'Incluye modelado de negocio completo: diagrama entidad-relación, diagrama de clases y diseño de base de datos en SQL Server.',
            'Implementación de servicios web SOAP con JAX-WS para intercambio de datos XML, desplegado en servidores GlassFish / Apache Tomcat.'
        ],
        tech: ['Java', 'JAX-WS (SOAP)', 'XML', 'SQL Server', 'Tomcat / GlassFish'],
        repo: 'https://github.com/EswRenn/CRUDJava'
    },
    'db-hoteleria': {
        badge: 'Bases de Datos · SQL Server',
        title: 'Base de Datos Hotelería',
        subtitle: 'Diseño y creación de base de datos relacional para gestión hotelera completa.',
        details: [
            'Modelado relacional normalizado que contempla entidades de Usuario, Hotel, Tipo de Habitación, Habitación, Cliente, Empleados y Reservación con su detalle.',
            'Scripts DDL y DML diseñados para garantizar integridad referencial y consultas eficientes.'
        ],
        tech: ['SQL Server', 'T-SQL', 'Modelado Relacional', 'DDL / DML'],
        repo: 'https://github.com/EswRenn/DBHoteleria'
    },
    'tabla-hash': {
        badge: 'Estructuras de Datos · Java',
        title: 'Tabla Hash en Java',
        subtitle: 'Aplicación de escritorio Java Swing implementando tablas hash con encadenamiento separado.',
        details: [
            'Implementación práctica de estructuras de datos utilizando tablas hash con resolución de colisiones por encadenamiento separado.',
            'Cuenta con interfaz gráfica en Java Swing, formulario de inicio de sesión y menú ABC conectado a base de datos MySQL.'
        ],
        tech: ['Java', 'Java Swing', 'MySQL', 'Estructuras de Datos', 'CRUD'],
        repo: 'https://github.com/EswRenn/TablasHashJava'
    },
    'canasta': {
        badge: 'Desarrollo Web · PHP',
        title: 'La Canasta Básquet',
        subtitle: 'Aplicación web para gestión integral de torneos y estadísticas de baloncesto.',
        details: [
            'Proyecto universitario desarrollado con CakePHP para el control de equipos, jugadores, calendarios de partidos y estadísticas deportivas.'
        ],
        tech: ['CakePHP', 'PHP', 'CSS3', 'MVC'],
        repo: 'https://github.com/EswRenn/la-canasta-basket'
    },
    'mini-todo': {
        badge: 'Desarrollo Web · JavaScript',
        title: 'Mini ToDo',
        subtitle: 'Aplicación web ligera para organización y control de tareas.',
        details: [
            'Proyecto práctico enfocado en manipulación del DOM, experiencia de usuario ágil y gestión de listas de tareas con tecnologías web estándar.'
        ],
        tech: ['HTML5', 'CSS3', 'JavaScript'],
        repo: 'https://github.com/EswRenn/Mini-ToDo'
    },
    'portafolio': {
        badge: 'Marca Personal · Web',
        title: 'Mi Portafolio Web',
        subtitle: 'Sitio web personal responsive para presentar trayectoria, proyectos y credenciales.',
        details: [
            'Diseñado y desarrollado con HTML5 semántico, CSS3 moderno y JavaScript vanilla sin dependencias pesadas.',
            'Incluye línea de tiempo profesional, filtros interactivos, visor de certificados PDF bajo demanda y descarga directa de currículum.'
        ],
        tech: ['HTML5', 'CSS3', 'JavaScript', 'Diseño Responsive'],
        repo: 'https://github.com/EswRenn/MiPortafolio'
    }
};

// --- 2. MODALES (PROYECTOS Y PDF) ---
function abrirProyectoModal(key) {
    const data = PROYECTOS[key];
    if (!data) return;

    document.getElementById('modal-project-badge').textContent = data.badge;
    document.getElementById('modal-project-title').textContent = data.title;
    document.getElementById('modal-project-subtitle').textContent = data.subtitle;

    const detailsEl = document.getElementById('modal-project-details');
    detailsEl.innerHTML = '';
    data.details.forEach(text => {
        const p = document.createElement('p');
        p.textContent = text;
        detailsEl.appendChild(p);
    });

    const techEl = document.getElementById('modal-project-tech');
    techEl.innerHTML = '';
    data.tech.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        techEl.appendChild(li);
    });

    const linksEl = document.getElementById('modal-project-links');
    linksEl.innerHTML = '';
    if (data.repo) {
        const a = document.createElement('a');
        a.href = data.repo;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.className = 'btn btn-primary btn-sm';
        a.innerHTML = '<i class="fab fa-github"></i> Ver código en GitHub';
        linksEl.appendChild(a);
    }

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'btn btn-ghost btn-sm';
    closeBtn.textContent = 'Cerrar';
    closeBtn.onclick = cerrarTodosLosModales;
    linksEl.appendChild(closeBtn);

    document.getElementById('project-modal').classList.add('open');
    document.body.style.overflow = 'hidden';
}

function abrirVisorPDF(ruta, titulo) {
    const modal = document.getElementById('pdf-modal');
    const frame = document.getElementById('pdf-frame');
    const imgPreview = document.getElementById('pdf-image');
    const titleEl = document.getElementById('pdf-modal-title');
    const downloadLink = document.getElementById('pdf-download-link');
    const newtabLink = document.getElementById('pdf-newtab-link');

    const encodedPath = encodeURI(ruta);
    const isImage = /\.(png|jpe?g|webp|gif)$/i.test(ruta);

    titleEl.textContent = titulo || 'Documento';
    downloadLink.href = encodedPath;
    newtabLink.href = encodedPath;

    if (isImage && imgPreview) {
        frame.style.display = 'none';
        frame.src = '';
        imgPreview.src = encodedPath;
        imgPreview.alt = titulo || 'Certificado';
        imgPreview.style.display = 'block';
    } else {
        if (imgPreview) {
            imgPreview.style.display = 'none';
            imgPreview.src = '';
        }
        frame.style.display = 'block';
        frame.src = encodedPath;
    }

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function cerrarTodosLosModales() {
    document.querySelectorAll('.modal.open').forEach(modal => {
        modal.classList.remove('open');
    });
    const frame = document.getElementById('pdf-frame');
    if (frame) frame.src = '';
    const imgPreview = document.getElementById('pdf-image');
    if (imgPreview) {
        imgPreview.src = '';
        imgPreview.style.display = 'none';
    }
    document.body.style.overflow = '';
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') cerrarTodosLosModales();
});

// --- 3. EFECTO TYPING ---
function initTyping() {
    const textElement = document.getElementById('typing-text');
    if (!textElement) return;

    const phrases = [
        'soy Eswin Pineda.',
        'soy Analista Comercial y de Datos.',
        'soy Ingeniero en Sistemas.',
        'soy Desarrollador de Software.'
    ];

    let phraseIdx = 0;
    let charIdx = 0;
    let isDeleting = false;

    function tick() {
        const current = phrases[phraseIdx];
        if (!isDeleting) {
            charIdx++;
            textElement.textContent = current.substring(0, charIdx);
            if (charIdx === current.length) {
                isDeleting = true;
                setTimeout(tick, 2200);
                return;
            }
            setTimeout(tick, 75);
        } else {
            charIdx--;
            textElement.textContent = current.substring(0, charIdx);
            if (charIdx === 0) {
                isDeleting = false;
                phraseIdx = (phraseIdx + 1) % phrases.length;
                setTimeout(tick, 400);
                return;
            }
            setTimeout(tick, 40);
        }
    }

    tick();
}

// --- 4. FILTROS DE PROYECTOS Y CERTIFICACIONES ---
function initFilters() {
    // Proyectos
    const projectButtons = document.querySelectorAll('[data-filter]');
    const projectCards = document.querySelectorAll('#projects-grid .project-card');

    projectButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            projectButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.dataset.filter;

            projectCards.forEach(card => {
                const match = filter === 'all' || card.dataset.category === filter;
                card.classList.toggle('hidden', !match);
            });
        });
    });

    // Certificaciones
    const certButtons = document.querySelectorAll('[data-cert-filter]');
    const certGroups = document.querySelectorAll('#certs-grid .cert-group');

    certButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            certButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.dataset.certFilter;

            certGroups.forEach(group => {
                const cats = (group.dataset.certCat || '').split(' ');
                const match = filter === 'all' || cats.includes(filter);
                group.classList.toggle('hidden', !match);
            });
        });
    });
}

// --- 5. NAVEGACIÓN MÓVIL, HEADER SCROLL Y SECCIÓN ACTIVA ---
function initNavigation() {
    const header = document.getElementById('header');
    const navToggle = document.getElementById('nav-toggle');
    const mainNav = document.getElementById('main-nav');
    const navLinks = document.querySelectorAll('.nav-link');

    if (navToggle && mainNav) {
        navToggle.addEventListener('click', () => {
            const isOpen = mainNav.classList.toggle('open');
            navToggle.setAttribute('aria-expanded', String(isOpen));
            navToggle.innerHTML = isOpen ? '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mainNav.classList.remove('open');
                navToggle.setAttribute('aria-expanded', 'false');
                navToggle.innerHTML = '<i class="fas fa-bars"></i>';
            });
        });
    }

    window.addEventListener('scroll', () => {
        if (header) {
            header.classList.toggle('scrolled', window.scrollY > 24);
        }
    }, { passive: true });

    // Resaltar enlace activo según la sección visible
    const sections = document.querySelectorAll('main section[id]');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
                });
            }
        });
    }, { rootMargin: '-35% 0px -55% 0px' });

    sections.forEach(sec => observer.observe(sec));
}

// --- 6. ANIMACIÓN REVEAL AL HACER SCROLL ---
function initReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
        items.forEach(el => el.classList.add('visible'));
        return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08 });

    items.forEach(el => observer.observe(el));
}

document.addEventListener('DOMContentLoaded', () => {
    initTyping();
    initFilters();
    initNavigation();
    initReveal();
});
