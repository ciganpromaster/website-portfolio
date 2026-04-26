// Localization
const translations = {
    en: {
        nav_features: "Features",
        nav_solutions: "Solutions",
        nav_pricing: "Pricing",
        nav_start: "Get Started",
        hero_badge: "v2.0 Now Live",
        hero_title: "Predict the <span>Unseen.</span>",
        hero_desc: "Unlock deep insights with our next-generation analytics engine. Real-time, AI-driven, and built for scale.",
        hero_btn_trial: "Start Free Trial",
        hero_btn_demo: "Watch Demo",
        feat_title: "Powerful Capabilities",
        feat_desc: "Everything you need to master your data landscape.",
        feat1_title: "Real-time Sync",
        feat1_desc: "Process millions of data points per second with zero latency.",
        feat2_title: "AI Insights",
        feat2_desc: "Predictive modeling that gets smarter with every interaction.",
        feat3_title: "Enterprise Security",
        feat3_desc: "Military-grade encryption for your most sensitive information.",
        sol_title: "Tailored Solutions",
        sol_desc: "Industry-specific intelligence platforms built for your unique challenges.",
        sol1_title: "FinTech",
        sol1_desc: "Fraud detection and algorithmic trading insights.",
        sol2_title: "E-Commerce",
        sol2_desc: "Customer churn prediction and inventory optimization.",
        sol3_title: "HealthCare",
        sol3_desc: "Patient data analysis and resource allocation modeling.",
        prc_title: "Flexible Plans",
        prc_desc: "Scale your intelligence as your company grows.",
        plan1_title: "Pro",
        plan2_title: "Enterprise",
        currency: "$",
        per_mo: "/mo",
        plan_popular: "Most Popular",
        plan1_f1: "10 Projects",
        plan1_f2: "Advanced Analytics",
        plan1_f3: "24/7 Support",
        plan1_btn: "Select Pro",
        plan2_f1: "Unlimited Projects",
        plan2_f2: "Custom AI Models",
        plan2_f3: "Dedicated Account Manager",
        plan2_f4: "On-premise Deployment",
        plan2_btn: "Select Enterprise",
        req_title: "Request Access",
        req_desc: "Join the next generation of data-driven leaders.",
        req_email: "Work Email",
        req_btn: "Request Invitation",
        footer_copy: "All rights reserved."
    },
    sk: {
        nav_features: "Funkcie",
        nav_solutions: "Riešenia",
        nav_pricing: "Cenník",
        nav_start: "Začať",
        hero_badge: "v2.0 je teraz online",
        hero_title: "Predvídajte <span>neviditeľné.</span>",
        hero_desc: "Odomknite hlboké poznatky s naším analytickým nástrojom novej generácie. V reálnom čase, poháňané AI a stvorené pre škálovanie.",
        hero_btn_trial: "Začať bezplatnú skúšobnú verziu",
        hero_btn_demo: "Pozrieť demo",
        feat_title: "Výkonné možnosti",
        feat_desc: "Všetko, čo potrebujete na ovládnutie vášho dátového prostredia.",
        feat1_title: "Synchronizácia v reálnom čase",
        feat1_desc: "Spracovávajte milióny dátových bodov za sekundu s nulovou latenciou.",
        feat2_title: "AI poznatky",
        feat2_desc: "Prediktívne modelovanie, ktoré sa s každou interakciou stáva inteligentnejším.",
        feat3_title: "Podniková bezpečnosť",
        feat3_desc: "Šifrovanie na vojenskej úrovni pre vaše najcitlivejšie informácie.",
        sol_title: "Riešenia na mieru",
        sol_desc: "Spravodajské platformy špecifické pre dané odvetvie, vytvorené pre vaše jedinečné výzvy.",
        sol1_title: "FinTech",
        sol1_desc: "Detekcia podvodov a poznatky z algoritmického obchodovania.",
        sol2_title: "E-commerce",
        sol2_desc: "Predpoveď odchodu zákazníkov a optimalizácia zásob.",
        sol3_title: "Zdravotníctvo",
        sol3_desc: "Analýza pacientskych dát a modelovanie alokácie zdrojov.",
        prc_title: "Flexibilné plány",
        prc_desc: "Škálovanie vašej inteligencie spolu s rastom vašej spoločnosti.",
        plan1_title: "Pro",
        plan2_title: "Enterprise",
        currency: "",
        per_mo: "€ / mes.",
        plan_popular: "Najpopulárnejšie",
        plan1_f1: "10 projektov",
        plan1_f2: "Pokročilá analytika",
        plan1_f3: "Podpora 24/7",
        plan1_btn: "Vybrať Pro",
        plan2_f1: "Neobmedzené projekty",
        plan2_f2: "AI modely na mieru",
        plan2_f3: "Vyhradený account manažér",
        plan2_f4: "Nasadenie on-premise",
        plan2_btn: "Vybrať Enterprise",
        req_title: "Požiadať o prístup",
        req_desc: "Pridajte sa k novej generácii lídrov riadených dátami.",
        req_email: "Pracovný e-mail",
        req_btn: "Požiadať o pozvánku",
        footer_copy: "Všetky práva vyhradené."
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

// Scroll Reveal
const reveal = () => {
    const reveals = document.querySelectorAll('.feature-card, .price-card, .hero-content, .hero-preview');
    reveals.forEach(el => {
        const windowHeight = window.innerHeight;
        const revealTop = el.getBoundingClientRect().top;
        const revealPoint = 150;
        if (revealTop < windowHeight - revealPoint) {
            el.classList.add('active');
        }
    });
};

window.addEventListener('scroll', reveal);

// Add styles for animation and language button
const style = document.createElement('style');
style.textContent = `
    .feature-card, .price-card, .hero-content, .hero-preview {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.8s ease;
    }
    .active {
        opacity: 1;
        transform: translateY(0);
    }
    .lang-btn {
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.1);
        color: white;
        padding: 0.4rem 0.8rem;
        border-radius: 4px;
        cursor: pointer;
        font-family: 'Space Grotesk', sans-serif;
        font-size: 0.8rem;
        transition: all 0.3s ease;
        margin-left: 1rem;
        backdrop-filter: blur(10px);
    }
    .lang-btn:hover {
        background: rgba(255, 255, 255, 0.15);
        border-color: rgba(255, 255, 255, 0.3);
    }
`;
document.head.appendChild(style);

// Initial trigger
reveal();
