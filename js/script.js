document.addEventListener('contextmenu', function (e) {
  e.preventDefault();
  return false;
});

document.addEventListener('mousedown', function (e) {
  if (e.button === 2) {
    e.preventDefault();
    return false;
  }
});

document.addEventListener('mouseup', function (e) {
  if (e.button === 2) {
    e.preventDefault();
    return false;
  }
});

document.addEventListener('keydown', function (e) {
  if (e.key === 'F12' || (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'i') || (e.ctrlKey && e.key.toLowerCase() === 'u')) {
    e.preventDefault();
  }
});

const loadingScreen = document.getElementById('loading-screen');
const themeToggle = document.getElementById('theme-toggle');
const audioToggle = document.getElementById('audio-toggle');
const backgroundToggle = document.getElementById('background-toggle');
const ownerAccessBtn = document.getElementById('owner-access-btn');
const ownerModal = document.getElementById('owner-modal');
const ownerSubmit = document.getElementById('owner-submit');
const ownerCancel = document.getElementById('owner-cancel');
const ownerPasswordInput = document.getElementById('owner-password');
const ownerMessage = document.getElementById('owner-message');
const ownerSave = document.getElementById('owner-save');
const ownerNameInput = document.getElementById('owner-name-input');
const ownerBioInput = document.getElementById('owner-bio-input');
const ownerLogoInput = document.getElementById('owner-logo-input');
const profileLogo = document.getElementById('profile-logo');
const siteOwnerName = document.getElementById('site-owner-name');
const ownerBio = document.getElementById('owner-bio');
const siteTitle = document.getElementById('site-title');
const form = document.querySelector('.register-form');
const formMessage = document.getElementById('form-message');
const visitorCount = document.getElementById('visitor-count');
const cursor = document.querySelector('.custom-cursor');
const particles = document.getElementById('particles');
const downloadBtn = document.getElementById('download-btn');
const sidebar = document.querySelector('.left-sidebar');
const sidebarToggle = document.getElementById('sidebar-toggle');
let cursorRaf = null;
let cursorX = window.innerWidth / 2;
let cursorY = window.innerHeight / 2;
const aiInputMain = document.getElementById('ai-input-main');
const aiSendMain = document.getElementById('ai-send-main');
const aiChatMain = document.getElementById('ai-chat-main');
const aiInputSidebar = document.getElementById('ai-input-sidebar');
const aiSendSidebar = document.getElementById('ai-send-sidebar');
const aiChatSidebar = document.getElementById('ai-chat-sidebar');
const chatGptApiKeyInput = document.getElementById('chatgpt-api-key');

let chatGptApiKey = localStorage.getItem('chatgpt-api-key') || '';

window.addEventListener('load', function () {
  document.body.classList.add('site-loaded');
  setTimeout(function () {
    loadingScreen.classList.add('hidden');
  }, 1200);
});

if (visitorCount) {
  const count = Number(localStorage.getItem('visitor-count') || 0) + 1;
  localStorage.setItem('visitor-count', count);
  visitorCount.textContent = count;
}

if (themeToggle) {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'light') {
    document.body.classList.add('light-theme');
  }
  themeToggle.addEventListener('click', function () {
    document.body.classList.toggle('light-theme');
    const isLight = document.body.classList.contains('light-theme');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
    themeToggle.textContent = isLight ? '☀️' : '🌙';
  });
  themeToggle.textContent = document.body.classList.contains('light-theme') ? '☀️' : '🌙';
}

let audioElement = null;
let musicPlaying = false;

function stopMusic() {
  if (audioElement) {
    audioElement.pause();
    audioElement.currentTime = 0;
  }
  musicPlaying = false;
  if (audioToggle) {
    audioToggle.textContent = '🎵';
  }
}

function startMusic() {
  if (!audioElement) {
    audioElement = new Audio('audio/odio.pgf.mp3');
    audioElement.loop = true;
    audioElement.volume = 0.35;
  }

  audioElement.play().catch(function () {});
  musicPlaying = true;
  if (audioToggle) {
    audioToggle.textContent = '🔊';
  }
}

