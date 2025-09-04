// Variables globales
let currentLanguage = 'Spanish';
let currentStory = null;
let currentChapterIndex = 0;
let storyChapters = [];
let currentStoryId = null;
let currentEditingStory = null;
let storyTypeSelected = null;
let cart = [];
let storeBalance = 0;

// Sistema de PIN de seguridad
let securityPinData = {
  pins: {
    'donovanyaztel1863@gmail.com': '458113',
    'camarece@gmail.com': '453122'
  },
  sentPins: {
    'donovanyaztel1863@gmail.com': {
      sent: true,
      timestamp: Date.now(),
      pin: '458113'
    },
    'camarece@gmail.com': {
      sent: true,
      timestamp: Date.now(),
      pin: '453122'
    }
  },
  timerInterval: null,
  timeLeft: 23 * 60,
  isActive: false,
  autoSendInterval: null,
  lastSentTime: 0
};

/*********************** FUNCIONES DE INICIALIZACIÓN ***********************/
function esDispositivoMovil() {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

// Modo offline
window.addEventListener('offline', function() {
  document.body.innerHTML = `
    <div id="offline-modal">
      <img src="https://ideogram.ai/assets/image/lossless/response/ZL-_GzzNQdy7CzioYPtDHg" alt="Sin conexión">
    </div>`;
});

window.addEventListener('online', function() {
  location.reload();
});

// Configuración del tema basado en el tiempo
function setThemeBasedOnTime() {
  const hour = new Date().getHours();
  let bg, fontColor;
  if (hour >= 6 && hour < 18) {
    bg = "#ffffff";
    fontColor = "#58CC02";
  } else {
    bg = "#0d1b2a";
    fontColor = "#58CC02";
  }
  document.body.style.backgroundColor = bg;
  document.body.style.color = fontColor;
  updateSectionThemes(bg, fontColor);
  const bottomNav = document.getElementById('bottom-nav');
  if (bottomNav) {
    bottomNav.style.backgroundColor = (hour >= 6 && hour < 18) ?
      "rgba(255,255,255,0.8)" :
      "rgba(13,27,42,0.8)";
  }
}

function updateSectionThemes(bg, fontColor) {
  const sections = [
    "search-view",
    "profile-view",
    "story-detail-modal",
    "story-creation-view",
    "story-details-view",
    "story-edit-view",
    "profile-edit-modal",
    "author-profile-modal",
    "support-modal",
    "followers-modal",
    "following-modal",
    "notifications-modal",
    "report-modal",
    "report-response-modal",
    "admin-response-modal",
    "blocked-error-modal"
  ];
  sections.forEach(function(id) {
    var el = document.getElementById(id);
    if (el) {
      el.style.backgroundColor = bg;
      el.style.color = fontColor;
    }
  });
}

// Event listeners para inicialización
window.addEventListener('load', setThemeBasedOnTime);
window.addEventListener('load', function() {
  if (window.innerWidth >= 1024) {
    document.body.classList.add('desktop');
  }
  
  setTimeout(() => {
    const user = firebase.auth().currentUser;
    if (user) {
      setupAutoDetectors();
      forceProfileUpdate();
    }
  }, 2000);
});

/*********************** NAVEGACIÓN ***********************/
function openHome() {
  console.log('Abriendo home');
  // Lógica para mostrar home
}

function openSearch() {
  console.log('Abriendo búsqueda');
  // Lógica para mostrar búsqueda
}

function openCommunity() {
  console.log('Abriendo comunidad');
  // Lógica para mostrar comunidad
}

function openStore() {
  console.log('Abriendo tienda');
  // Lógica para mostrar tienda
}

function openCreatorHub() {
  console.log('Abriendo centro de creadores');
  // Lógica para mostrar centro de creadores
}

function openProfile() {
  console.log('Abriendo perfil');
  // Lógica para mostrar perfil
}

function openCalendar() {
  console.log('Abriendo calendario');
  // Lógica para mostrar calendario
}

function openLiveStreamModal() {
  console.log('Abriendo transmisión en vivo');
  // Lógica para mostrar transmisión en vivo
}

function openMessages() {
  console.log('Abriendo mensajes');
  // Lógica para mostrar mensajes
}

function openNotifications() {
  console.log('Abriendo notificaciones');
  // Lógica para mostrar notificaciones
}

function closeNotifications() {
  console.log('Cerrando notificaciones');
  // Lógica para cerrar notificaciones
}

/*********************** FUNCIONES DE PERFIL ***********************/
function updateAllProfileImages(imageUrl) {
  const defaultImage = 'https://via.placeholder.com/150';
  const finalImageUrl = imageUrl || defaultImage;
  
  const profileElements = [
    'bottom-nav-profile-pic',
    'profile-image',
    'profile-image-desktop', 
    'edit-profile-image-mobile',
    'edit-profile-image-desktop',
    'current-user-avatar'
  ];
  
  profileElements.forEach(elementId => {
    const element = document.getElementById(elementId);
    if (element) {
      element.src = finalImageUrl;
    }
  });
}

function saveProfileImageToFirebase(imageDataUrl) {
  const user = firebase.auth().currentUser;
  if (user) {
    firebase.database().ref('users/' + user.uid).update({
      profileImage: imageDataUrl
    }).then(() => {
      console.log('Imagen de perfil guardada y sincronizada');
      updateAllProfileImages(imageDataUrl);
    }).catch(error => {
      console.error('Error al guardar imagen:', error);
    });
  }
}

function handleProfileImageUpload(event) {
  const file = event.target.files[0];
  if (!file) return;
  
  const reader = new FileReader();
  reader.onload = function(e) {
    const imageDataUrl = e.target.result;
    updateAllProfileImages(imageDataUrl);
    saveProfileImageToFirebase(imageDataUrl);
  }
  
  if (file) {
    reader.readAsDataURL(file);
  }
}

/*********************** FUNCIONES DE HISTORIAS ***********************/
function openStoryCreation() {
  console.log('Abriendo creación de historia');
  // Lógica para mostrar creación de historia
}

function closeStoryCreation() {
  console.log('Cerrando creación de historia');
  // Lógica para cerrar creación de historia
}

function selectStoryType(type) {
  storyTypeSelected = type;
  console.log('Tipo de historia seleccionado:', type);
  // Lógica para manejar selección de tipo de historia
}

function openStoryDetail(story) {
  if (!story || !story.id) {
    console.error('ID de historia no válido');
    return;
  }
  console.log('Abriendo detalle de historia:', story.id);
  // Lógica para mostrar detalle de historia
}

function loadStoriesFromFirebase() {
  // Cargar nuevos lanzamientos
  firebase.database().ref('stories').orderByChild('createdAt').limitToLast(10).on('value', (snapshot) => {
    const stories = [];
    snapshot.forEach((child) => {
      stories.unshift({
        id: child.key,
        ...child.val()
      });
    });
    displayStoriesInSection('new-releases', stories);
  });

  // Cargar historias populares
  firebase.database().ref('stories').orderByChild('views').limitToLast(10).on('value', (snapshot) => {
    const stories = [];
    snapshot.forEach((child) => {
      stories.unshift({
        id: child.key,
        ...child.val()
      });
    });
    displayStoriesInSection('popular', stories);
  });

  // Cargar top 10
  firebase.database().ref('stories').orderByChild('ratingValue').limitToLast(10).on('value', (snapshot) => {
    const stories = [];
    snapshot.forEach((child) => {
      stories.unshift({
        id: child.key,
        ...child.val()
      });
    });
    displayStoriesInSection('top10', stories);
  });
}

function displayStoriesInSection(sectionId, stories) {
  const container = document.getElementById(sectionId);
  if (!container || !stories || stories.length === 0) return;

  container.innerHTML = '';

  stories.forEach(story => {
    const storyCard = document.createElement('div');
    storyCard.className = 'story-card cursor-pointer flex-shrink-0 w-40';
    
    storyCard.innerHTML = `
      <div class="story-cover-container relative">
        <img src="${story.coverImage || '/api/placeholder/200/300'}" 
             alt="${story.title}" 
             class="story-cover-image">
        <div class="rating-badge">
          ${story.ratingValue ? story.ratingValue.toFixed(1) : '0.0'}
        </div>
      </div>
      <div class="mt-2 px-1">
        <h3 class="font-semibold text-sm text-gray-800 truncate">${story.title || 'Sin título'}</h3>
        <p class="text-xs text-gray-600 truncate mt-1">
          ${story.chapters ? Object.keys(story.chapters).length : 0} capítulos
        </p>
      </div>
    `;

    storyCard.addEventListener('click', () => openStoryDetail(story));
    container.appendChild(storyCard);
  });
}

/*********************** FUNCIONES DE REPORTES ***********************/
function openReportModal() {
  console.log('Abriendo modal de reporte');
  // Lógica para abrir modal de reporte
}

function closeReportModal() {
  console.log('Cerrando modal de reporte');
  // Lógica para cerrar modal de reporte
}

/*********************** FUNCIONES DE LECTURA RECIENTE ***********************/
function openRecentlyRead() {
  console.log('Abriendo leído recientemente');
  loadRecentlyReadStories();
}

function closeRecentlyRead() {
  console.log('Cerrando leído recientemente');
}

function loadRecentlyReadStories() {
  const user = firebase.auth().currentUser;
  if (!user) return;

  firebase.database().ref('recentlyRead/' + user.uid).orderByChild('lastRead').limitToLast(20).once('value').then(snapshot => {
    const recentList = document.getElementById('recently-read-list');
    const emptyState = document.getElementById('recently-read-empty');
    
    if (!recentList) return;
    
    recentList.innerHTML = '';
    
    if (!snapshot.exists()) {
      if (recentList) recentList.classList.add('hidden');
      if (emptyState) emptyState.classList.remove('hidden');
      updateRecentCount(0);
      return;
    }

    if (recentList) recentList.classList.remove('hidden');
    if (emptyState) emptyState.classList.add('hidden');

    const recentStories = [];
    snapshot.forEach(child => {
      recentStories.unshift({
        id: child.key,
        ...child.val()
      });
    });

    updateRecentCount(recentStories.length);

    recentStories.forEach(recent => {
      firebase.database().ref('stories/' + recent.storyId).once('value').then(storySnap => {
        const story = storySnap.val();
        if (story) {
          const recentItem = document.createElement('div');
          recentItem.className = 'bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow cursor-pointer';
          recentItem.onclick = () => continueReading(recent.storyId, recent.chapterIndex);
          
          recentItem.innerHTML = `
            <div class="flex space-x-4">
              <img src="${story.coverImage || '/api/placeholder/60/80'}" alt="${story.title}" class="w-15 h-20 object-cover rounded-lg">
              <div class="flex-1">
                <h3 class="font-bold text-lg mb-1 text-gray-800">${story.title}</h3>
                <p class="text-gray-600 text-sm mb-2">Capítulo ${(recent.chapterIndex || 0) + 1}</p>
                <p class="text-gray-500 text-xs mb-3">Leído hace ${getTimeAgo(recent.lastRead)}</p>
                <div class="flex items-center justify-between">
                  <div class="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-xs font-medium">
                    ${Math.round(recent.progress || 0)}% completado
                  </div>
                  <button class="text-[#FE2C55] text-sm font-medium hover:text-red-600 transition-colors">
                    Continuar leyendo →
                  </button>
                </div>
              </div>
            </div>
          `;
          recentList.appendChild(recentItem);
        }
      });
    });
  });
}

function continueReading(storyId, chapterIndex) {
  closeRecentlyRead();
  openChapterReader(storyId, chapterIndex || 0);
}

function updateRecentCount(count) {
  const counter = document.getElementById('recent-count');
  if (counter) {
    counter.textContent = `${count} historias en progreso`;
  }
}

function getTimeAgo(timestamp) {
  const now = Date.now();
  const diff = now - timestamp;
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (days > 0) return `${days} día${days > 1 ? 's' : ''}`;
  if (hours > 0) return `${hours} hora${hours > 1 ? 's' : ''}`;
  if (minutes > 0) return `${minutes} minuto${minutes > 1 ? 's' : ''}`;
  return 'Ahora mismo';
}

function saveReadingProgress(storyId, chapterIndex, progress = 0) {
  const user = firebase.auth().currentUser;
  if (!user) return;

  const progressData = {
    storyId: storyId,
    chapterIndex: chapterIndex,
    progress: progress,
    lastRead: Date.now()
  };

  firebase.database().ref('recentlyRead/' + user.uid + '/' + storyId).set(progressData);
}

/*********************** FUNCIONES DE MEMBRESÍA ***********************/
function openMembership() {
  console.log('Abriendo membresía');
}

function closeMembership() {
  console.log('Cerrando membresía');
}

function subscribeToPlan(planType) {
  console.log('Suscribiendo a plan:', planType);
  // Lógica para procesar suscripción
}

/*********************** FUNCIONES DE LECTOR DE CAPÍTULOS ***********************/
function openChapterReader(storyId, chapterIndex) {
  console.log('Abriendo lector de capítulo:', storyId, chapterIndex);
  // Lógica para abrir lector de capítulo
}

/*********************** FUNCIONES DE INICIALIZACIÓN CON FIREBASE ***********************/
firebase.auth().onAuthStateChanged((user) => {
  if (user) {
    console.log('Usuario autenticado, cargando historias desde Firebase...');
    loadStoriesFromFirebase();
    
    setTimeout(() => {
      setupAutoDetectors();
      updateBottomNavProfilePic();
      loadUserProfile();
      loadInitialUserData(user);
    }, 1000);
  } else {
    console.log('Usuario no autenticado');
  }
});

function setupAutoDetectors() {
  const user = firebase.auth().currentUser;
  if (!user) return;

  firebase.database().ref('users/' + user.uid).on('value', snapshot => {
    const userData = snapshot.val();
    if (userData) {
      if (userData.profileImage) {
        updateAllProfileImages(userData.profileImage);
      }
      
      if (userData.username) {
        updateAllUsernames(userData.username);
      }
      
      updateProfileData(userData);
    }
  });
}

function updateBottomNavProfilePic() {
  const user = firebase.auth().currentUser;
  if (user) {
    firebase.database().ref('users/' + user.uid + '/profileImage').once('value').then(snapshot => {
      const profileImage = snapshot.val();
      updateAllProfileImages(profileImage);
    });

    firebase.database().ref('users/' + user.uid + '/profileImage').on('value', snapshot => {
      const profileImage = snapshot.val();
      updateAllProfileImages(profileImage);
    });
  }
}

function loadUserProfile() {
  const user = firebase.auth().currentUser;
  if (user) {
    firebase.database().ref('users/' + user.uid).once('value').then(snapshot => {
      const userData = snapshot.val();
      if (userData && userData.profileImage) {
        updateAllProfileImages(userData.profileImage);
      }
    });
  }
}

function loadInitialUserData(user) {
  firebase.database().ref('users/' + user.uid).once('value').then(snapshot => {
    const userData = snapshot.val();
    if (userData) {
      console.log('Datos del usuario cargados:', userData);
      
      if (userData.profileImage) {
        updateAllProfileImages(userData.profileImage);
      }
      if (userData.username) {
        updateAllUsernames(userData.username);
      }
    } else {
      console.log('Creando perfil de usuario en Firebase...');
      createUserProfile(user);
    }
  }).catch(error => {
    console.error('Error al cargar datos del usuario:', error);
  });
}

function createUserProfile(user) {
  const defaultUserData = {
    email: user.email,
    username: user.email.split('@')[0],
    profileImage: 'https://via.placeholder.com/150',
    createdAt: Date.now(),
    coins: 0,
    followers: {},
    following: {}
  };

  firebase.database().ref('users/' + user.uid).set(defaultUserData).then(() => {
    console.log('Perfil de usuario creado exitosamente');
    updateAllProfileImages(defaultUserData.profileImage);
    updateAllUsernames(defaultUserData.username);
  }).catch(error => {
    console.error('Error al crear perfil de usuario:', error);
  });
}

function updateAllUsernames(username) {
  const usernameElements = [
    'profile-username',
    'profile-username-desktop',
    'edit-username',
    'edit-username-desktop',
    'author-profile-name'
  ];
  
  usernameElements.forEach(elementId => {
    const element = document.getElementById(elementId);
    if (element) {
      if (element.tagName === 'INPUT') {
        element.value = username;
      } else {
        element.textContent = '@' + username;
      }
    }
  });
}

function updateProfileData(userData) {
  if (userData.followers) {
    updateFollowersCount(Object.keys(userData.followers).length);
  }
  if (userData.following) {
    updateFollowingCount(Object.keys(userData.following).length);
  }
  if (userData.coins) {
    updateCoinsDisplay(userData.coins);
  }
}

function updateFollowersCount(count) {
  const followersElements = [
    'profile-followers',
    'profile-followers-desktop',
    'edit-followers',
    'edit-followers-desktop'
  ];
  
  followersElements.forEach(elementId => {
    const element = document.getElementById(elementId);
    if (element) {
      element.textContent = count;
    }
  });
}

function updateFollowingCount(count) {
  const followingElements = [
    'profile-following',
    'profile-following-desktop',
    'edit-following',
    'edit-following-desktop'
  ];
  
  followingElements.forEach(elementId => {
    const element = document.getElementById(elementId);
    if (element) {
      element.textContent = count;
    }
  });
}

function updateCoinsDisplay(coins) {
  const coinsElements = [
    'edit-coins',
    'edit-coins-desktop',
    'store-balance'
  ];
  
  coinsElements.forEach(elementId => {
    const element = document.getElementById(elementId);
    if (element) {
      if (elementId === 'store-balance') {
        element.textContent = '$' + coins.toFixed(2);
      } else {
        element.textContent = coins;
      }
    }
  });
}

function forceProfileUpdate() {
  const user = firebase.auth().currentUser;
  if (user) {
    firebase.database().ref('users/' + user.uid).once('value').then(snapshot => {
      const userData = snapshot.val();
      if (userData) {
        updateAllProfileImages(userData.profileImage);
        updateAllUsernames(userData.username);
        updateProfileData(userData);
        showImageUploadSuccess();
      }
    });
  }
}

function showImageUploadSuccess() {
  const notification = document.createElement('div');
  notification.className = 'fixed top-4 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg z-50 flex items-center';
  notification.innerHTML = `
    <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
    </svg>
    Foto de perfil actualizada
  `;
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.opacity = '0';
    notification.style.transform = 'translate(-50%, -20px)';
    notification.style.transition = 'all 0.3s ease-out';
    setTimeout(() => notification.remove(), 300);
  }, 2000);
}

