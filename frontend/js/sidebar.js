// Sidebar functionality
document.addEventListener('DOMContentLoaded', function () {
  initializeSidebar();
  initializeHeader();
  setActiveNavItem();
  setupThemeToggle();
});

function initializeSidebar() {
  const hamburger = document.querySelector('.hamburger');
  const sidebar = document.querySelector('.sidebar');

  if (hamburger) {
    hamburger.addEventListener('click', () => {
      sidebar.classList.toggle('open');
    });

    // Close sidebar when a nav item is clicked on mobile
    if (window.innerWidth <= 768) {
      document.querySelectorAll('.nav-item').forEach((item) => {
        item.addEventListener('click', () => {
          sidebar.classList.remove('open');
        });
      });
    }
  }

  // Close sidebar when clicking outside on mobile
  document.addEventListener('click', (e) => {
    if (window.innerWidth <= 768 && sidebar && hamburger) {
      if (!sidebar.contains(e.target) && !hamburger.contains(e.target)) {
        sidebar.classList.remove('open');
      }
    }
  });
}

function setActiveNavItem() {
  const currentPage = window.location.pathname.split('/').pop() || 'dashboard.html';
  document.querySelectorAll('.nav-item').forEach((item) => {
    const href = item.getAttribute('href');
    if (href && href.includes(currentPage)) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });
}

function initializeHeader() {
  updateGreeting();
  updateDateTime();
  setInterval(updateDateTime, 1000);
}

function updateGreeting() {
  const hour = new Date().getHours();
  let greeting = 'Good evening';
  let emoji = '🌙';

  if (hour >= 5 && hour < 12) {
    greeting = 'Good morning';
    emoji = '☀️';
  } else if (hour >= 12 && hour < 17) {
    greeting = 'Good afternoon';
    emoji = '🌤️';
  } else if (hour >= 17 && hour < 21) {
    greeting = 'Good evening';
    emoji = '🌙';
  } else {
    greeting = 'Good night';
    emoji = '💤';
  }

  const greetingElement = document.querySelector('.greeting');
  if (greetingElement) {
    const userName = localStorage.getItem('userName') || 'User';
    greetingElement.textContent = `${greeting}, ${userName}! ${emoji}`;
  }
}

function updateDateTime() {
  const dateTimeElement = document.querySelector('.date-time');
  if (dateTimeElement) {
    const now = new Date();
    const dateString = now.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
    const timeString = now.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
    dateTimeElement.textContent = `${dateString} • ${timeString}`;
  }
}

function setupThemeToggle() {
  const themeToggle = document.querySelector('.theme-toggle');
  if (themeToggle) {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    applyTheme(savedTheme);

    themeToggle.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      applyTheme(newTheme);
      localStorage.setItem('theme', newTheme);
    });
  }
}

function applyTheme(theme) {
  if (theme === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
    document.documentElement.style.setProperty('--primary-bg', '#ffffff');
    document.documentElement.style.setProperty('--secondary-bg', '#f5f5f5');
    document.documentElement.style.setProperty('--sidebar-bg', '#eeeeee');
    document.documentElement.style.setProperty('--card-bg', '#f9f9f9');
    document.documentElement.style.setProperty('--text-primary', '#000000');
    document.documentElement.style.setProperty('--text-secondary', '#666666');
  } else {
    document.documentElement.setAttribute('data-theme', 'dark');
    document.documentElement.style.setProperty('--primary-bg', '#0a0a0a');
    document.documentElement.style.setProperty('--secondary-bg', '#1a1a2e');
    document.documentElement.style.setProperty('--sidebar-bg', '#111122');
    document.documentElement.style.setProperty('--card-bg', '#1e1e2e');
    document.documentElement.style.setProperty('--text-primary', '#ffffff');
    document.documentElement.style.setProperty('--text-secondary', '#b0b0b0');
  }
}