if (audioToggle) {
  audioToggle.style.display = 'inline-flex';
  audioToggle.addEventListener('click', function () {
    if (musicPlaying) {
      stopMusic();
    } else {
      startMusic();
    }
  });
}

if (downloadBtn) {
  downloadBtn.addEventListener('click', function () {
    const link = document.createElement('a');
    link.href = window.location.href;
    link.download = 'mr-uzumaki-abdullah-site.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });
}

function toggleBackgroundEffects() {
  document.body.classList.toggle('background-effects-off');
  const isOff = document.body.classList.contains('background-effects-off');
  localStorage.setItem('background-effects', isOff ? 'off' : 'on');
  if (backgroundToggle) {
    backgroundToggle.textContent = isOff ? '✨' : '💫';
  }
}

if (backgroundToggle) {
  const savedBg = localStorage.getItem('background-effects');
  if (savedBg === 'off') {
    document.body.classList.add('background-effects-off');
  }
  backgroundToggle.addEventListener('click', toggleBackgroundEffects);
  backgroundToggle.textContent = document.body.classList.contains('background-effects-off') ? '✨' : '💫';
}

function openOwnerModal() {
  if (ownerModal) {
    ownerModal.classList.add('active');
    ownerModal.setAttribute('aria-hidden', 'false');
    ownerPasswordInput.value = '';
    ownerMessage.textContent = '';
  }
}

function closeOwnerModal() {
  if (ownerModal) {
    ownerModal.classList.remove('active');
    ownerModal.setAttribute('aria-hidden', 'true');
  }
}

if (ownerAccessBtn) {
  ownerAccessBtn.addEventListener('click', openOwnerModal);
}

if (ownerCancel) {
  ownerCancel.addEventListener('click', closeOwnerModal);
}

if (ownerSubmit) {
  ownerSubmit.addEventListener('click', function () {
    if (ownerPasswordInput.value === 'abdullah2026') {
      document.body.classList.add('owner-unlocked');
      ownerMessage.textContent = 'Access granted';
      if (sidebarToggle) {
        sidebarToggle.classList.add('visible');
      }
      setTimeout(closeOwnerModal, 600);
    } else {
      ownerMessage.textContent = 'Wrong password';
    }
  });
}

if (ownerSave) {
  ownerSave.addEventListener('click', function () {
    if (!document.body.classList.contains('owner-unlocked')) {
      ownerMessage.textContent = 'Unlock first';
      return;
    }
    if (ownerNameInput.value.trim()) {
      siteOwnerName.textContent = ownerNameInput.value.trim();
      siteTitle.textContent = ownerNameInput.value.trim();
      localStorage.setItem('owner-name', ownerNameInput.value.trim());
    }
    if (ownerBioInput.value.trim()) {
      ownerBio.textContent = ownerBioInput.value.trim();
      localStorage.setItem('owner-bio', ownerBioInput.value.trim());
    }
    if (chatGptApiKeyInput.value.trim()) {
      chatGptApiKey = chatGptApiKeyInput.value.trim();
      localStorage.setItem('chatgpt-api-key', chatGptApiKey);
      ownerMessage.textContent = 'ChatGPT API key saved!';
    }
    if (ownerLogoInput.files && ownerLogoInput.files[0]) {
      const reader = new FileReader();
      reader.onload = function (e) {
        profileLogo.src = e.target.result;
        localStorage.setItem('owner-logo', e.target.result);
      };
      reader.readAsDataURL(ownerLogoInput.files[0]);
    }
    ownerNameInput.value = '';
    ownerBioInput.value = '';
    ownerLogoInput.value = '';
  });
}

const savedOwnerName = localStorage.getItem('owner-name');
const savedOwnerBio = localStorage.getItem('owner-bio');
const savedOwnerLogo = localStorage.getItem('owner-logo');
if (savedOwnerName) {
  siteOwnerName.textContent = savedOwnerName;
  siteTitle.textContent = savedOwnerName;
}
if (savedOwnerBio) {
  ownerBio.textContent = savedOwnerBio;
}
if (savedOwnerLogo) {
  profileLogo.src = savedOwnerLogo;
}

// Sidebar toggle functionality
if (sidebarToggle) {
  sidebarToggle.addEventListener('click', function () {
    if (sidebar) {
      sidebar.classList.toggle('hidden');
      document.body.classList.toggle('sidebar-hidden');
      sidebarToggle.textContent = sidebar.classList.contains('hidden') ? '◀' : '▶';
    }
  });
}

// Game Installation Handler
const gameCards = document.querySelectorAll('.game-card');
gameCards.forEach(card => {
  card.addEventListener('click', function () {
    const packageName = this.getAttribute('data-game');
    const playStoreUrl = 'https://play.google.com/store/apps/details?id=' + packageName;
    const intentUrl = 'intent://details?id=' + packageName + '#Intent;scheme=market;end';
    
    // Try to open with Play Store app first (Android)
    if (/android/i.test(navigator.userAgent)) {
      window.location.href = intentUrl;
      // Fallback to web store after 500ms if app isn't installed
      setTimeout(function() {
        window.location.href = playStoreUrl;
      }, 500);
    } else {
      // For non-Android devices, open Play Store web
      window.open(playStoreUrl, '_blank');
    }
  });
});

function addChatMessage(chatBox, text, type) {
  const msg = document.createElement('div');
  msg.className = 'message ' + type;
  msg.textContent = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function askAi(question, chatBox) {
  if (!chatGptApiKey) {
    // Fallback to template responses if no API key
    askAiTemplate(question, chatBox);
    return;
  }
  
  // Show loading state
  const loadingMsg = document.createElement('div');
  loadingMsg.className = 'message ai';
  loadingMsg.textContent = '⏳ Thinking...';
  chatBox.appendChild(loadingMsg);
  chatBox.scrollTop = chatBox.scrollHeight;
  
  // Call ChatGPT API
  fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + chatGptApiKey
    },
    body: JSON.stringify({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are a helpful gaming assistant for MR.UZUMAKI ABDULLAH\'s gaming website. Help users with information about games (Free Fire Max, Blood Strike, Knives Out), tournaments, registration, gallery, and contact information. Keep responses short and friendly.'
        },
        {
          role: 'user',
          content: question
        }
      ],
      max_tokens: 150,
      temperature: 0.7
    })
  })
  .then(response => response.json())
  .then(data => {
    chatBox.removeChild(loadingMsg);
    if (data.choices && data.choices[0] && data.choices[0].message) {
      const answer = data.choices[0].message.content;
      addChatMessage(chatBox, answer, 'ai');
    } else if (data.error) {
      addChatMessage(chatBox, '❌ API Error: ' + (data.error.message || 'Unknown error'), 'ai');
    } else {
      addChatMessage(chatBox, '❌ No response received', 'ai');
    }
  })
  .catch(error => {
    chatBox.removeChild(loadingMsg);
    addChatMessage(chatBox, '❌ Connection error: ' + error.message, 'ai');
  });
}

