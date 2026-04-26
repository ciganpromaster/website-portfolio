import './style.css'

const translations = {
    en: {
        footer_copy: "© 2024 Portfolio Hub",
        projects: {
            lumina: { name: "Lumina Agency", desc: "Digital Creative Agency" },
            aether: { name: "Aether Fashion", desc: "Luxury Fashion House" },
            nova: { name: "Nova Analytics", desc: "SaaS Data Platform" },
            elysium: { name: "Elysium Realty", desc: "Luxury Real Estate" },
            pulse: { name: "Pulse Fitness", desc: "Health & Wellness" },
            horizon: { name: "Horizon Architecture", desc: "Premium Design" },
            apex: { name: "Apex Logistics", desc: "Global Supply Chain" }
        }
    },
    sk: {
        footer_copy: "© 2024 Portfólio Hub",
        projects: {
            lumina: { name: "Agentúra Lumina", desc: "Digitálna kreatívna agentúra" },
            aether: { name: "Aether Fashion", desc: "Luxusný módny dom" },
            nova: { name: "Nova Analytics", desc: "SaaS dátová platforma" },
            elysium: { name: "Elysium Realty", desc: "Luxusné nehnuteľnosti" },
            pulse: { name: "Pulse Fitness", desc: "Zdravie a wellness" },
            horizon: { name: "Horizon Architecture", desc: "Prémiový dizajn" },
            apex: { name: "Apex Logistics", desc: "Globálny reťazec" }
        }
    }
};

let currentLang = 'en';

const projects = [
  {
    id: 'lumina',
    name: 'Lumina Agency',
    description: 'Digital Creative Agency',
    path: '/projects/lumina/index.html',
    icon: 'L'
  },
  {
    id: 'aether',
    name: 'Aether Fashion',
    description: 'Luxury Fashion House',
    path: '/projects/aether/index.html',
    icon: 'A'
  },
  {
    id: 'nova',
    name: 'Nova Analytics',
    description: 'SaaS Data Platform',
    path: '/projects/nova/index.html',
    icon: 'N'
  },
  {
    id: 'elysium',
    name: 'Elysium Realty',
    description: 'Luxury Real Estate',
    path: '/projects/elysium/index.html',
    icon: 'E'
  },
  {
    id: 'pulse',
    name: 'Pulse Fitness',
    description: 'Health & Wellness',
    path: '/projects/pulse/index.html',
    icon: 'P'
  },
  {
    id: 'horizon',
    name: 'Horizon Architecture',
    description: 'Premium Design',
    path: '/projects/horizon/index.html',
    icon: 'H'
  },
  {
    id: 'apex',
    name: 'Apex Logistics',
    description: 'Global Supply Chain',
    path: '/projects/apex/index.html',
    icon: 'A'
  }
];

const projectList = document.getElementById('project-list');
const iframe = document.getElementById('project-iframe');

function loadProject(projectId) {
  const project = projects.find(p => p.id === projectId);
  if (!project || !project.path) return;

  // Add loading animation
  iframe.classList.add('iframe-loading');
  
  setTimeout(() => {
    iframe.src = project.path;
    
    // Update Active State in UI
    document.querySelectorAll('.project-item').forEach(item => {
      item.classList.remove('active');
      if (item.dataset.id === projectId) {
        item.classList.add('active');
      }
    });
  }, 300);

  iframe.onload = () => {
    iframe.classList.remove('iframe-loading');
  };
}

function updateHubText() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[currentLang][key]) {
            el.innerHTML = translations[currentLang][key];
        }
    });

    renderProjectList();
    document.getElementById('hub-lang-switch').textContent = currentLang === 'en' ? 'SK' : 'EN';
}

function renderProjectList() {
    projectList.innerHTML = projects.map(p => {
        const trans = translations[currentLang].projects[p.id];
        return `
            <li class="project-item ${p.id === 'lumina' ? 'active' : ''}" data-id="${p.id}">
            <div class="project-icon">${p.icon}</div>
            <div class="project-info">
                <h3>${trans ? trans.name : p.name}</h3>
                <p>${trans ? trans.desc : p.description}</p>
            </div>
            </li>
        `;
    }).join('');

    // Re-attach listeners
    document.querySelectorAll('.project-item').forEach(item => {
        item.addEventListener('click', () => {
            loadProject(item.dataset.id);
        });
    });
}

function init() {
  renderProjectList();
  loadProject('lumina');
}

document.getElementById('hub-lang-switch').addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'sk' : 'en';
    updateHubText();
});

// Controls
document.querySelector('[title="Refresh"]').addEventListener('click', () => {
  iframe.contentWindow.location.reload();
});

document.querySelector('[title="New Tab"]').addEventListener('click', () => {
  window.open(iframe.src, '_blank');
});

init();

// Add styles for hub lang button
const style = document.createElement('style');
style.textContent = `
    .hub-lang-btn {
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid var(--glass-border);
        color: white;
        padding: 4px 8px;
        border-radius: 4px;
        font-size: 0.7rem;
        cursor: pointer;
        transition: all 0.2s ease;
    }
    .hub-lang-btn:hover {
        background: rgba(255, 255, 255, 0.1);
    }
`;
document.head.appendChild(style);
