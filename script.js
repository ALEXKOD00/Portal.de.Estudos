// script.js — lógica do Portal ACS com categorias (ATUALIZADO)

// Conteúdo por categoria
const CONTENT_BY_CATEGORY = {
  geral: {
    videos: [
      {
        id: 'v1',
        title: 'Introdução ao Sistema — Tela Inicial',
        youtube: 'https://www.youtube.com/watch?v=ScMzIvxBSi4',
        category: 'geral'
      },
      {
        id: 'v2',
        title: 'Como cadastrar um paciente',
        youtube: 'https://www.youtube.com/watch?v=ysz5S6PUM-U',
        category: 'geral'
      },
      {
        id: 'v3',
        title: 'Fluxo de atendimento completo',
        youtube: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        category: 'geral'
      }
    ],
    materials: [
      {
        id: 'm1',
        title: 'Guia rápido do Sistema (PDF)',
        filename: 'materiais/guia_geral.pdf',
        type: 'pdf',
        description: 'Manual completo do sistema',
        category: 'geral'
      },
      {
        id: 'm2',
        title: 'Fluxograma de Referência',
        filename: 'materiais/fluxograma_referencia.pdf',
        type: 'pdf',
        description: 'Fluxograma para encaminhamentos',
        category: 'geral'
      }
    ]
  },
  aprendizado: {
    videos: [
      {
        id: 'v4',
        title: 'Primeiros passos no sistema',
        youtube: 'https://www.youtube.com/watch?v=ScMzIvxBSi4',
        category: 'aprendizado'
      },
      {
        id: 'v5',
        title: 'Navegação e menus principais',
        youtube: 'https://www.youtube.com/watch?v=ysz5S6PUM-U',
        category: 'aprendizado'
      }
    ],
    materials: [
      {
        id: 'm3',
        title: 'Tutorial passo a passo',
        filename: 'materiais/tutorial_aprendizado.pdf',
        type: 'pdf',
        description: 'Aprenda a usar o sistema',
        category: 'aprendizado'
      }
    ]
  },
  acs: {
    videos: [
      {
        id: 'v6',
        title: 'Atualização de cadastro e questionário - ACS',
        youtube: 'https://youtu.be/AhHQbPDWfEI',
        category: 'acs'
      }
    ],
    materials: [
      {
        id: 'm4',
        title: 'Atualização de cadastro e questionário - ACS',
        filename: 'materiais/atualizacao_de_cadastro.pdf',
        type: 'pdf',
        description: 'Procedimentos para ACS',
        category: 'acs'
      }
    ]
  },
  recepcionista: {
    videos: [
      {
        id: 'v7',
        title: 'Agendamento de consultas - Recepção',
        youtube: 'https://www.youtube.com/watch?v=ysz5S6PUM-U',
        category: 'recepcionista'
      }
    ],
    materials: [
      {
        id: 'm5',
        title: 'Protocolo de recepção',
        filename: 'materiais/protocolo_recepcao.pdf',
        type: 'pdf',
        description: 'Fluxo de atendimento na recepção',
        category: 'recepcionista'
      }
    ]
  },
  medicos: {
    videos: [
      {
        id: 'v8',
        title: 'Prescrição médica no sistema',
        youtube: 'https://www.youtube.com/watch?v=ScMzIvxBSi4',
        category: 'medicos'
      }
    ],
    materials: [
      {
        id: 'm6',
        title: 'Guia para profissionais de saúde',
        filename: 'materiais/guia_medicos.pdf',
        type: 'pdf',
        description: 'Procedimentos clínicos',
        category: 'medicos'
      }
    ]
  },
  escuta: {
    videos: [
      {
        id: 'v9',
        title: 'Técnicas de escuta inicial',
        youtube: 'https://www.youtube.com/watch?v=ysz5S6PUM-U',
        category: 'escuta'
      }
    ],
    materials: [
      {
        id: 'm7',
        title: 'Manual de acolhimento',
        filename: 'materiais/manual_escuta.pdf',
        type: 'pdf',
        description: 'Técnicas de escuta e acolhimento',
        category: 'escuta'
      }
    ]
  }
};

