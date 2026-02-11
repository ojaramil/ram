// Language Content Configuration
const translations = {
    es: {
        status: "Próximamente",
        subtitle: "La RED ASPERGER MUNDIAL",
        description: "Una conexión global para mentes neurodivergentes. Estamos construyendo el futuro de la colaboración y el apoyo mutuo.",
        days: "Días",
        hours: "Horas",
        minutes: "Minutos",
        seconds: "Segundos",
        notify: "Notificarme",
        learnMore: "Saber Más",
        foundersTitle: "Miembros Fundadores",
        mapSubtitle: "Conectando mentes neurodivergentes alrededor del mundo",
        founderRole1: "La Experiencia",
        founderRole2: "El Visionario",
        founderRole3: "El Innovador",
        rights: "Todos los derechos reservados."
    },
    en: {
        status: "Coming Soon",
        subtitle: "The GLOBAL ASPERGER NETWORK",
        description: "A global connection for neurodivergent minds. Building the future of collaboration and mutual support.",
        days: "Days",
        hours: "Hours",
        minutes: "Minutes",
        seconds: "Seconds",
        notify: "Notify Me",
        learnMore: "Learn More",
        foundersTitle: "Founding Members",
        mapSubtitle: "Connecting neurodivergent minds around the world",
        founderRole1: "The Experience",
        founderRole2: "The Visionary",
        founderRole3: "The Innovator",
        rights: "All rights reserved."
    }
};

// Countdown Logic
const launchDate = new Date();
launchDate.setDate(launchDate.getDate() + 14); // Set launch for 14 days from now

function updateCountdown() {
    const now = new Date().getTime();
    const distance = launchDate - now;

    if (distance < 0) {
        document.querySelector('.countdown-container').innerHTML = "<h3>Launched!</h3>";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

setInterval(updateCountdown, 1000);
updateCountdown();

// Language Switch Logic
const langBtns = document.querySelectorAll('.lang-btn');
const translatableElements = document.querySelectorAll('[data-i18n]');

langBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Toggle active class
        langBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Update Text
        const lang = btn.getAttribute('data-lang');
        updateLanguage(lang);
    });
});

function updateLanguage(lang) {
    translatableElements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            // Check if it's text content or something else
            if (el.childNodes.length === 1 && el.childNodes[0].nodeType === 3) {
                el.textContent = translations[lang][key];
            } else {
                // If element has nested elements (like font awesome icons), careful replacement
                // Simple approach: Replace only the text node if it's the first child, 
                // OR just replace entire content if simple. 
                // For buttons with icons:
                if (el.closest('button')) {
                    // Find the text node
                    const icon = el.closest('button').querySelector('i, svg');
                    el.innerText = translations[lang][key]; // This wipes children.
                    // Re-add icon if it was separate, but logic above used spans for text.
                } else {
                    el.innerText = translations[lang][key];
                }
            }
        }
    });

    // Special handling for mixed content if needed
    // Re-applying specific translation logic for safety:
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) {
            el.innerText = translations[lang][key];
        }
    });
}
