/**
 * MØCHA — Brand Identity & Interaction Engine
 * "Good Coffee. Better Vibes."
 */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initNavbar();
  initScrollReveal();
  initBackToTop();
  initMusicPlayer();
  initMenuFilters();
  initGalleryLightbox();
  initEventsBooking();
  initLocationsSwitcher();
  initContactForm();
  initFaqAccordion();
  initNewsletter();
});

/* ==========================================================================
   1. Theme Switcher (Dark / Light Mode)
   ========================================================================== */
function initThemeToggle() {
  const toggleBtns = document.querySelectorAll('.theme-toggle-btn');
  const savedTheme = localStorage.getItem('mocha_theme') || 'light';
  
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcons(savedTheme);

  toggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('mocha_theme', newTheme);
      updateThemeIcons(newTheme);
      showToast(`${newTheme.charAt(0).toUpperCase() + newTheme.slice(1)} mode enabled`, 'fa-moon');
    });
  });
}

function updateThemeIcons(theme) {
  const toggleBtns = document.querySelectorAll('.theme-toggle-btn');
  toggleBtns.forEach(btn => {
    const icon = btn.querySelector('i');
    if (icon) {
      if (theme === 'dark') {
        icon.className = 'fa-solid fa-sun';
      } else {
        icon.className = 'fa-solid fa-moon';
      }
    }
  });
}

/* ==========================================================================
   2. Sticky Navbar & Mobile Drawer
   ========================================================================== */
function initNavbar() {
  const navbar = document.querySelector('.header-navbar');
  const hamburgerBtn = document.querySelector('.hamburger-btn');
  const drawer = document.querySelector('.mobile-nav-drawer');
  const backdrop = document.querySelector('.mobile-nav-backdrop');
  const drawerClose = document.querySelector('.drawer-close-btn');

  // Sticky Navbar Scroll effect
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 30) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }

  // Hamburger & Mobile Drawer Toggle
  if (hamburgerBtn && drawer && backdrop) {
    const toggleDrawer = (open) => {
      if (open) {
        drawer.classList.add('open');
        backdrop.classList.add('open');
        hamburgerBtn.classList.add('active');
        document.body.style.overflow = 'hidden';
      } else {
        drawer.classList.remove('open');
        backdrop.classList.remove('open');
        hamburgerBtn.classList.remove('active');
        document.body.style.overflow = '';
      }
    };

    hamburgerBtn.addEventListener('click', () => {
      const isOpen = drawer.classList.contains('open');
      toggleDrawer(!isOpen);
    });

    backdrop.addEventListener('click', () => toggleDrawer(false));
    if (drawerClose) {
      drawerClose.addEventListener('click', () => toggleDrawer(false));
    }

    // Close drawer when clicking any link inside
    const drawerLinks = drawer.querySelectorAll('a');
    drawerLinks.forEach(link => {
      link.addEventListener('click', () => toggleDrawer(false));
    });
  }
}

/* ==========================================================================
   3. Scroll Reveal Engine
   ========================================================================== */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) return;

  const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  };

  const revealObserver = new IntersectionObserver(revealCallback, {
    root: null,
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  reveals.forEach(el => revealObserver.observe(el));
}

/* ==========================================================================
   4. Back to Top Button
   ========================================================================== */
function initBackToTop() {
  const backToTopBtn = document.querySelector('.back-to-top-btn');
  if (!backToTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/* ==========================================================================
   5. Lo-Fi Ambient Radio Player Widget
   ========================================================================== */
function initMusicPlayer() {
  const musicBar = document.querySelector('.floating-music-bar');
  if (!musicBar) return;

  const musicCover = musicBar.querySelector('.music-cover');
  const musicTitle = musicBar.querySelector('.music-title');
  const musicStatus = musicBar.querySelector('.music-status-text');

  const tracks = [
    { title: "MØCHA Radio • Lo-Fi Espresso Beats", artist: "Chillhop Music" },
    { title: "Sip & Study • Monsoon Jazz Vibes", artist: "MØCHA Originals" },
    { title: "Matcha Sunset • Indie Bedroom Pop", artist: "Café Sounds" },
    { title: "Late Night Conversations • Acoustic Chill", artist: "MØCHA Sessions" }
  ];

  let currentTrackIdx = 0;
  let isPlaying = false;

  musicCover.addEventListener('click', () => {
    isPlaying = !isPlaying;
    if (isPlaying) {
      musicBar.classList.add('playing');
      if (musicStatus) musicStatus.textContent = "Playing Vibe";
      showToast(`Now playing: ${tracks[currentTrackIdx].title}`, 'fa-play');
    } else {
      musicBar.classList.remove('playing');
      if (musicStatus) musicStatus.textContent = "Paused";
      showToast("MØCHA Radio paused", 'fa-pause');
    }
  });

  // Track skip simulation on long press or secondary click
  musicBar.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    currentTrackIdx = (currentTrackIdx + 1) % tracks.length;
    if (musicTitle) musicTitle.textContent = tracks[currentTrackIdx].title;
    showToast(`Next track: ${tracks[currentTrackIdx].title}`, 'fa-forward-step');
  });
}

/* ==========================================================================
   6. Toast Notifications Engine
   ========================================================================== */
function showToast(message, iconClass = 'fa-check') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i class="fa-solid ${iconClass}"></i> <span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(15px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3200);
}

