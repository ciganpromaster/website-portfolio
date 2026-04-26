// Localization
const translations = {
    en: {
        nav_properties: "Properties",
        nav_concierge: "Concierge",
        nav_about: "About",
        nav_inquiry: "Inquire",
        hero_title: "Beyond <br><span>Ordinary.</span>",
        hero_desc: "Exclusively representing the most prestigious properties in the world's most desired locations.",
        hero_search_placeholder: "Search by location or property style...",
        hero_search_btn: "Search",
        prop_title: "The Collection",
        prop_desc: "Handpicked estates that redefine the standard of luxury living.",
        prop1_name: "Villa Azure",
        prop1_loc: "Monaco • $12,500,000",
        prop2_name: "The Onyx Penthouse",
        prop2_loc: "New York • $8,900,000",
        prop3_name: "Serenity Estate",
        prop3_loc: "Malibu • $24,000,000",
        con_title: "Concierge",
        con_desc: "Bespoke lifestyle management for our distinguished clients.",
        con1_title: "Private Jet Charter",
        con1_desc: "Global mobility at your fingertips.",
        con2_title: "Yacht Management",
        con2_desc: "Navigating the seas with elegance.",
        con3_title: "Curated Events",
        con3_desc: "Extraordinary experiences designed for you.",
        about_title: "Our Legacy",
        about_desc: "Since 1998, we have been the silent architects of the world's most prestigious real estate transactions.",
        about_text: "Elysium Realty was founded on the principle that real estate is not just about property—it's about an extraordinary way of life. Our global team of experts provides unparalleled access to off-market estates and private islands.",
        prc_title: "Service Packages",
        prc_desc: "Bespoke solutions for the discerning property owner.",
        plan1_title: "Elite Listing",
        plan2_title: "Imperial Management",
        commission: "commission",
        currency: "$",
        per_mo: "/mo",
        plan1_f1: "Professional Cinematography",
        plan1_f2: "Global Network Placement",
        plan1_f3: "Private Showings Only",
        plan1_btn: "Inquire",
        plan2_f1: "24/7 Dedicated Concierge",
        plan2_f2: "Lush Landscape Curation",
        plan2_f3: "Security & Maintenance",
        plan2_f4: "Event Coordination",
        plan2_btn: "Apply Now",
        inq_title: "Inquire",
        inq_desc: "Begin your journey to an extraordinary life.",
        inq_name: "Full Name",
        inq_email: "Email Address",
        inq_opt1: "Interested in Buying",
        inq_opt2: "Interested in Selling",
        inq_opt3: "Concierge Services",
        inq_msg: "Your Message",
        inq_btn: "Submit Request",
        footer_desc: "Defining extraordinary living since 1998.",
        footer_contact_title: "Contact"
    },
    sk: {
        nav_properties: "Nehnuteľnosti",
        nav_concierge: "Concierge",
        nav_about: "O nás",
        nav_inquiry: "Dopyt",
        hero_title: "Viac než <br><span>obyčajné.</span>",
        hero_desc: "Exkluzívne zastupovanie najprestížnejších nehnuteľností v najžiadanejších lokalitách sveta.",
        hero_search_placeholder: "Hľadať podľa lokality alebo štýlu...",
        hero_search_btn: "Hľadať",
        prop_title: "Kolekcia",
        prop_desc: "Vybrané sídla, ktoré redefinujú štandard luxusného bývania.",
        prop1_name: "Villa Azure",
        prop1_loc: "Monako • 12 500 000 €",
        prop2_name: "The Onyx Penthouse",
        prop2_loc: "New York • 8 900 000 €",
        prop3_name: "Serenity Estate",
        prop3_loc: "Malibu • 24 000 000 €",
        con_title: "Concierge",
        con_desc: "Manažment životného štýlu na mieru pre našich vážených klientov.",
        con1_title: "Prenájom súkromných lietadiel",
        con1_desc: "Globálna mobilita na dosah ruky.",
        con2_title: "Správa jácht",
        con2_desc: "Plavba po moriach s eleganciou.",
        con3_title: "Kurátorované podujatia",
        con3_desc: "Mimoriadne zážitky navrhnuté pre vás.",
        about_title: "Naše dedičstvo",
        about_desc: "Od roku 1998 sme tichými architektmi najprestížnejších realitných transakcií na svete.",
        about_text: "Spoločnosť Elysium Realty bola založená na princípe, že nehnuteľnosti nie sú len o majetku – je to o výnimočnom spôsobe života. Náš globálny tím odborníkov poskytuje bezkonkurenčný prístup k neverejným sídlam a súkromným ostrovom.",
        prc_title: "Balíčky služieb",
        prc_desc: "Riešenia na mieru pre náročného majiteľa nehnuteľnosti.",
        plan1_title: "Elite Listing",
        plan2_title: "Imperial Management",
        commission: "provízia",
        currency: "",
        per_mo: "€ / mes.",
        plan1_f1: "Profesionálna kinematografia",
        plan1_f2: "Umiestnenie v globálnej sieti",
        plan1_f3: "Len súkromné prehliadky",
        plan1_btn: "Dopyt",
        plan2_f1: "24/7 vyhradený Concierge",
        plan2_f2: "Kurátorovanie krajiny",
        plan2_f3: "Bezpečnosť a údržba",
        plan2_f4: "Koordinácia podujatí",
        plan2_btn: "Požiadať teraz",
        inq_title: "Dopyt",
        inq_desc: "Začnite svoju cestu k výnimočnému životu.",
        inq_name: "Celé meno",
        inq_email: "E-mailová adresa",
        inq_opt1: "Mám záujem o kúpu",
        inq_opt2: "Mám záujem o predaj",
        inq_opt3: "Služby Concierge",
        inq_msg: "Vaša správa",
        inq_btn: "Odoslať požiadavku",
        footer_desc: "Definovanie výnimočného bývania od roku 1998.",
        footer_contact_title: "Kontakt"
    }
};

let currentLang = 'en';

function setLanguage(lang) {
    currentLang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) {
            el.innerHTML = translations[lang][key];
        }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (translations[lang][key]) {
            el.placeholder = translations[lang][key];
        }
    });

    document.getElementById('lang-switch').textContent = lang === 'en' ? 'SK' : 'EN';
}

document.getElementById('lang-switch').addEventListener('click', () => {
    setLanguage(currentLang === 'en' ? 'sk' : 'en');
});

// Scroll Animation
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.prop-card, .price-card, .header, .hero-content').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(40px)';
    el.style.transition = 'all 1s cubic-bezier(0.4, 0, 0.2, 1)';
    observer.observe(el);
});

// Parallax for Hero Background
window.addEventListener('scroll', () => {
    const scroll = window.pageYOffset;
    const heroBg = document.querySelector('.hero-bg');
    if (heroBg) heroBg.style.transform = `translateY(${scroll * 0.5}px)`;
});

// Add dynamic styles for language button
const style = document.createElement('style');
style.textContent = `
    .lang-btn {
        background: rgba(255, 255, 255, 0.1);
        border: 1px solid rgba(255, 255, 255, 0.2);
        color: white;
        padding: 0.5rem 1rem;
        border-radius: 50px;
        cursor: pointer;
        font-family: 'Lato', sans-serif;
        font-size: 0.8rem;
        transition: all 0.3s ease;
        margin-left: 1rem;
    }
    .lang-btn:hover {
        background: #c5a059;
        border-color: transparent;
    }
`;
document.head.appendChild(style);
