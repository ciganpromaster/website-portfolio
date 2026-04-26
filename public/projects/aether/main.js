// Localization
const translations = {
    en: {
        nav_collections: "Collections",
        nav_boutique: "Boutique",
        nav_philosophy: "Philosophy",
        nav_inquiry: "Inquire",
        hero_title: "Timeless <br> <span>Elegance</span>",
        hero_desc: "The essence of minimalist craftsmanship. Designed for the modern visionary.",
        hero_btn: "Discover Collection",
        coll_title: "The New Collection",
        coll_desc: "Curated pieces that define the season with subtle sophistication.",
        coll1_name: "Silk Essence",
        coll1_price: "$450",
        coll2_name: "Minimalist Blazer",
        coll2_price: "$890",
        coll3_name: "The Visionary Coat",
        coll3_price: "$1,200",
        btq_title: "Our Boutique",
        btq_desc: "Visit our flagship locations for a personalized sensory experience.",
        btq1_name: "Paris Flagship",
        btq2_name: "Tokyo Studio",
        btq3_name: "Milan Atelier",
        phi_title: "Philosophy",
        phi_desc: "We believe in the beauty of silence and the power of minimalism.",
        phi_quote: "\"Crafting less, to give more. Every thread is a commitment to the planet and the wearer.\"",
        prc_title: "Membership Tiers",
        prc_desc: "Experience the world of Aether with exclusive access and benefits.",
        tier1_name: "Atelier",
        tier2_name: "Couture",
        currency: "$",
        per_yr: "/yr",
        tier1_f1: "Early access to drops",
        tier1_f2: "Complimentary tailoring",
        tier1_f3: "Seasonal lookbook",
        tier1_btn: "Join Atelier",
        tier2_f1: "Bespoke design sessions",
        tier2_f2: "Priority global shipping",
        tier2_f3: "Private showroom access",
        tier2_f4: "VIP event invitations",
        tier2_btn: "Join Couture",
        inq_title: "Inquire",
        inq_desc: "Connect with our consultants for bespoke services and private viewings.",
        inq_name: "Full Name",
        inq_email: "Email Address",
        inq_msg: "Your Inquiry",
        inq_btn: "Send Inquiry",
        footer_slogan: "Elegance in every thread.",
        footer_col1_title: "Explore",
        footer_col1_l1: "Men",
        footer_col1_l2: "Women",
        footer_col1_l3: "Accessories",
        footer_col2_title: "Legal",
        footer_col2_l1: "Privacy",
        footer_col2_l2: "Shipping"
    },
    sk: {
        nav_collections: "Kolekcie",
        nav_boutique: "Butik",
        nav_philosophy: "Filozofia",
        nav_inquiry: "Dopyt",
        hero_title: "Nadčasová <br> <span>Elegancia</span>",
        hero_desc: "Esencia minimalistického remesla. Navrhnuté pre moderného vizionára.",
        hero_btn: "Objavte kolekciu",
        coll_title: "Nová kolekcia",
        coll_desc: "Vybrané kúsky, ktoré definujú sezónu s jemnou sofistikovanosťou.",
        coll1_name: "Hodvábna esencia",
        coll1_price: "450 €",
        coll2_name: "Minimalistické sako",
        coll2_price: "890 €",
        coll3_name: "Vizionársky kabát",
        coll3_price: "1 200 €",
        btq_title: "Náš butik",
        btq_desc: "Navštívte naše vlajkové predajne pre personalizovaný zmyslový zážitok.",
        btq1_name: "Parížska vlajková loď",
        btq2_name: "Tokijské štúdio",
        btq3_name: "Milánsky ateliér",
        phi_title: "Filozofia",
        phi_desc: "Veríme v krásu ticha a silu minimalizmu.",
        phi_quote: "\"Vyrábame menej, aby sme dali viac. Každá niť je záväzkom voči planéte a nositeľovi.\"",
        prc_title: "Členské úrovne",
        prc_desc: "Zažite svet Aether s exkluzívnym prístupom a výhodami.",
        tier1_name: "Ateliér",
        tier2_name: "Couture",
        currency: "",
        per_yr: "€ / rok",
        tier1_f1: "Prednostný prístup k novinkám",
        tier1_f2: "Bezplatné krajčírske úpravy",
        tier1_f3: "Sezónny lookbook",
        tier1_btn: "Pridať sa k Ateliéru",
        tier2_f1: "Dizajnové konzultácie na mieru",
        tier2_f2: "Prioritná globálna doprava",
        tier2_f3: "Prístup do súkromného showroomu",
        tier2_f4: "Pozvánky na VIP podujatia",
        tier2_btn: "Pridať sa ku Couture",
        inq_title: "Dopyt",
        inq_desc: "Spojte sa s našimi konzultantmi pre služby na mieru a súkromné prehliadky.",
        inq_name: "Celé meno",
        inq_email: "E-mailová adresa",
        inq_msg: "Váš dopyt",
        inq_btn: "Odoslať dopyt",
        footer_slogan: "Elegancia v každej niti.",
        footer_col1_title: "Preskúmať",
        footer_col1_l1: "Muži",
        footer_col1_l2: "Ženy",
        footer_col1_l3: "Doplnky",
        footer_col2_title: "Právne informácie",
        footer_col2_l1: "Súkromie",
        footer_col2_l2: "Doprava"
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

// Smooth reveal animation
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.card, .price-box, .header, .hero-content').forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
});

// Dynamic styles for reveal and language button
const style = document.createElement('style');
style.textContent = `
    .reveal {
        opacity: 0;
        transform: translateY(20px);
        transition: all 1s cubic-bezier(0.4, 0, 0.2, 1);
    }
    .reveal.visible {
        opacity: 1;
        transform: translateY(0);
    }
    .lang-btn {
        background: transparent;
        border: 1px solid rgba(255, 255, 255, 0.3);
        color: white;
        padding: 0.4rem 0.8rem;
        border-radius: 2px;
        cursor: pointer;
        font-family: 'Montserrat', sans-serif;
        font-size: 0.7rem;
        transition: all 0.3s ease;
        margin-left: 1rem;
        text-transform: uppercase;
        letter-spacing: 1px;
    }
    .lang-btn:hover {
        background: white;
        color: black;
    }
`;
document.head.appendChild(style);

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.nav');
    const langBtn = document.getElementById('lang-switch');
    if (window.scrollY > 50) {
        nav.style.padding = '1rem 0';
        if (langBtn) langBtn.style.borderColor = 'rgba(0,0,0,0.2)';
        if (langBtn && currentLang === 'en') langBtn.style.color = '#333';
    } else {
        nav.style.padding = '2rem 0';
        if (langBtn) langBtn.style.borderColor = 'rgba(255,255,255,0.3)';
        if (langBtn) langBtn.style.color = 'white';
    }
});
