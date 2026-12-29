// Stowe Plaza Dental — Interactive Features

document.addEventListener('DOMContentLoaded', () => {
  /* ------------------------------------------------------------------
     1. Sticky Header Shadow
     ------------------------------------------------------------------ */
  const header = document.getElementById('site-header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 12);
  });

  /* ------------------------------------------------------------------
     2. Mobile Navigation Drawer
     ------------------------------------------------------------------ */
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');

  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', () => {
      const isHidden = mobileNav.hidden;
      mobileNav.hidden = !isHidden;
      mobileMenuBtn.setAttribute('aria-expanded', String(isHidden));
    });

    mobileNav.querySelectorAll('a, button').forEach((el) => {
      el.addEventListener('click', () => {
        mobileNav.hidden = true;
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ------------------------------------------------------------------
     3. Year-End Benefits Live Countdown (Counts down to Jan 1)
     ------------------------------------------------------------------ */
  const elDays = document.getElementById('cd-days');
  const elHours = document.getElementById('cd-hours');
  const elMinutes = document.getElementById('cd-minutes');
  const elSeconds = document.getElementById('cd-seconds');

  function updateCountdown() {
    const now = new Date();
    const nextYear = now.getFullYear() + 1;
    const target = new Date(nextYear, 0, 1, 0, 0, 0);
    const diff = Math.max(0, target - now);

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    if (elDays) elDays.textContent = String(days).padStart(2, '0');
    if (elHours) elHours.textContent = String(hours).padStart(2, '0');
    if (elMinutes) elMinutes.textContent = String(minutes).padStart(2, '0');
    if (elSeconds) elSeconds.textContent = String(seconds).padStart(2, '0');
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* ------------------------------------------------------------------
     4. Interactive Office Tour Carousel
     ------------------------------------------------------------------ */
  const track = document.getElementById('carouselTrack');
  const dotsContainer = document.getElementById('carouselDots');
  const prevBtn = document.getElementById('prevSlide');
  const nextBtn = document.getElementById('nextSlide');
  const toggleBtn = document.getElementById('toggleAutoplay');

  if (track && dotsContainer) {
    const slides = Array.from(track.children);
    let currentIndex = 0;
    let isPlaying = true;
    let timer = null;

    slides.forEach((_, idx) => {
      const dot = document.createElement('button');
      dot.className = 'carousel-dot' + (idx === 0 ? ' active' : '');
      dot.setAttribute('aria-label', `Go to slide ${idx + 1}`);
      dot.addEventListener('click', () => goToSlide(idx));
      dotsContainer.appendChild(dot);
    });

    const dots = Array.from(dotsContainer.children);

    function goToSlide(index) {
      currentIndex = (index + slides.length) % slides.length;
      track.style.transform = `translateX(-${currentIndex * 100}%)`;
      dots.forEach((d, i) => d.classList.toggle('active', i === currentIndex));
    }

    function startAutoplay() {
      clearInterval(timer);
      timer = setInterval(() => goToSlide(currentIndex + 1), 5000);
    }

    prevBtn?.addEventListener('click', () => {
      goToSlide(currentIndex - 1);
      if (isPlaying) startAutoplay();
    });

    nextBtn?.addEventListener('click', () => {
      goToSlide(currentIndex + 1);
      if (isPlaying) startAutoplay();
    });

    toggleBtn?.addEventListener('click', () => {
      isPlaying = !isPlaying;
      if (isPlaying) {
        startAutoplay();
        toggleBtn.textContent = '❚❚ Pause';
        toggleBtn.setAttribute('aria-pressed', 'false');
      } else {
        clearInterval(timer);
        toggleBtn.textContent = '▶ Play';
        toggleBtn.setAttribute('aria-pressed', 'true');
      }
    });

    startAutoplay();
  }

  /* ------------------------------------------------------------------
     5. Appointment Request Modal & Service Detail Modal
     ------------------------------------------------------------------ */
  const bookingModal = document.getElementById('bookingModal');
  const bookingForm = document.getElementById('bookingForm');
  const bookingFormView = document.getElementById('bookingFormView');
  const bookingSuccessView = document.getElementById('bookingSuccessView');
  const confirmName = document.getElementById('confirmName');
  const serviceSelect = document.getElementById('serviceSelect');

  const serviceModal = document.getElementById('serviceModal');
  const serviceModalTitle = document.getElementById('serviceModalTitle');
  const serviceModalDesc = document.getElementById('serviceModalDesc');
  const bookFromServiceBtn = document.getElementById('bookFromServiceBtn');

  let activeServiceName = '';

  function openBookingModal(preselectService) {
    if (!bookingModal) return;
    bookingFormView.hidden = false;
    bookingSuccessView.hidden = true;
    bookingForm.reset();

    if (preselectService && serviceSelect) {
      const match = Array.from(serviceSelect.options).find((opt) =>
        opt.value.toLowerCase().includes(preselectService.toLowerCase().split(' ')[0])
      );
      if (match) serviceSelect.value = match.value;
    }

    bookingModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeAllModals() {
    if (bookingModal) bookingModal.hidden = true;
    if (serviceModal) serviceModal.hidden = true;
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-booking]').forEach((btn) => {
    btn.addEventListener('click', () => openBookingModal());
  });

  document.querySelectorAll('.service-card').forEach((card) => {
    card.addEventListener('click', () => {
      activeServiceName = card.dataset.service || 'Dental Service';
      serviceModalTitle.textContent = activeServiceName;
      serviceModalDesc.textContent = card.dataset.desc || '';
      serviceModal.hidden = false;
      document.body.style.overflow = 'hidden';
    });
  });

  bookFromServiceBtn?.addEventListener('click', () => {
    serviceModal.hidden = true;
    openBookingModal(activeServiceName);
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', closeAllModals);
  });

  [bookingModal, serviceModal].forEach((modal) => {
    modal?.addEventListener('click', (e) => {
      if (e.target === modal) closeAllModals();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllModals();
  });

  bookingForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInput = document.getElementById('patientName');
    confirmName.textContent = nameInput.value.trim() || 'there';
    bookingFormView.hidden = true;
    bookingSuccessView.hidden = false;
  });
});