/* ==========================================================================
   7. Menu Filtering & Search (menu.html)
   ========================================================================== */
function initMenuFilters() {
  const categoryBtns = document.querySelectorAll('.category-tab-btn');
  const dietaryBtns = document.querySelectorAll('.dietary-btn');
  const searchInput = document.querySelector('#menuSearchInput');
  const menuSections = document.querySelectorAll('.menu-category-section');
  const itemCards = document.querySelectorAll('.menu-item-card');

  if (!itemCards.length) return;

  let activeCategory = 'all';
  let activeDietary = 'all';
  let searchQuery = '';

  function filterMenuItems() {
    let matchCount = 0;

    menuSections.forEach(section => {
      const sectionCategory = section.getAttribute('data-category');
      const sectionCards = section.querySelectorAll('.menu-item-card');
      let sectionMatches = 0;

      sectionCards.forEach(card => {
        const itemCategory = card.getAttribute('data-category');
        const itemDietary = card.getAttribute('data-dietary') || '';
        const itemName = card.querySelector('.item-name')?.textContent.toLowerCase() || '';
        const itemDesc = card.querySelector('.item-snippet')?.textContent.toLowerCase() || '';

        const matchesCategory = activeCategory === 'all' || itemCategory === activeCategory;
        const matchesDietary = activeDietary === 'all' || itemDietary.includes(activeDietary);
        const matchesSearch = searchQuery === '' || itemName.includes(searchQuery) || itemDesc.includes(searchQuery);

        if (matchesCategory && matchesDietary && matchesSearch) {
          card.style.display = 'flex';
          sectionMatches++;
          matchCount++;
        } else {
          card.style.display = 'none';
        }
      });

      // Show or hide whole section
      if (activeCategory === 'all') {
        section.style.display = sectionMatches > 0 ? 'block' : 'none';
      } else {
        section.style.display = sectionCategory === activeCategory && sectionMatches > 0 ? 'block' : 'none';
      }
    });

    // Handle no results feedback
    let noResultsMsg = document.querySelector('.no-menu-results');
    if (matchCount === 0) {
      if (!noResultsMsg) {
        noResultsMsg = document.createElement('div');
        noResultsMsg.className = 'no-menu-results text-center py-5';
        noResultsMsg.innerHTML = `
          <div style="font-size: 3rem; margin-bottom: 1rem;">☕✨</div>
          <h3>No matching sips or bites found</h3>
          <p>Try searching for 'Matcha', 'Spanish Latte', 'Croissant' or reset your filters.</p>
        `;
        const menuContainer = document.querySelector('.menu-container');
        if (menuContainer) menuContainer.appendChild(noResultsMsg);
      }
      noResultsMsg.style.display = 'block';
    } else if (noResultsMsg) {
      noResultsMsg.style.display = 'none';
    }
  }

  // Category Tab Click
  categoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      categoryBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.getAttribute('data-filter');
      filterMenuItems();
    });
  });

  // Dietary Pill Click
  dietaryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      dietaryBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeDietary = btn.getAttribute('data-diet');
      filterMenuItems();
    });
  });

  // Live Search Input
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.toLowerCase().trim();
      filterMenuItems();
    });
  }

  // Item Modal Quick View Click
  const modal = document.querySelector('#itemModal');
  if (modal) {
    const modalClose = modal.querySelector('.modal-close');
    const modalImg = modal.querySelector('#modalItemImg');
    const modalTitle = modal.querySelector('#modalItemTitle');
    const modalPrice = modal.querySelector('#modalItemPrice');
    const modalDesc = modal.querySelector('#modalItemDesc');
    const addToOrderBtn = modal.querySelector('#modalAddBtn');

    itemCards.forEach(card => {
      card.addEventListener('click', () => {
        const title = card.querySelector('.item-name')?.textContent || '';
        const price = card.querySelector('.item-price')?.textContent || '';
        const desc = card.querySelector('.item-snippet')?.textContent || '';
        const img = card.querySelector('.item-thumb')?.getAttribute('src') || '';

        if (modalTitle) modalTitle.textContent = title;
        if (modalPrice) modalPrice.textContent = price;
        if (modalDesc) modalDesc.textContent = desc;
        if (modalImg) modalImg.setAttribute('src', img);

        modal.classList.add('active');
      });
    });

    if (modalClose) {
      modalClose.addEventListener('click', () => modal.classList.remove('active'));
    }
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('active');
    });

    if (addToOrderBtn) {
      addToOrderBtn.addEventListener('click', () => {
        const title = modalTitle?.textContent || 'Item';
        modal.classList.remove('active');
        showToast(`Added ${title} to your tasting tray! ✨`, 'fa-bag-shopping');
      });
    }
  }
}

