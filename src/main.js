import './style.css'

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

function init() {
  projectList.innerHTML = projects.map(p => `
    <li class="project-item ${p.id === 'lumina' ? 'active' : ''}" data-id="${p.id}">
      <div class="project-icon">${p.icon}</div>
      <div class="project-info">
        <h3>${p.name}</h3>
        <p>${p.description}</p>
      </div>
    </li>
  `).join('');

  // Add event listeners
  document.querySelectorAll('.project-item').forEach(item => {
    item.addEventListener('click', () => {
      loadProject(item.dataset.id);
    });
  });

  // Load first project by default
  loadProject('lumina');
}

// Controls
document.querySelector('[title="Refresh"]').addEventListener('click', () => {
  iframe.contentWindow.location.reload();
});

document.querySelector('[title="New Tab"]').addEventListener('click', () => {
  window.open(iframe.src, '_blank');
});

init();
