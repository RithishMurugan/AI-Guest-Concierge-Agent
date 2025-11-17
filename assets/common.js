// Wedding Site - Common JavaScript Functions

// (Chat functionality was removed in favor of n8n embedded widget)

// Initialize reveal animations
function initRevealAnimations() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: .12 });
  
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}

// (initChat removed)

// Initialize RSVP functionality
function initRSVP() {
  const rsvpBtn = document.getElementById('rsvpBtn');
  const modal = document.getElementById('rsvpModal');
  const closeModal = document.getElementById('closeModal');
  const findInvite = document.getElementById('findInvite');
  const lookup = document.getElementById('lookup');
  const msg = document.getElementById('lookupMsg');
  
  function showModal() {
    if (modal) {
      modal.style.display = 'flex';
      if (lookup) lookup.focus();
    }
  }
  
  function hideModal() {
    if (modal) {
      modal.style.display = 'none';
      if (msg) msg.textContent = '';
      if (lookup) lookup.value = '';
    }
  }
  
  if (rsvpBtn) rsvpBtn.addEventListener('click', showModal);
  if (closeModal) closeModal.addEventListener('click', hideModal);
  if (modal) modal.addEventListener('click', (e) => {
    if (e.target === modal) hideModal();
  });
  
  if (findInvite && lookup && msg) {
    findInvite.addEventListener('click', () => {
      const value = (lookup && lookup.value || '').trim();
      if (!value) {
        msg.textContent = 'Please enter your full name to search.';
        return;
      }
      msg.textContent = 'Searching... (demo)';
      setTimeout(() => {
        msg.textContent = 'If connected, results for ' + value + ' would appear here.';
      }, 700);
    });
  }
}

// Set current year
function setCurrentYear() {
  const yearEl = document.getElementById('y');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  try {
    setCurrentYear();
    initRevealAnimations();
    initRSVP();
  } catch (error) {
    console.error('Initialization error:', error);
  }
});