/*********************** NAVEGACIÓN DE BARRA INFERIOR ***********************/
let lastScrollTop = 0;
const bottomNav = document.getElementById("bottom-nav");
const scrollArea = document.getElementById("scrollable-content");

if (scrollArea && bottomNav) {
  scrollArea.addEventListener("scroll", () => {
    const scrollTop = scrollArea.scrollTop;
    if (scrollTop > lastScrollTop) {
      bottomNav.classList.add("hide");
    } else {
      bottomNav.classList.remove("hide");
    }
    lastScrollTop = scrollTop;
  });
}

/*********************** FUNCIONES DE UTILIDAD ***********************/
function organizeCarousels() {
  const carouselIds = ['new-releases', 'top10', 'popular', 'terror-stories'];
  carouselIds.forEach(id => {
    const carousel = document.getElementById(id);
    if (carousel) {
      carousel.classList.remove('grid', 'grid-cols-2', 'md:grid-cols-4');
      carousel.classList.add('flex', 'space-x-4', 'overflow-x-auto');
    }
  });
}

window.addEventListener('load', organizeCarousels);

// Configuración de idioma
document.addEventListener("DOMContentLoaded", function() {
  const savedLang = localStorage.getItem("selectedLanguage");
  if (savedLang) {
    currentLanguage = savedLang;
    updateTranslations();
  } else {
    const languageModal = document.getElementById("language-modal");
    if (languageModal) {
      languageModal.style.display = "flex";
    }
  }
});

function updateTranslations() {
  // Función para actualizar traducciones basada en currentLanguage
  console.log('Actualizando traducciones a:', currentLanguage);
}

// Inicialización cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
  console.log('Aplicación BeaBoo cargada');
  
  // Configurar detectores automáticos después de autenticación
  firebase.auth().onAuthStateChanged(user => {
    if (user) {
      setTimeout(() => {
        console.log('Iniciando sistema de PINs automático...');
        // startAutomaticPinSending(); // Comentado para evitar errores
      }, 3000);
    }
  });
});

console.log('Script BeaBoo cargado correctamente');