// Elementos globais - usando verificação segura
const videoContainer = document.getElementById('video-container');
const materialContainer = document.getElementById('material-container');
const search = document.getElementById('search');
const commentInput = document.getElementById('commentInput');
const sendCommentBtn = document.getElementById('sendCommentBtn');
const commentsList = document.getElementById('commentsList');
const loginLink = document.getElementById('loginLink');
const logoutBtn = document.getElementById('logoutBtn');
const adminLink = document.getElementById('adminLink');
const commentHint = document.getElementById('commentHint');
const categoryTitle = document.getElementById('categoryTitle');
const categoryDescription = document.getElementById('categoryDescription');

// Elementos do menu
const sidebar = document.getElementById('sidebar');
const sidebarFloatingToggle = document.getElementById('sidebarFloatingToggle');
const sidebarOverlay = document.getElementById('sidebarOverlay');
const menuItems = document.querySelectorAll('.menu-item');

// Elementos do menu lateral (mobile)
const loginSidebarItem = document.getElementById('loginSidebarItem');
const logoutSidebarItem = document.getElementById('logoutSidebarItem');
const adminSidebarItem = document.getElementById('adminSidebarItem');

// IMPORTANTE: Use o SEU e-mail como admin
const adminEmails = ['pjdevalexandre@gmail.com'];

let currentCategory = 'geral';

// ========== FUNÇÕES DO MENU LATERAL ==========
function toggleSidebar() {
  if (!sidebar) return;
  
  const isMobile = window.innerWidth <= 1024;
  
  if (isMobile) {
    // Comportamento mobile - toggle do menu deslizante
    if (sidebar.classList.contains('mobile-open')) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  } else {
    // Comportamento desktop - toggle da sidebar minimizada
    sidebar.classList.toggle('collapsed');
  }
}

function openMobileMenu() {
  if (sidebar) sidebar.classList.add('mobile-open');
  if (sidebarOverlay) sidebarOverlay.classList.add('mobile-open');
  document.body.style.overflow = 'hidden';
}

function closeMobileMenu() {
  if (sidebar) sidebar.classList.remove('mobile-open');
  if (sidebarOverlay) sidebarOverlay.classList.remove('mobile-open');
  document.body.style.overflow = '';
}

function updateSidebarState() {
  const isMobile = window.innerWidth <= 1024;
  
  if (isMobile) {
    // No mobile, garantir que não fique no estado collapsed
    if (sidebar) sidebar.classList.remove('collapsed');
    // Fechar menu mobile ao redimensionar
    closeMobileMenu();
  } else {
    // No desktop, garantir que não fique no estado mobile
    if (sidebar) sidebar.classList.remove('mobile-open');
    if (sidebarOverlay) sidebarOverlay.classList.remove('mobile-open');
    document.body.style.overflow = '';
  }
}

// ========== NAVEGAÇÃO ENTRE CATEGORIAS ==========
function setActiveCategory(category) {
  // Remove active de todos os itens
  menuItems.forEach(item => item.classList.remove('active'));
  
  // Adiciona active ao item clicado
  const activeItem = document.querySelector(`[data-category="${category}"]`);
  if (activeItem) {
    activeItem.classList.add('active');
  }
  
  currentCategory = category;
  updateCategoryDisplay();
  buildUI();
  applySearch();
  
  // Fecha menu no mobile após seleção
  if (window.innerWidth <= 1024) {
    closeMobileMenu();
  }
}

function updateCategoryDisplay() {
  const categoryTitles = {
    geral: { title: '🌐 Conteúdo Geral', desc: 'Todos os materiais e videoaulas disponíveis' },
    aprendizado: { title: '📚 Área de Aprendizado', desc: 'Materiais introdutórios e tutoriais' },
    acs: { title: '👨‍⚕️ ACS - Agentes Comunitários', desc: 'Conteúdo específico para ACS' },
    recepcionista: { title: '💼 Recepcionistas', desc: 'Materiais para atendimento na recepção' },
    medicos: { title: '🥼 Profissionais de Saúde', desc: 'Conteúdo para médicos, dentistas e enfermeiros' },
    escuta: { title: '🎧 Escuta Inicial', desc: 'Técnicas de acolhimento e escuta qualificada' }
  };
  
  const category = categoryTitles[currentCategory] || categoryTitles.geral;
  if (categoryTitle) categoryTitle.textContent = category.title;
  if (categoryDescription) categoryDescription.textContent = category.desc;
}

