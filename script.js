// Language Content Configuration
const translations = {
    es: {
        // Hero & Main
        status: "Red Operativa",
        subtitle: "La RED ASPERGER MUNDIAL",
        description: "El ecosistema global donde convergen derechos, comunidad y oportunidades laborales para mentes neurodivergentes.",

        // RAM Definition
        defPhonetic: "/ram/ · sustantivo",
        defItem1: "<strong>R</strong>ed <strong>A</strong>sperger <strong>M</strong>undial.",
        defItem2: "Acceso <strong>rápido, seguro y estructurado</strong> al apoyo crítico que necesitas.",

        // Solution Pillars
        solTitle1: "Defensa y Derechos",
        solDesc1: "Asesoría legal, protocolos educativos y validación oficial.",
        solBtn1: "Acceder",

        solTitle2: "Apoyo y Contención",
        solDesc2: "Grupos de ayuda mutua, escucha activa y espacios de seguridad emocional.",
        solBtn2: "Sanar y Compartir",

        solTitle3: "Club Social y Educativo",
        solDesc3: "Campus digital, networking profesional, formación y bolsa de empleo.",
        solBtn3: "Próximamente",

        // Join CTA
        joinNetwork: "¿Quieres unirte a la red?",
        contactUs: "Contáctanos",

        // Actions
        notify: "Notificarme",
        learnMore: "Saber Más",

        // Founders Map
        foundersTitle: "Miembros Fundadores",
        mapSubtitle: "Una red viva donde convergen Talento, Tecnología y Liderazgo",
        founderRole1: "Trayectoria y Respaldo",
        founderRole2: "Impacto y Liderazgo",
        founderRole3: "Arquitectura y Ejecución",

        // Philosophy Section
        philosophyTitle: "La Ecuación del Cambio",
        philosophySubtitle: "Por separado somos islas. Juntos, un continente.",

        philCardTitle1: "Estructura",
        philCardDesc1: "Trayectoria y Respaldo Institucional.",
        philCardRevTitle1: "Legitimidad",
        philCardRevDesc1: "El mundo nos escucha.",

        philCardTitle2: "Sistema",
        philCardDesc2: "Tecnología y Ejecución Real.",
        philCardRevTitle2: "Soluciones",
        philCardRevDesc2: "Las ideas se vuelven hechos.",

        philCardTitle3: "Pasión",
        philCardDesc3: "Comunidad y Sentido de Pertenencia.",
        philCardRevTitle3: "Movimiento",
        philCardRevDesc3: "Somos una fuerza imparable.",

        philFooter: "<strong>LA RAM</strong>: Potenciando el talento neurodivergente global.",
        rights: "Todos los derechos reservados.",

        // Map & Mobile Specifics
        locSpain: "🇪🇸 España",
        locCol: "🇨🇴 De Colombia al Mundo",
        locArg: "🇦🇷 Argentina",

        hubMex: "🇲🇽 México",
        hubMexLabel: "Hub Regional",
        comingSoonTitle: "PRÓXIMAMENTE"
    },
    en: {
        // Hero & Main
        status: "Operational Network",
        subtitle: "The GLOBAL ASPERGER NETWORK",
        description: "The global ecosystem where rights, community, and job opportunities converge for neurodivergent minds.",

        // RAM Definition
        defPhonetic: "/ram/ · noun",
        defItem1: "<strong>R</strong>ed <strong>A</strong>sperger <strong>M</strong>undial (World Asperger Network).",
        defItem2: "<strong>Rapid, secure, and structured</strong> access to the critical support you need.",

        // Solution Pillars
        solTitle1: "Defense & Rights",
        solDesc1: "Legal advice, educational protocols, and official validation.",
        solBtn1: "Access",

        solTitle2: "Support & Containment",
        solDesc2: "Mutual aid groups, active listening, and emotional safety spaces.",
        solBtn2: "Heal & Share",

        solTitle3: "Social & Educational Club",
        solDesc3: "Digital campus, professional networking, training, and job board.",
        solBtn3: "Coming Soon",

        // Join CTA
        joinNetwork: "Do you want to join the network?",
        contactUs: "Contact Us",

        // Actions
        notify: "Notify Me",
        learnMore: "Learn More",

        // Founders Map
        foundersTitle: "Founding Members",
        mapSubtitle: "A living network where Talent, Technology, and Leadership converge",
        founderRole1: "Legacy and Support",
        founderRole2: "Impact and Leadership",
        founderRole3: "Architecture and Execution",

        // Philosophy Section
        philosophyTitle: "The Equation of Change",
        philosophySubtitle: "Separately, we are islands. Together, a continent.",

        philCardTitle1: "Structure",
        philCardDesc1: "Legacy and Institutional Support.",
        philCardRevTitle1: "Legitimacy",
        philCardRevDesc1: "The world listens to us.",

        philCardTitle2: "System",
        philCardDesc2: "Technology and Real Execution.",
        philCardRevTitle2: "Solutions",
        philCardRevDesc2: "Ideas become facts.",

        philCardTitle3: "Passion",
        philCardDesc3: "Community and Sense of Belonging.",
        philCardRevTitle3: "Movement",
        philCardRevDesc3: "We are an unstoppable force.",

        philFooter: "<strong>LA RAM</strong>: Empowering global neurodivergent talent.",
        rights: "All rights reserved.",

        // Map & Mobile Specifics
        locSpain: "🇪🇸 Spain",
        locCol: "🇨🇴 From Colombia to the World",
        locArg: "🇦🇷 Argentina",
        locMex: "Hub Regional", // "Hub Regional" works in English too usually, or "Regional Hub"

        hubMex: "🇲🇽 Mexico", // Accent awareness
        hubMexLabel: "Regional Hub",
        comingSoonTitle: "COMING SOON"
    }
};

