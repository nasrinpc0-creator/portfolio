/* ===== HEADER ===== */
    (function() {
      const menuToggle = document.getElementById('menuToggle');
      const closeMenu = document.getElementById('closeMenu');
      const offcanvasMenu = document.getElementById('offcanvasMenu');
      const overlay = document.getElementById('overlay');

      // Open offcanvas menu
      function openMenu() {
        offcanvasMenu.classList.add('open');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // prevent background scrolling
        menuToggle.setAttribute('aria-expanded', 'true');
      }

      // Close offcanvas menu
      function closeMenuFunc() {
        offcanvasMenu.classList.remove('open');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
        menuToggle.setAttribute('aria-expanded', 'false');
      }

      // Event listeners
      menuToggle.addEventListener('click', openMenu);
      closeMenu.addEventListener('click', closeMenuFunc);
      overlay.addEventListener('click', closeMenuFunc);

      // Close menu when a link is clicked (optional but good UX)
      const offcanvasLinks = offcanvasMenu.querySelectorAll('a');
      offcanvasLinks.forEach(link => {
        link.addEventListener('click', closeMenuFunc);
      });

      // Close menu on Escape key
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && offcanvasMenu.classList.contains('open')) {
          closeMenuFunc();
        }
      });

      // Handle window resize: if width > 900, ensure offcanvas is closed (prevents weird state)
      window.addEventListener('resize', () => {
        if (window.innerWidth > 900 && offcanvasMenu.classList.contains('open')) {
          closeMenuFunc();
        }
      });
    })();

/* ===== PORTFOLIO ===== */
    (function () {
      const tabButtons = document.querySelectorAll('.tab-btn');
      const tabPanels = document.querySelectorAll('.tab-panel');

      function switchTab(tabId) {
        // update buttons
        tabButtons.forEach(btn => {
          const isActive = btn.dataset.tab === tabId;
          btn.classList.toggle('active', isActive);
          btn.setAttribute('aria-selected', isActive);
        });

        // update panels
        tabPanels.forEach(panel => {
          panel.classList.toggle('active', panel.id === 'panel-' + tabId);
        });
      }

      tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
          switchTab(btn.dataset.tab);
        });
      });
    })();

/* ===== FAQ ===== */
    (function () {
      const items = document.querySelectorAll('.faq-item');

      items.forEach(item => {
        const btn = item.querySelector('.faq-question');

        btn.addEventListener('click', () => {
          const isOpen = item.classList.contains('open');

          // close all others (accordion style)
          items.forEach(other => {
            other.classList.remove('open');
            other.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
          });

          // toggle the clicked one
          if (!isOpen) {
            item.classList.add('open');
            btn.setAttribute('aria-expanded', 'true');
          }
        });
      });
    })();

/* ===== CONTACT ===== */
    (function () {
      // ⚙️ CONFIG: your WhatsApp number in international format, digits only
      // Example: India +91 98765 43210 → "919876543210"
      const WHATSAPP_NUMBER = '919876543210';

      const form = document.getElementById('contactForm');

      form.addEventListener('submit', function (e) {
        e.preventDefault();

        // grab values
        const name  = document.getElementById('name').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const email = document.getElementById('email').value.trim();

        // basic validation
        if (!name || !phone || !email) {
          alert('Please fill in all fields before sending.');
          return;
        }

        // email format check
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
          alert('Please enter a valid email address.');
          return;
        }

        // build WhatsApp message
        const message =
          '📋 *New Contact Inquiry*\n\n' +
          '👤 *Name:* ' + name + '\n' +
          '📞 *Phone:* ' + phone + '\n' +
          '✉️ *Email:* ' + email;

        // encode and open WhatsApp
        const whatsappURL =
          'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message);

        window.open(whatsappURL, '_blank');

        // optional: reset form
        form.reset();
      });
    })();