function askAiTemplate(question, chatBox) {
  const lower = question.toLowerCase();
  let answer = 'I can help with gaming, tournaments, registrations, gallery, contact info, and site features. What would you like to know?';
  
  if (lower.includes('free fire') || lower.includes('ff') || lower.includes('ffm')) {
    answer = '🔥 Free Fire Max - Ultimate Battle Royale! Fast squad matches, tournaments with prize pools, and community events. Download and join us now!';
  } else if (lower.includes('blood strike') || lower.includes('bloodstrike')) {
    answer = '💥 Blood Strike - Intense FPS Action! Competitive gameplay, skill-based matches, and tactical team battles. Ready to compete?';
  } else if (lower.includes('knives out')) {
    answer = '🔪 Knives Out - Strategic Battle Arena! Squad-based gameplay with unique mechanics and exciting tournaments.';
  } else if (lower.includes('game') || lower.includes('install') || lower.includes('play') || lower.includes('download')) {
    answer = '🎮 Available Games: Free Fire Max (Battle Royale), Blood Strike (FPS), Knives Out (Squad). Tap any game card to install automatically!';
  } else if (lower.includes('tournament') || lower.includes('register') || lower.includes('compete')) {
    answer = '🏆 Tournament Registration Open! We have Free Fire Max (500৳), Blood Strike (1000৳), and Knives Out (700৳) tournaments. Register in the Tournament section!';
  } else if (lower.includes('gallery') || lower.includes('photo') || lower.includes('screenshot')) {
    answer = '📷 Game Gallery - Check out amazing gameplay screenshots and highlights from our community events and tournaments!';
  } else if (lower.includes('contact') || lower.includes('email') || lower.includes('phone') || lower.includes('whatsapp')) {
    answer = '📞 Contact: Email - abdullah3443433@gmail.com | Phone - +880 01789229712 | WhatsApp - Available in Contact section!';
  } else if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey')) {
    answer = '👋 Welcome! I\'m the AI Assistant for MR.UZUMAKI ABDULLAH\'s Gaming Site. How can I help you today?';
  } else if (lower.includes('thanks') || lower.includes('thank you')) {
    answer = '😊 You\'re welcome! Feel free to ask anything else!';
  }
  
  addChatMessage(chatBox, answer, 'ai');
}

