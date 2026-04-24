// =============================================
// LMS - THE ALVORIA | Shared JavaScript
// =============================================

// Hamburger Menu (Public Pages)
function initNavbar() {
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  if (!hamburger || !mobileNav) return;

  hamburger.addEventListener('click', () => {
    mobileNav.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    const isOpen = mobileNav.classList.contains('open');
    spans[0].style.transform = isOpen ? 'rotate(45deg) translate(5px, 5px)' : '';
    spans[1].style.opacity = isOpen ? '0' : '1';
    spans[2].style.transform = isOpen ? 'rotate(-45deg) translate(5px, -5px)' : '';
  });

  // Navbar scroll effect
  window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
      navbar.style.background = window.scrollY > 20
        ? 'rgba(15,37,64,0.99)'
        : 'rgba(15,37,64,0.97)';
    }
  });
}

// Sidebar Toggle (Dashboard Pages)
function initSidebar() {
  const menuToggle = document.querySelector('.menu-toggle');
  const sidebar = document.querySelector('.sidebar');
  const overlay = document.querySelector('.sidebar-overlay');
  if (!menuToggle || !sidebar) return;

  menuToggle.addEventListener('click', () => {
    sidebar.classList.toggle('open');
    if (overlay) overlay.classList.toggle('active');
  });
  if (overlay) {
    overlay.addEventListener('click', () => {
      sidebar.classList.remove('open');
      overlay.classList.remove('active');
    });
  }
}

// Animate stats counter
function animateCounters() {
  const counters = document.querySelectorAll('[data-count]');
  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-count'));
    const duration = 1200;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      counter.textContent = Math.floor(current).toLocaleString();
    }, 16);
  });
}

// Animate progress bars
function animateProgressBars() {
  const bars = document.querySelectorAll('.progress-bar[data-width]');
  setTimeout(() => {
    bars.forEach(bar => {
      bar.style.width = bar.getAttribute('data-width') + '%';
    });
  }, 300);
}

// Toast notification
function showToast(message, type = 'success') {
  let toast = document.getElementById('toast-container');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast-container';
    toast.style.cssText = `
      position:fixed; bottom:24px; right:24px; z-index:9999;
      display:flex; flex-direction:column; gap:10px;
    `;
    document.body.appendChild(toast);
  }
  const item = document.createElement('div');
  const colors = {
    success: '#2ecc71',
    danger: '#e74c3c',
    info: '#3498db',
    warning: '#f39c12'
  };
  item.style.cssText = `
    background:white; padding:14px 20px; border-radius:10px;
    box-shadow:0 8px 32px rgba(0,0,0,0.15); display:flex; align-items:center;
    gap:12px; font-family:'DM Sans',sans-serif; font-size:0.88rem;
    border-left:4px solid ${colors[type] || colors.success};
    animation: slideIn 0.3s ease; min-width:280px; max-width:360px;
  `;
  const icons = { success: '✓', danger: '✕', info: 'ℹ', warning: '⚠' };
  item.innerHTML = `
    <span style="font-size:1rem;color:${colors[type]}">${icons[type] || '✓'}</span>
    <span style="color:#1a2535">${message}</span>
  `;
  if (!document.getElementById('toast-style')) {
    const style = document.createElement('style');
    style.id = 'toast-style';
    style.textContent = `@keyframes slideIn{from{opacity:0;transform:translateX(20px)}to{opacity:1;transform:translateX(0)}}`;
    document.head.appendChild(style);
  }
  toast.appendChild(item);
  setTimeout(() => {
    item.style.opacity = '0';
    item.style.transform = 'translateX(20px)';
    item.style.transition = 'all 0.3s';
    setTimeout(() => item.remove(), 300);
  }, 3000);
}

// Modal helper
function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) { modal.style.display = 'flex'; document.body.style.overflow = 'hidden'; }
}
function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) { modal.style.display = 'none'; document.body.style.overflow = ''; }
}

// Scroll reveal
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  elements.forEach(el => observer.observe(el));

  // Add CSS for reveal
  if (!document.getElementById('reveal-style')) {
    const style = document.createElement('style');
    style.id = 'reveal-style';
    style.textContent = `
      .reveal { opacity:0; transform:translateY(24px); transition: opacity 0.6s ease, transform 0.6s ease; }
      .reveal.revealed { opacity:1; transform:translateY(0); }
    `;
    document.head.appendChild(style);
  }
}

// Active nav link
function setActiveNav() {
  const current = window.location.pathname.split('/').pop();
  document.querySelectorAll('.sidebar-nav a, .navbar-nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href && href === current) link.classList.add('active');
  });
}

// Confirm dialog
function confirmAction(message, callback) {
  if (confirm(message)) callback();
}

// Init all
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initSidebar();
  animateCounters();
  animateProgressBars();
  initScrollReveal();
  setActiveNav();
});