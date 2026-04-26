// Localization
const translations = {
    en: {
        nav_home: "Home",
        nav_services: "Services",
        nav_work: "Work",
        nav_pricing: "Pricing",
        nav_contact: "Contact Us",
        hero_badge: "Innovation at Scale",
        hero_title: "Crafting Digital <span>Experiences</span> That Matter.",
        hero_desc: "We combine strategy, design, and technology to help brands grow in the digital age.",
        hero_btn_work: "View Our Work",
        hero_btn_learn: "Learn More",
        hero_stat: "Client Satisfaction",
        services_subtitle: "Expertise",
        services_title: "Our Specialized Services",
        services_desc: "Tailored solutions for modern business challenges.",
        service1_title: "Brand Identity",
        service1_desc: "We create memorable brand stories that resonate with your audience and build lasting trust.",
        service2_title: "Web Development",
        service2_desc: "High-performance websites built with the latest technologies for speed, security, and scalability.",
        service3_title: "Digital Marketing",
        service3_desc: "Data-driven strategies to amplify your online presence and drive measurable growth.",
        work_subtitle: "Portfolio",
        work_title: "Featured Projects",
        work_desc: "A glimpse into our creative journey and successful collaborations.",
        work1_tag: "E-Commerce",
        work1_title: "Aether Fashion",
        work1_desc: "A luxury fashion experience with seamless interactions.",
        work2_tag: "SaaS",
        work2_title: "Nova Analytics",
        work2_desc: "Transforming complex data into beautiful, actionable insights.",
        work3_tag: "Real Estate",
        work3_title: "Elysium Realty",
        work3_desc: "Defining the standard for luxury property discovery.",
        pricing_subtitle: "Investment",
        pricing_title: "Transparent Pricing",
        pricing_desc: "Choose the plan that fits your current growth stage.",
        plan1_title: "Starter",
        plan2_title: "Growth",
        plan3_title: "Scale",
        plan3_price: "Custom",
        currency: "$",
        plan_period: "/project",
        plan_contact: "/contact",
        plan_popular: "Most Popular",
        plan1_f1: "5 Page Website",
        plan1_f2: "Responsive Design",
        plan1_f3: "Basic SEO Optimization",
        plan1_f4: "Contact Form Integration",
        plan1_f5: "1 Month Support",
        plan1_btn: "Choose Starter",
        plan2_f1: "Custom E-Commerce",
        plan2_f2: "Full Brand Identity",
        plan2_f3: "Advanced SEO Strategy",
        plan2_f4: "CMS Integration",
        plan2_f5: "3 Months Support",
        plan2_btn: "Choose Growth",
        plan3_f1: "Enterprise Solutions",
        plan3_f2: "Dedicated Team",
        plan3_f3: "Marketing Automation",
        plan3_f4: "Security & Compliance",
        plan3_f5: "Lifetime Support",
        plan3_btn: "Contact Us",
        contact_subtitle: "Get In Touch",
        contact_title: "Let's Build Something <span>Great</span>",
        contact_desc: "Ready to start your next project? We're here to help you grow.",
        contact_name: "Your Name",
        contact_email: "Your Email",
        contact_msg: "Tell us about your project",
        contact_btn: "Send Message",
        footer_about: "Elevating brands through high-end digital design and strategic innovation.",
        footer_col1_title: "Company",
        footer_col1_l1: "About Us",
        footer_col1_l2: "Services",
        footer_col1_l3: "Work",
        footer_col1_l4: "Blog",
        footer_col2_title: "Resources",
        footer_col2_l1: "Documentation",
        footer_col2_l2: "Help Center",
        footer_col2_l3: "Privacy Policy",
        footer_col2_l4: "Terms of Service",
        footer_col3_title: "Stay Updated",
        footer_col3_desc: "Get the latest insights delivered to your inbox.",
        footer_newsletter_placeholder: "Email Address",
        footer_newsletter_btn: "Join",
        footer_copy: "All rights reserved."
    },
    sk: {
        nav_home: "Domov",
        nav_services: "Služby",
        nav_work: "Naša práca",
        nav_pricing: "Cenník",
        nav_contact: "Kontakt",
        hero_badge: "Inovácia vo veľkom",
        hero_title: "Tvoríme digitálne <span>zážitky</span>, na ktorých záleží.",
        hero_desc: "Spájame stratégiu, dizajn a technológie, aby sme pomohli značkám rásť v digitálnej ére.",
        hero_btn_work: "Pozrieť našu prácu",
        hero_btn_learn: "Dozvedieť sa viac",
        hero_stat: "Spokojnosť klientov",
        services_subtitle: "Odbornosť",
        services_title: "Naše špecializované služby",
        services_desc: "Riešenia na mieru pre moderné obchodné výzvy.",
        service1_title: "Identita značky",
        service1_desc: "Vytvárame nezabudnuteľné príbehy značiek, ktoré rezonujú s vaším publikom a budujú trvalú dôveru.",
        service2_title: "Vývoj webstránok",
        service2_desc: "Vysoko výkonné webové stránky postavené na najnovších technológiách pre rýchlosť, bezpečnosť a škálovateľnosť.",
        service3_title: "Digitálny marketing",
        service3_desc: "Stratégie založené na dátach, ktoré posilnia vašu online prítomnosť a zabezpečia merateľný rast.",
        work_subtitle: "Portfólio",
        work_title: "Vybrané projekty",
        work_desc: "Pohľad na našu kreatívnu cestu a úspešné spolupráce.",
        work1_tag: "E-commerce",
        work1_title: "Aether Fashion",
        work1_desc: "Luxusný módny zážitok s plynulými interakciami.",
        work2_tag: "SaaS",
        work2_title: "Nova Analytics",
        work2_desc: "Premena komplexných dát na krásne a využiteľné poznatky.",
        work3_tag: "Nehnuteľnosti",
        work3_title: "Elysium Realty",
        work3_desc: "Definovanie štandardu pre objavovanie luxusných nehnuteľností.",
        pricing_subtitle: "Investícia",
        pricing_title: "Transparentné ceny",
        pricing_desc: "Vyberte si plán, ktorý vyhovuje vašej aktuálnej fáze rastu.",
        plan1_title: "Štart",
        plan2_title: "Rast",
        plan3_title: "Rozsah",
        plan3_price: "Na mieru",
        currency: "€",
        plan_period: "/projekt",
        plan_contact: "/kontakt",
        plan_popular: "Najpopulárnejšie",
        plan1_f1: "Webstránka s 5 podstránkami",
        plan1_f2: "Responzívny dizajn",
        plan1_f3: "Základná SEO optimalizácia",
        plan1_f4: "Integrácia kontaktného formulára",
        plan1_f5: "1 mesiac podpory",
        plan1_btn: "Vybrať Štart",
        plan2_f1: "E-shop na mieru",
        plan2_f2: "Kompletná identita značky",
        plan2_f3: "Pokročilá SEO stratégia",
        plan2_f4: "Integrácia CMS",
        plan2_f5: "3 mesiace podpory",
        plan2_btn: "Vybrať Rast",
        plan3_f1: "Podnikové riešenia",
        plan3_f2: "Vyhradený tím",
        plan3_f3: "Automatizácia marketingu",
        plan3_f4: "Bezpečnosť a zhoda",
        plan3_f5: "Doživotná podpora",
        plan3_btn: "Kontaktujte nás",
        contact_subtitle: "Ozvite sa nám",
        contact_title: "Poďme vybudovať niečo <span>skvelé</span>",
        contact_desc: "Ste pripravení začať svoj ďalší projekt? Sme tu, aby sme vám pomohli rásť.",
        contact_name: "Vaše meno",
        contact_email: "Váš e-mail",
        contact_msg: "Povedzte nám o svojom projekte",
        contact_btn: "Odoslať správu",
        footer_about: "Pozdvihujeme značky prostredníctvom špičkového digitálneho dizajnu a strategických inovácií.",
        footer_col1_title: "Spoločnosť",
        footer_col1_l1: "O nás",
        footer_col1_l2: "Služby",
        footer_col1_l3: "Práca",
        footer_col1_l4: "Blog",
        footer_col2_title: "Zdroje",
        footer_col2_l1: "Dokumentácia",
        footer_col2_l2: "Centrum pomoci",
        footer_col2_l3: "Ochrana súkromia",
        footer_col2_l4: "Zmluvné podmienky",
        footer_col3_title: "Zostaňte v obraze",
        footer_col3_desc: "Získajte najnovšie poznatky priamo do vašej schránky.",
        footer_newsletter_placeholder: "E-mailová adresa",
        footer_newsletter_btn: "Pridať sa",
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

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Navbar scroll effect
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.padding = '1rem 0';
        navbar.style.background = 'rgba(2, 6, 23, 0.95)';
    } else {
        navbar.style.padding = '1.5rem 0';
        navbar.style.background = 'rgba(2, 6, 23, 0.8)';
    }
});

// Scroll Reveal Animation using Intersection Observer
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('reveal-active');
        }
    });
}, observerOptions);

document.querySelectorAll('.service-card, .hero-content, .section-header, .work-card, .pricing-card').forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
});

// Add these styles dynamically for the reveal effect and language button
const style = document.createElement('style');
style.textContent = `
    .reveal {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
    }
    .reveal-active {
        opacity: 1;
        transform: translateY(0);
    }
    .lang-btn {
        background: rgba(255, 255, 255, 0.1);
        border: 1px solid rgba(255, 255, 255, 0.2);
        color: white;
        padding: 0.5rem 1rem;
        border-radius: 8px;
        cursor: pointer;
        font-family: 'Outfit', sans-serif;
        font-weight: 600;
        transition: all 0.3s ease;
        margin-left: 1rem;
    }
    .lang-btn:hover {
        background: rgba(255, 255, 255, 0.2);
        transform: translateY(-2px);
    }
`;
document.head.appendChild(style);
