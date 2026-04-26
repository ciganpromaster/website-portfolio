const translations = {
    en: {
        seo_title: "Pulse Fitness & Wellness | Modern Training & Personalized Results",
        seo_desc: "Elevate your fitness journey with Pulse. Next-generation equipment, expert trainers, and a premium atmosphere designed for results.",
        nav_about: "About",
        nav_training: "Training",
        nav_membership: "Membership",
        nav_join: "Join Now",
        hero_badge: "Elite Performance",
        hero_title: "Redefine Your <span>Limits.</span>",
        hero_desc: "Step into the future of fitness. Expert guidance, cutting-edge technology, and a community built on strength.",
        hero_btn_start: "Get Started",
        hero_btn_programs: "Our Programs",
        about_title: "Beyond the Workout",
        about_p1: "At Pulse, we believe fitness is more than just lifting weights. It's about a holistic approach to health, recovery, and peak performance.",
        stat_trainers: "Expert Trainers",
        stat_access: "Access",
        stat_results: "Result Driven",
        train_title: "Specialized Training",
        train_desc: "Tailored programs designed to meet your specific goals.",
        prog1_title: "Strength & Power",
        prog1_desc: "Build raw strength and muscle mass with our advanced powerlifting programs.",
        prog2_title: "HIIT & Cardio",
        prog2_desc: "High-intensity sessions designed to torch calories and improve endurance.",
        prog3_title: "Recovery & Yoga",
        prog3_desc: "Balance your intensity with guided recovery and mobility sessions.",
        mem_title: "Choose Your Plan",
        mem_desc: "Investment in your health that pays dividends for life.",
        plan1_title: "Essential",
        plan2_title: "Pro Athlete",
        plan_popular: "Most Popular",
        currency: "$",
        per_mo: "/mo",
        plan_btn: "Choose Plan",
        cont_title: "Start Your Transformation",
        cont_desc: "Leave your details and our team will reach out to you.",
        cont_name: "Full Name",
        cont_email: "Email Address",
        cont_btn: "Join Pulse",
        footer_copy: "© 2024 Pulse Fitness & Wellness. All rights reserved."
    },
    sk: {
        seo_title: "Pulse Fitness & Wellness | Moderný tréning a individuálne výsledky",
        seo_desc: "Pozdvihnite svoju fitness cestu s Pulse. Vybavenie novej generácie, expertní tréneri a prémiová atmosféra navrhnutá pre výsledky.",
        nav_about: "O nás",
        nav_training: "Tréning",
        nav_membership: "Členstvo",
        nav_join: "Pridať sa",
        hero_badge: "Elitný výkon",
        hero_title: "Prekonajte svoje <span>limity.</span>",
        hero_desc: "Vstúpte do budúcnosti fitness. Odborné vedenie, špičková technológia a komunita postavená na sile.",
        hero_btn_start: "Začať teraz",
        hero_btn_programs: "Naše programy",
        about_title: "Viac než len tréning",
        about_p1: "V Pulse veríme, že fitness je viac než len dvíhanie činiek. Je to o holistickom prístupe k zdraviu, regenerácii a špičkovému výkonu.",
        stat_trainers: "Expertní tréneri",
        stat_access: "Prístup",
        stat_results: "Zamerané na výsledky",
        train_title: "Špecializovaný tréning",
        train_desc: "Programy šité na mieru navrhnuté tak, aby splnili vaše špecifické ciele.",
        prog1_title: "Sila a výkon",
        prog1_desc: "Budujte čistú silu a svalovú hmotu s našimi pokročilými silovými programami.",
        prog2_title: "HIIT a kardio",
        prog2_desc: "Vysoko intenzívne tréningy navrhnuté na spaľovanie kalórií a zlepšenie vytrvalosti.",
        prog3_title: "Regenerácia a Joga",
        prog3_desc: "Vyvážte svoju intenzitu riadenou regeneráciou a lekciami mobility.",
        mem_title: "Vyberte si svoj plán",
        mem_desc: "Investícia do vášho zdravia, ktorá sa vám bude vracať po celý život.",
        plan1_title: "Základný",
        plan2_title: "Pro Športovec",
        plan_popular: "Najpopulárnejšie",
        currency: "",
        per_mo: "€ / mes.",
        plan_btn: "Vybrať plán",
        cont_title: "Začnite svoju premenu",
        cont_desc: "Zanechajte nám svoje údaje a náš tím sa vám ozve.",
        cont_name: "Celé meno",
        cont_email: "E-mailová adresa",
        cont_btn: "Pridať sa k Pulse",
        footer_copy: "© 2024 Pulse Fitness & Wellness. Všetky práva vyhradené."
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

document.querySelectorAll('section, .hero-content, .program-card, .price-card').forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
});

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        nav.style.top = '1rem';
        nav.style.padding = '0.5rem 0';
    } else {
        nav.style.top = '2rem';
        nav.style.padding = '1rem 0';
    }
});

// Form Submission
document.getElementById('pulse-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button');
    const originalText = btn.textContent;
    btn.textContent = 'Processing...';
    setTimeout(() => {
        btn.textContent = 'Welcome to the Team!';
        e.target.reset();
        setTimeout(() => btn.textContent = originalText, 3000);
    }, 1500);
});