/* ═══ SIGNAL RADIO PLAYER LOGIC (GLOBAL) ═══ */
const STREAM_URL = "https://signalradio.aspergerparaasperger.org/listen/signal_radio/radio.mp3";
const ramAudio = new Audio(STREAM_URL);
let isPlaying = false;

// Function accessible from HTML onclick
window.toggleRadio = function () {
    console.log("Toggle Radio Triggered");
    const playBtn = document.querySelector('.play-pause-btn');

    if (isPlaying) {
        ramAudio.pause();
        isPlaying = false;
        updateUI(false);
    } else {
        // Force reload to jump to live edge if needed
        if (ramAudio.src !== STREAM_URL) {
            ramAudio.src = STREAM_URL;
            ramAudio.load();
        }

        console.log("Attempting to play...");
        const playPromise = ramAudio.play();

        if (playPromise !== undefined) {
            playPromise.then(() => {
                console.log("Playback started");
                isPlaying = true;
                updateUI(true);
            })
                .catch(error => {
                    console.error("Playback Error:", error);

                    // Emergency retry logic
                    console.log("Retrying with cache buster...");
                    ramAudio.src = STREAM_URL + "?t=" + Date.now();
                    ramAudio.play().then(() => {
                        isPlaying = true;
                        updateUI(true);
                    }).catch(e => {
                        alert("Error al conectar: " + e.message);
                    });
                });
        }
    }
};

function updateUI(playing) {
    const playBtn = document.querySelector('.play-pause-btn');
    const visualizer = document.querySelector('.spectrum-visualizer');

    if (!playBtn) return;

    if (playing) {
        // Change Icon to Pause
        playBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-pause icon-play"><rect width="4" height="16" x="6" y="4"/><rect width="4" height="16" x="14" y="4"/></svg>';

        // Start Visualizer
        if (visualizer) {
            const bars = visualizer.querySelectorAll('span');
            bars.forEach(b => b.style.animationPlayState = 'running');
        }

        playBtn.style.boxShadow = "0 0 15px rgba(255, 0, 0, 0.6)";
        document.title = "▶ EN VIVO - Signal Radio | R.A.M.";
    } else {
        // Change Icon to Play
        playBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-play icon-play"><polygon points="6 3 20 12 6 21 6 3"/></svg>';

        // Stop Visualizer
        if (visualizer) {
            const bars = visualizer.querySelectorAll('span');
            bars.forEach(b => b.style.animationPlayState = 'paused');
        }

        playBtn.style.boxShadow = "none";
        document.title = "La RAM - Red Asperger Mundial";
    }
}


// Init
document.addEventListener('DOMContentLoaded', () => {
    // Initial UI state check
    const visualizer = document.querySelector('.spectrum-visualizer');
    if (visualizer) {
        const bars = visualizer.querySelectorAll('span');
        bars.forEach(b => b.style.animationPlayState = 'paused');
    }

    // Setup Language Logic (Existing)
    const langBtns = document.querySelectorAll('.lang-btn');
    const translatableElements = document.querySelectorAll('[data-i18n]');

    langBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            langBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const lang = btn.getAttribute('data-lang');
            updateLanguage(lang);
        });
    });
});

function updateLanguage(lang) {
    const translatableElements = document.querySelectorAll('[data-i18n]');
    translatableElements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            el.innerHTML = translations[lang][key]; // Use innerHTML to render tags
        }
    });
}