/* ==========================================================================
   8. Gallery Filtering & Fullscreen Lightbox (gallery.html)
   ========================================================================== */
function initGalleryLightbox() {
  const filterBtns = document.querySelectorAll('.gallery-filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.querySelector('.lightbox-modal');

  if (!galleryItems.length || !lightbox) return;

  const lightboxImg = lightbox.querySelector('.lightbox-img');
  const lightboxCaption = lightbox.querySelector('.lightbox-caption');
  const lightboxClose = lightbox.querySelector('.lightbox-close');
  const lightboxPrev = lightbox.querySelector('.lightbox-prev');
  const lightboxNext = lightbox.querySelector('.lightbox-next');

  let visibleItems = Array.from(galleryItems);
  let currentIndex = 0;

  // Filter Gallery Items
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');

      visibleItems = [];
      galleryItems.forEach(item => {
        const cat = item.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          item.style.display = 'block';
          visibleItems.push(item);
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  // Open Lightbox
  function openLightbox(index) {
    currentIndex = index;
    const currentItem = visibleItems[currentIndex];
    if (!currentItem) return;

    const img = currentItem.querySelector('img');
    const title = currentItem.querySelector('.gallery-item-title')?.textContent || '';
    const category = currentItem.querySelector('.gallery-item-category')?.textContent || '';

    if (lightboxImg && img) {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt || title;
    }
    if (lightboxCaption) {
      lightboxCaption.innerHTML = `<strong>${title}</strong> <span style="opacity: 0.7; font-size: 0.85em;">— ${category}</span>`;
    }

    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  function showNext() {
    if (!visibleItems.length) return;
    currentIndex = (currentIndex + 1) % visibleItems.length;
    openLightbox(currentIndex);
  }

  function showPrev() {
    if (!visibleItems.length) return;
    currentIndex = (currentIndex - 1 + visibleItems.length) % visibleItems.length;
    openLightbox(currentIndex);
  }

  galleryItems.forEach((item) => {
    item.addEventListener('click', () => {
      const idx = visibleItems.indexOf(item);
      if (idx !== -1) openLightbox(idx);
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxNext) lightboxNext.addEventListener('click', showNext);
  if (lightboxPrev) lightboxPrev.addEventListener('click', showPrev);

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') showNext();
    if (e.key === 'ArrowLeft') showPrev();
  });
}

/* ==========================================================================
   9. Events Booking Modal & Digital Ticket Simulation (events.html)
   ========================================================================== */
function initEventsBooking() {
  const bookBtns = document.querySelectorAll('.book-event-btn');
  const bookingModal = document.querySelector('#eventBookingModal');
  const bookingForm = document.querySelector('#eventBookingForm');
  const successBox = document.querySelector('#bookingSuccessCard');

  if (!bookingModal || !bookingForm) return;

  const modalClose = bookingModal.querySelector('.modal-close');
  const eventNameInput = bookingModal.querySelector('#bookingEventName');
  const eventDisplayTitle = bookingModal.querySelector('#displayEventTitle');

  bookBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const eventTitle = btn.getAttribute('data-event-title') || 'Community Event';
      if (eventNameInput) eventNameInput.value = eventTitle;
      if (eventDisplayTitle) eventDisplayTitle.textContent = eventTitle;

      if (successBox) successBox.style.display = 'none';
      bookingForm.style.display = 'block';
      bookingModal.classList.add('active');
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', () => bookingModal.classList.remove('active'));
  }
  bookingModal.addEventListener('click', (e) => {
    if (e.target === bookingModal) bookingModal.classList.remove('active');
  });

  // Form submission & digital pass generation
  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameInput = bookingForm.querySelector('#guestName');
    const phoneInput = bookingForm.querySelector('#guestPhone');
    const emailInput = bookingForm.querySelector('#guestEmail');
    const guestsInput = bookingForm.querySelector('#guestCount');
    const branchInput = bookingForm.querySelector('#bookingBranch');

    let isValid = true;

    if (!nameInput.value.trim()) {
      markError(nameInput, true);
      isValid = false;
    } else {
      markError(nameInput, false);
    }

    if (!phoneInput.value.trim() || phoneInput.value.trim().length < 10) {
      markError(phoneInput, true);
      isValid = false;
    } else {
      markError(phoneInput, false);
    }

    if (!emailInput.value.trim() || !emailInput.value.includes('@')) {
      markError(emailInput, true);
      isValid = false;
    } else {
      markError(emailInput, false);
    }

    if (!isValid) return;

    // Simulate ticket generation
    const submitBtn = bookingForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Reserving Pass...`;
    submitBtn.disabled = true;

    setTimeout(() => {
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
      bookingForm.style.display = 'none';

      if (successBox) {
        const ticketCode = 'MOCHA-PASS-' + Math.floor(100000 + Math.random() * 900000);
        const ticketHolder = successBox.querySelector('.ticket-guest-name');
        const ticketBranch = successBox.querySelector('.ticket-branch');
        const ticketRef = successBox.querySelector('.ticket-ref-code');

        if (ticketHolder) ticketHolder.textContent = nameInput.value;
        if (ticketBranch) ticketBranch.textContent = branchInput ? branchInput.value : 'Kanpur Hub';
        if (ticketRef) ticketRef.textContent = ticketCode;

        successBox.style.display = 'block';
        showToast('Your MØCHA Event Pass is confirmed! 🎟️', 'fa-ticket');
      }
    }, 900);
  });
}

/* ==========================================================================
   10. Locations Switcher & Real-Time Open Status (locations.html)
   ========================================================================== */
function initLocationsSwitcher() {
  const locationTabs = document.querySelectorAll('.location-tab');
  const locationDetails = document.querySelectorAll('.location-detail-view');

  if (!locationTabs.length || !locationDetails.length) return;

  locationTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetLocation = tab.getAttribute('data-location');

      locationTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      locationDetails.forEach(detail => {
        if (detail.getAttribute('data-location') === targetLocation) {
          detail.style.display = 'grid';
          detail.classList.add('reveal', 'active');
        } else {
          detail.style.display = 'none';
        }
      });

      showToast(`Viewing ${tab.textContent.trim()}`, 'fa-location-dot');
    });
  });
}

/* ==========================================================================
   11. Contact Form Real-Time Validation & Submission (contact.html)
   ========================================================================== */
function initContactForm() {
  const contactForm = document.querySelector('#contactForm');
  const successBox = document.querySelector('#contactSuccessBox');

  if (!contactForm) return;

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = contactForm.querySelector('#contactName');
    const email = contactForm.querySelector('#contactEmail');
    const phone = contactForm.querySelector('#contactPhone');
    const location = contactForm.querySelector('#contactLocation');
    const message = contactForm.querySelector('#contactMessage');

    let isValid = true;

    if (!name.value.trim()) {
      markError(name, true);
      isValid = false;
    } else {
      markError(name, false);
    }

    if (!email.value.trim() || !email.value.includes('@')) {
      markError(email, true);
      isValid = false;
    } else {
      markError(email, false);
    }

    if (!phone.value.trim() || phone.value.trim().length < 10) {
      markError(phone, true);
      isValid = false;
    } else {
      markError(phone, false);
    }

    if (!message.value.trim()) {
      markError(message, true);
      isValid = false;
    } else {
      markError(message, false);
    }

    if (!isValid) return;

    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Sending message...`;
    submitBtn.disabled = true;

    setTimeout(() => {
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
      contactForm.style.display = 'none';

      if (successBox) {
        const ticketRef = 'REQ-' + Math.floor(10000 + Math.random() * 90000);
        const refElem = successBox.querySelector('.ticket-ref');
        if (refElem) refElem.textContent = ticketRef;
        successBox.style.display = 'block';
      }

      showToast("Message received! We'll reply over coffee soon. ☕", 'fa-paper-plane');
    }, 1000);
  });
}

function markError(inputElement, isError) {
  if (isError) {
    inputElement.classList.add('error');
  } else {
    inputElement.classList.remove('error');
  }
}

/* ==========================================================================
   12. FAQ Accordion Engine
   ========================================================================== */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  if (!faqItems.length) return;

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      faqItems.forEach(i => i.classList.remove('active'));
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}

/* ==========================================================================
   13. Newsletter Signup Form
   ========================================================================== */
function initNewsletter() {
  const forms = document.querySelectorAll('.newsletter-form');
  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input');
      if (input && input.value.trim() && input.value.includes('@')) {
        showToast("You're on the MØCHA Secret Menu & Events list! 💌", 'fa-sparkles');
        input.value = '';
      } else {
        showToast("Please enter a valid email address.", 'fa-triangle-exclamation');
      }
    });
  });
}