function handleAiSend(input, button, chatBox) {
  if (!input || !chatBox) return;
  const value = input.value.trim();
  if (!value) return;
  addChatMessage(chatBox, value, 'user');
  input.value = '';
  askAi(value, chatBox);
}

if (aiSendMain && aiInputMain && aiChatMain) {
  aiSendMain.addEventListener('click', function () {
    handleAiSend(aiInputMain, aiSendMain, aiChatMain);
  });
  aiInputMain.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAiSend(aiInputMain, aiSendMain, aiChatMain);
    }
  });
}

if (aiSendSidebar && aiInputSidebar && aiChatSidebar) {
  aiSendSidebar.addEventListener('click', function () {
    handleAiSend(aiInputSidebar, aiSendSidebar, aiChatSidebar);
  });
  aiInputSidebar.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAiSend(aiInputSidebar, aiSendSidebar, aiChatSidebar);
    }
  });
}

if (form && formMessage) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    formMessage.textContent = 'Registration received! We will contact you soon.';
    form.reset();
  });
}

if (cursor && !window.matchMedia('(pointer: coarse)').matches) {
  document.body.classList.add('cursor-hidden');
  function moveCursor(e) {
    cursorX = e.clientX;
    cursorY = e.clientY;
    if (!cursorRaf) {
      cursorRaf = requestAnimationFrame(function () {
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        cursorRaf = null;
      });
    }
  }
  document.addEventListener('mousemove', moveCursor);
  document.querySelectorAll('a, button, input, textarea, select, .card, .tour-card, .gallery-item').forEach(function (el) {
    el.addEventListener('mouseenter', function () {
      cursor.classList.add('active');
    });
    el.addEventListener('mouseleave', function () {
      cursor.classList.remove('active');
    });
  });
}

if (particles) {
  for (let i = 0; i < 18; i++) {
    const dot = document.createElement('span');
    dot.className = 'particle';
    dot.style.left = Math.random() * 100 + '%';
    dot.style.top = Math.random() * 100 + '%';
    dot.style.animationDelay = Math.random() * 5 + 's';
    dot.style.opacity = String(0.3 + Math.random() * 0.7);
    particles.appendChild(dot);
  }
}

const revealItems = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealItems.forEach(function (item) {
  revealObserver.observe(item);
});