// ========== CONSTRUÇÃO DA UI ==========
function buildUI() {
  const content = CONTENT_BY_CATEGORY[currentCategory] || CONTENT_BY_CATEGORY.geral;

  // Videos
  if (videoContainer) {
    videoContainer.innerHTML = '';
    if (content.videos && content.videos.length > 0) {
      content.videos.forEach(v => {
        const id = extractYouTubeID(v.youtube) || '';
        const div = document.createElement('div');
        div.className = 'card video-card';
        div.innerHTML = `
          <div style="position:relative;overflow:hidden;border-radius:8px;margin-bottom:12px">
            <iframe 
              style="width:100%;height:200px;border:0;border-radius:8px;" 
              src="https://www.youtube.com/embed/${id}" 
              title="${v.title}"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowfullscreen>
            </iframe>
          </div>
          <h3>${v.title}</h3>
        `;
        videoContainer.appendChild(div);
      });
    } else {
      videoContainer.innerHTML = '<p class="muted">Nenhuma videoaula disponível para esta categoria.</p>';
    }
  }

  // Materiais
  if (materialContainer) {
    materialContainer.innerHTML = '';
    if (content.materials && content.materials.length > 0) {
      content.materials.forEach(m => {
        const div = document.createElement('div');
        div.className = 'card material-card';
        div.innerHTML = `
          <h3>${m.title}</h3>
          <p class="muted">${m.description || ''}</p>
          <div style="margin-top:12px">
            <a class="btn small" href="${m.filename}" target="_blank" rel="noopener noreferrer">Abrir / Baixar</a>
          </div>
        `;
        materialContainer.appendChild(div);
      });
    } else {
      materialContainer.innerHTML = '<p class="muted">Nenhum material disponível para esta categoria.</p>';
    }
  }
}

// ========== SISTEMA DE BUSCA ==========
function applySearch() {
  const q = (search?.value || '').trim().toLowerCase();
  const content = CONTENT_BY_CATEGORY[currentCategory] || CONTENT_BY_CATEGORY.geral;
  
  if (!q) {
    document.querySelectorAll('.video-card, .material-card').forEach(card => {
      card.style.display = 'block';
    });
    return;
  }

  // Busca em vídeos
  const videoCards = document.querySelectorAll('.video-card');
  videoCards.forEach((card, index) => {
    const video = content.videos[index];
    if (video) {
      const title = video.title.toLowerCase();
      card.style.display = title.includes(q) ? 'block' : 'none';
    }
  });
  
  // Busca em materiais
  const materialCards = document.querySelectorAll('.material-card');
  materialCards.forEach((card, index) => {
    const material = content.materials[index];
    if (material) {
      const title = material.title.toLowerCase();
      const desc = (material.description || '').toLowerCase();
      card.style.display = (title.includes(q) || desc.includes(q)) ? 'block' : 'none';
    }
  });
}

function extractYouTubeID(url) {
  try {
    const u = new URL(url);
    if (u.hostname.includes('youtu.be')) return u.pathname.slice(1);
    if (u.searchParams.has('v')) return u.searchParams.get('v');
    const parts = u.pathname.split('/');
    return parts.pop();
  } catch (e) {
    return null;
  }
}

