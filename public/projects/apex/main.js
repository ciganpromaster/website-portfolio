const translations = {
    en: {
        seo_title: "Apex Logistics | Global Supply Chain Solutions & Freight Forwarding",
        seo_desc: "Apex Logistics provides reliable global freight forwarding, warehousing, and supply chain management. Delivering precision and speed to your business.",
        nav_services: "Services",
        nav_network: "Network",
        nav_about: "About",
        nav_track: "Track Shipment",
        hero_status: "Live Network Status: Operational",
        hero_title: "Global Reach. <br><span>Local Precision.</span>",
        hero_desc: "Optimizing complex supply chains with cutting-edge technology and a commitment to reliability since 1988.",
        hero_btn_quote: "Get a Quote",
        hero_btn_more: "Our Solutions",
        serv_title: "End-to-End Solutions",
        serv_desc: "Comprehensive services designed to move your business forward.",
        serv1_title: "Air Freight",
        serv1_desc: "Expedited global delivery for time-sensitive cargo with full real-time tracking.",
        serv2_title: "Ocean Freight",
        serv2_desc: "Cost-effective shipping solutions for large volume transport across all continents.",
        serv3_title: "Warehousing",
        serv3_desc: "Smart storage solutions with automated inventory management and fulfillment.",
        net_title: "A World Connected",
        net_desc: "With over 200 hubs across 45 countries, Apex ensures your cargo is never out of reach.",
        stat1: "Strategic Hubs",
        stat2: "Countries",
        stat3: "Deliveries / Year",
        cont_title: "Ready to Move?",
        cont_desc: "Contact our logistics experts for a customized supply chain analysis.",
        cont_comp: "Company Name",
        cont_email: "Work Email",
        cont_serv_default: "Select Service",
        cont_serv1: "Air Freight",
        cont_serv2: "Ocean Freight",
        cont_serv3: "Warehousing",
        cont_btn: "Request Quote",
        foot_link1: "Privacy Policy",
        foot_link2: "Terms of Service",
        foot_link3: "Careers",
        footer_copy: "© 2024 Apex Logistics Global. All rights reserved."
    },
    sk: {
        seo_title: "Apex Logistics | Globálne riešenia dodávateľského reťazca",
        seo_desc: "Apex Logistics poskytuje spoľahlivé globálne zasielateľstvo, skladovanie a riadenie dodávateľského reťazca. Prinášame precíznosť a rýchlosť vášmu podnikaniu.",
        nav_services: "Služby",
        nav_network: "Sieť",
        nav_about: "O nás",
        nav_track: "Sledovať zásielku",
        hero_status: "Stav siete: Operačný",
        hero_title: "Globálny dosah. <br><span>Lokálna presnosť.</span>",
        hero_desc: "Optimalizujeme komplexné dodávateľské reťazce pomocou špičkových technológií a záväzku k spoľahlivosti už od roku 1988.",
        hero_btn_quote: "Získať cenovú ponuku",
        hero_btn_more: "Naše riešenia",
        serv_title: "Komplexné riešenia",
        serv_desc: "Ucelené služby navrhnuté tak, aby posunuli vaše podnikanie vpred.",
        serv1_title: "Letecká preprava",
        serv1_desc: "Zrýchlené globálne doručenie pre časovo citlivý náklad s kompletným sledovaním v reálnom čase.",
        serv2_title: "Námorná preprava",
        serv2_desc: "Nákladovo efektívne riešenia prepravy pre veľkoobjemové zásielky naprieč všetkými kontinentmi.",
        serv3_title: "Skladovanie",
        serv3_desc: "Inteligentné riešenia skladovania s automatizovaným riadením zásob a vybavovaním objednávok.",
        net_title: "Prepojený svet",
        net_desc: "S viac ako 200 uzlami v 45 krajinách Apex zabezpečuje, že váš náklad je vždy na dosah.",
        stat1: "Strategické uzly",
        stat2: "Krajiny",
        stat3: "Doručení / rok",
        cont_title: "Pripravení na pohyb?",
        cont_desc: "Kontaktujte našich logistických expertov pre prispôsobenú analýzu vášho dodávateľského reťazca.",
        cont_comp: "Názov spoločnosti",
        cont_email: "Pracovný email",
        cont_serv_default: "Vyberte službu",
        cont_serv1: "Letecká preprava",
        cont_serv2: "Námorná preprava",
        cont_serv3: "Skladovanie",
        cont_btn: "Požiadať o ponuku",
        foot_link1: "Zásady ochrany súkromia",
        foot_link2: "Zmluvné podmienky",
        foot_link3: "Kariéra",
        footer_copy: "© 2024 Apex Logistics Global. Všetky práva vyhradené."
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

document.querySelectorAll('section, .hero-content, .service-card, .stat').forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
});

// Form Submission
document.getElementById('apex-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button');
    const originalText = btn.textContent;
    btn.textContent = 'Submitting Request...';
    btn.disabled = true;
    setTimeout(() => {
        btn.textContent = 'Quote Request Received';
        e.target.reset();
        setTimeout(() => {
            btn.textContent = translations[currentLang].cont_btn;
            btn.disabled = false;
        }, 3000);
    }, 2000);
});
