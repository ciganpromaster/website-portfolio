const translations = {
    en: {
        seo_title: "Horizon Architecture | Redefining Spaces & Sustainable Design",
        seo_desc: "Horizon Architecture creates iconic structures that harmonize with nature. Discover our portfolio of sustainable and minimalist architectural excellence.",
        nav_projects: "Projects",
        nav_philosophy: "Philosophy",
        nav_studio: "Studio",
        nav_contact: "Inquire",
        hero_eyebrow: "Established 1995",
        hero_title: "Where Structure <br> Meets <span>Soul.</span>",
        hero_desc: "Designing timeless environments that inspire human connection and respect the natural world.",
        hero_btn: "View Collection",
        phi_title: "Our <br> Philosophy",
        phi_lead: "Architecture is the quiet backdrop to the lives we lead. We strive for simplicity, clarity, and enduring quality.",
        phi_text: "Every project is a dialogue between the site, the light, and the inhabitant. We reject trends in favor of timeless forms and sustainable materials that age with grace.",
        proj_title: "Selected Works",
        proj1_name: "The Glass Residence",
        proj1_loc: "Switzerland / 2023",
        proj2_name: "Monolith Creative Studio",
        proj2_loc: "Berlin / 2022",
        studio_title: "The Studio",
        studio_desc: "Based in Zurich, our multidisciplinary team combines technical precision with artistic vision. We manage every phase from concept to completion.",
        cap1: "Residential",
        cap2: "Urban Planning",
        cap3: "Interior Design",
        cap4: "Restoration",
        cont_title: "Start a Dialogue",
        cont_desc: "We are currently accepting inquiries for 2025 projects.",
        cont_name: "Name",
        cont_email: "Email",
        cont_msg: "Tell us about your project",
        cont_btn: "Send Inquiry",
        footer_copy: "© 2024 Horizon Architecture. All rights reserved."
    },
    sk: {
        seo_title: "Horizon Architecture | Redefinovanie priestoru a udržateľný dizajn",
        seo_desc: "Horizon Architecture vytvára ikonické stavby, ktoré harmonizujú s prírodou. Objavte naše portfólio udržateľnej a minimalistickej architektonickej dokonalosti.",
        nav_projects: "Projekty",
        nav_philosophy: "Filozofia",
        nav_studio: "Štúdio",
        nav_contact: "Dopyt",
        hero_eyebrow: "Založené v 1995",
        hero_title: "Kde štruktúra <br> stretáva <span>dušu.</span>",
        hero_desc: "Navrhujeme nadčasové prostredia, ktoré inšpirujú ľudské spojenie a rešpektujú prírodný svet.",
        hero_btn: "Pozrieť kolekciu",
        phi_title: "Naša <br> Filozofia",
        phi_lead: "Architektúra je tichým pozadím životov, ktoré vedieme. Usilujeme sa o jednoduchosť, jasnosť a trvácnu kvalitu.",
        phi_text: "Každý projekt je dialógom medzi miestom, svetlom a obyvateľom. Odmietame trendy v prospech nadčasových foriem a udržateľných materiálov, ktoré starnú s gráciou.",
        proj_title: "Vybrané diela",
        proj1_name: "Sklenená rezidencia",
        proj1_loc: "Švajčiarsko / 2023",
        proj2_name: "Kreatívne štúdio Monolith",
        proj2_loc: "Berlín / 2022",
        studio_title: "Štúdio",
        studio_desc: "Náš multidisciplinárny tím so sídlom v Zürichu spája technickú presnosť s umeleckou víziou. Riadime každú fázu od konceptu po dokončenie.",
        cap1: "Rezidenčné",
        cap2: "Urbanizmus",
        cap3: "Interiérový dizajn",
        cap4: "Reštaurovanie",
        cont_title: "Začnime dialóg",
        cont_desc: "Momentálne prijímame dopyty na projekty pre rok 2025.",
        cont_name: "Meno",
        cont_email: "Email",
        cont_msg: "Povedzte nám o svojom projekte",
        cont_btn: "Odoslať dopyt",
        footer_copy: "© 2024 Horizon Architecture. Všetky práva vyhradené."
    }
};

let currentLang = 'en';

function setLanguage(lang) {
    currentLang = lang;
    
    // Update text
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) {
            el.innerHTML = translations[lang][key];
        }
    });

    // Update placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (translations[lang][key]) {
            el.placeholder = translations[lang][key];
        }
    });

    // Update Meta SEO
    const metaDesc = document.querySelector('[data-i18n-meta="seo_desc"]');
    if (metaDesc) metaDesc.setAttribute('content', translations[lang].seo_desc);
    document.title = translations[lang].seo_title;

    document.getElementById('lang-switch').textContent = lang === 'en' ? 'SK' : 'EN';
    document.documentElement.lang = lang;
}

document.getElementById('lang-switch').addEventListener('click', () => {
    setLanguage(currentLang === 'en' ? 'sk' : 'en');
});

// Scroll Reveal Animation
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('section, .hero-text, .hero-image, .project-item').forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Form Submission
document.getElementById('horizon-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button');
    btn.textContent = 'Sending...';
    btn.style.opacity = '0.5';
    setTimeout(() => {
        btn.textContent = 'Inquiry Sent';
        e.target.reset();
        setTimeout(() => {
            btn.textContent = translations[currentLang].cont_btn;
            btn.style.opacity = '1';
        }, 3000);
    }, 1500);
});