// ========== SISTEMA DE COMENTÁRIOS ==========
async function loadComments() {
  if (!commentsList) return;
  commentsList.innerHTML = '<p class="muted">Carregando comentários...</p>';
  try {
    const snap = await db.collection('comentarios').orderBy('data', 'desc').limit(200).get();
    commentsList.innerHTML = '';
    
    if (snap.empty) {
      commentsList.innerHTML = '<p class="muted">Nenhum comentário ainda. Seja o primeiro a comentar!</p>';
      return;
    }
    
    snap.forEach(doc => {
      const c = doc.data();
      const div = document.createElement('div');
      div.className = 'card comment-card';
      div.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:flex-start">
          <strong>${c.usuario||'---'}</strong>
          <small class="muted">${c.data ? new Date(c.data.seconds*1000).toLocaleString() : 'Data inválida'}</small>
        </div>
        <p style="margin-top:8px;margin-bottom:0">${c.texto}</p>
      `;
      commentsList.appendChild(div);
    });
  } catch (err) {
    console.error('Erro ao carregar comentários:', err);
    commentsList.innerHTML = '<p class="muted">Erro ao carregar comentários.</p>';
  }
}

async function sendComment() {
  const user = auth.currentUser;
  if (!user) {
    alert('Você precisa entrar para comentar. Clique em "Entrar".');
    window.location.href = 'login.html';
    return;
  }
  
  const text = (commentInput?.value || '').trim();
  if (!text) {
    alert('Digite algo antes de enviar.');
    if (commentInput) commentInput.focus();
    return;
  }
  
  try {
    sendCommentBtn.disabled = true;
    sendCommentBtn.textContent = 'Enviando...';
    
    await db.collection('comentarios').add({
      usuario: user.email,
      texto: text,
      data: firebase.firestore.FieldValue.serverTimestamp()
    });
    
    if (commentInput) commentInput.value = '';
    await loadComments();
  } catch (err) {
    console.error('Erro ao enviar comentário:', err);
    alert('Erro ao enviar comentário. Tente novamente.');
  } finally {
    sendCommentBtn.disabled = false;
    sendCommentBtn.textContent = 'Enviar comentário';
  }
}

// ========== SISTEMA DE ACESSOS ==========
async function logAccess(user) {
  try {
    await db.collection('acessos').add({
      usuario: user ? user.email : 'visitante',
      data: firebase.firestore.FieldValue.serverTimestamp()
    });
  } catch (err) {
    console.error('Erro ao registrar acesso', err);
  }
}

// ========== SISTEMA DE AUTENTICAÇÃO ==========
function updateAuthUI(user) {
  // Elementos do header (desktop)
  const loginLink = document.getElementById('loginLink');
  const logoutBtn = document.getElementById('logoutBtn');
  const adminLink = document.getElementById('adminLink');
  
  // Elementos do menu lateral (mobile)
  const loginSidebarItem = document.getElementById('loginSidebarItem');
  const logoutSidebarItem = document.getElementById('logoutSidebarItem');
  const adminSidebarItem = document.getElementById('adminSidebarItem');

  if (user) {
    console.log('Usuário logado:', user.email);
    
    // Desktop - header
    if (loginLink) loginLink.style.display = 'none';
    if (logoutBtn) logoutBtn.style.display = 'inline-block';
    
    // Mobile - menu lateral
    if (loginSidebarItem) loginSidebarItem.style.display = 'none';
    if (logoutSidebarItem) logoutSidebarItem.style.display = 'block';

    const isAdmin = adminEmails.includes(user.email);
    if (isAdmin) {
      console.log('Usuário é admin');
      // Desktop - header
      if (adminLink) adminLink.style.display = 'inline-block';
      // Mobile - menu lateral
      if (adminSidebarItem) adminSidebarItem.style.display = 'block';
    } else {
      // Desktop - header
      if (adminLink) adminLink.style.display = 'none';
      // Mobile - menu lateral
      if (adminSidebarItem) adminSidebarItem.style.display = 'none';
    }
    
    if (commentHint) {
      commentHint.textContent = `Logado como: ${user.email} ${isAdmin ? '(Admin)' : ''}`;
    }
  } else {
    console.log('Usuário não logado');
    
    // Desktop - header
    if (loginLink) loginLink.style.display = 'inline-block';
    if (logoutBtn) logoutBtn.style.display = 'none';
    if (adminLink) adminLink.style.display = 'none';
    
    // Mobile - menu lateral
    if (loginSidebarItem) loginSidebarItem.style.display = 'block';
    if (logoutSidebarItem) logoutSidebarItem.style.display = 'none';
    if (adminSidebarItem) adminSidebarItem.style.display = 'none';
    
    if (commentHint) {
      commentHint.textContent = '* É preciso entrar com e-mail para comentar.';
    }
  }
}

function checkAuth() {
  if (typeof auth === 'undefined') {
    console.error('Firebase Auth não está inicializado');
    return;
  }
  
  auth.onAuthStateChanged(user => {
    console.log('Estado de autenticação alterado:', user ? user.email : 'Não logado');
    updateAuthUI(user);
    
    if (user) {
      logAccess(user);
    } else {
      logAccess(null);
    }
    
    loadComments();
  });
}

// ========== INICIALIZAÇÃO ==========
function initializeEventListeners() {
  // Configurar botão flutuante do menu (único controle)
  if (sidebarFloatingToggle) {
    sidebarFloatingToggle.addEventListener('click', function(e) {
      e.stopPropagation();
      toggleSidebar();
    });
  }
  
  // Overlay para fechar menu no mobile
  if (sidebarOverlay) {
    sidebarOverlay.addEventListener('click', closeMobileMenu);
  }
  
  // Fechar menu ao clicar em links no mobile
  menuItems.forEach(item => {
    if (item.dataset.category) {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        setActiveCategory(item.dataset.category);
      });
    }
  });
  
  // Logout do menu lateral (mobile)
  if (logoutSidebarItem) {
    logoutSidebarItem.addEventListener('click', (e) => {
      e.preventDefault();
      auth.signOut().then(() => {
        window.location.href = 'login.html';
      }).catch(err => {
        console.error('Erro ao fazer logout:', err);
      });
    });
  }
  
  // Logout do header (desktop)
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      auth.signOut().then(() => {
        window.location.href = 'login.html';
      }).catch(err => {
        console.error('Erro ao fazer logout:', err);
      });
    });
  }
  
  // Busca
  if (search) {
    search.addEventListener('input', applySearch);
  }
  
  // Comentários
  if (sendCommentBtn) {
    sendCommentBtn.addEventListener('click', sendComment);
  }
  
  if (commentInput) {
    commentInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter' && e.ctrlKey) {
        sendComment();
      }
    });
  }
  
  // Fechar menu ao pressionar ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMobileMenu();
    }
  });
}

function loadDynamicContent() {
  // Tenta carregar data.json para conteúdo dinâmico
  fetch('data.json')
    .then(r => {
      if (!r.ok) throw new Error('Arquivo data.json não encontrado');
      return r.json();
    })
    .then(json => {
      // Atualizar conteúdo das categorias
      Object.keys(json).forEach(category => {
        if (CONTENT_BY_CATEGORY[category]) {
          if (json[category].videos) CONTENT_BY_CATEGORY[category].videos = json[category].videos;
          if (json[category].materials) CONTENT_BY_CATEGORY[category].materials = json[category].materials;
        }
      });
      buildUI();
      applySearch();
    })
    .catch(err => {
      console.log('Data.json não encontrado, usando conteúdo padrão');
    });
}

// ========== EVENTO PRINCIPAL ==========
document.addEventListener('DOMContentLoaded', () => {
  console.log('Inicializando portal ACS...');
  
  // Verificar se Firebase está disponível
  if (typeof firebase === 'undefined') {
    console.error('Firebase não está carregado');
    return;
  }
  
  // Verificar autenticação
  checkAuth();
  
  // Inicializar event listeners
  initializeEventListeners();
  
  // Construir interface
  buildUI();
  applySearch();
  
  // Configurar responsividade
  window.addEventListener('resize', updateSidebarState);
  updateSidebarState();
  
  // Carregar conteúdo dinâmico
  loadDynamicContent();
  
  console.log('Portal ACS inicializado com sucesso!');
});

// ========== TRATAMENTO DE ERROS GLOBAIS ==========
window.addEventListener('error', (e) => {
  console.error('Erro global:', e.error);
});

// Exportar funções para uso global (se necessário)
window.PortalACS = {
  setActiveCategory,
  toggleSidebar,
  buildUI,
  applySearch
};