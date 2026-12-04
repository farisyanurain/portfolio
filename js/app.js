(function () {
  'use strict';
  const routePages = {
    '/': 'home',
    '/about': 'about',
    '/academics': 'academics',
    '/works': 'works',
    '/experience': 'experience',
    '/contact': 'contact'
  };
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  const page = routePages[pathname] || pathname.replace(/^\/+|\/+$/g, '') || 'home';
  const resolveAssetPath = (source) => {
    if (!source.startsWith('public/')) return source;
    return `/${source.slice('public/'.length)}`;
  };
  const onDomReady = (callback) => {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', callback, { once: true });
    } else {
      callback();
    }
  };
  const initializers = {
    about: function () {
      onDomReady(() => {
            // 1. Mobile Menu Toggle
            const mobileBtn = document.getElementById('mobile-menu-btn');
            const mobileNav = document.getElementById('mobile-nav');
            mobileBtn.addEventListener('click', () => {
              const isHidden = mobileNav.classList.contains('hidden');
              mobileNav.classList.toggle('hidden');
              mobileBtn.setAttribute('aria-expanded', isHidden);
            });
      
            // 2. Interactive Skill Category Filter
            const filterBtns = document.querySelectorAll('.skill-filter-btn');
            const skillCards = document.querySelectorAll('.skill-card');
            const skillsGrid = document.getElementById('skills-grid');
      
            filterBtns.forEach((btn) => {
              btn.addEventListener('click', () => {
                const filter = btn.dataset.filter;
      
                filterBtns.forEach((b) => {
                  b.className = 'skill-filter-btn rounded-full border border-sakura/40 bg-navyCard px-4 py-2 text-sakuraSoft hover:border-sakura hover:text-white cursor-pointer transition';
                });
                btn.className = 'skill-filter-btn rounded-full bg-gradient-to-r from-sakura to-roseGlow px-4 py-2 font-bold text-white shadow shadow-roseGlow/30 cursor-pointer transition';
      
                if (filter === 'all') {
                  skillsGrid.classList.remove('md:grid-cols-1', 'max-w-xl', 'mx-auto');
                  skillsGrid.classList.add('md:grid-cols-3');
                } else {
                  skillsGrid.classList.remove('md:grid-cols-3');
                  skillsGrid.classList.add('md:grid-cols-1', 'max-w-xl', 'mx-auto');
                }
      
                skillCards.forEach((card) => {
                  if (filter === 'all' || card.dataset.category === filter) {
                    card.classList.remove('hidden');
                  } else {
                    card.classList.add('hidden');
                  }
                });
              });
            });
      
            // 3. Multi-Photo Gallery Switcher
            const photos = [
              {
                src: 'public/images/farisya-profile.png',
                fallback: 'https://placehold.co/600x750/12192C/FF4D8D?text=Farisya+01',
                caption: "🌸 FIG 01 · FARISYA NUR'AIN"
              },
              {
                src: 'public/images/psmzaconvo.jpeg',
                fallback: 'https://placehold.co/600x750/12192C/FF4D8D?text=Farisya+02',
                caption: '🌸 FIG 02 · CONVOCATION'
              },
              {
                src: 'public/images/deanlist%20sem2.jpeg',
                fallback: 'https://placehold.co/600x750/12192C/FF4D8D?text=Farisya+03',
                caption: "🌸 FIG 03 · DEAN'S AWARD"
              },
              {
                src: 'public/images/FYP/ff6264e6-2d41-4d73-9780-da573cbcb14e.jpg',
                fallback: 'https://placehold.co/600x750/12192C/FF4D8D?text=Farisya+04',
                caption: '🌸 FIG 04 · FINAL-YEAR PROJECT'
              }
            ];
      
            let currentPhoto = 0;
            const mainImg = document.getElementById('gallery-main-img');
            const captionEl = document.getElementById('gallery-caption');
            const thumbs = document.querySelectorAll('.gallery-thumb');
      
            function updateGallery(index) {
              currentPhoto = (index + photos.length) % photos.length;
              const item = photos[currentPhoto];
              mainImg.onerror = function () {
                this.onerror = null;
                this.src = item.fallback;
              };
              mainImg.src = resolveAssetPath(item.src);
              captionEl.textContent = item.caption;
      
              thumbs.forEach((btn, idx) => {
                if (idx === currentPhoto) {
                  btn.classList.remove('border', 'border-white/15', 'opacity-75');
                  btn.classList.add('border-2', 'border-sakura', 'opacity-100');
                } else {
                  btn.classList.remove('border-2', 'border-sakura', 'opacity-100');
                  btn.classList.add('border', 'border-white/15', 'opacity-75');
                }
              });
            }
      
            thumbs.forEach((btn) => {
              btn.addEventListener('click', () => updateGallery(Number(btn.dataset.index)));
            });
            document.getElementById('gallery-prev').addEventListener('click', () => updateGallery(currentPhoto - 1));
            document.getElementById('gallery-next').addEventListener('click', () => updateGallery(currentPhoto + 1));
      
            // 4. Falling Sakura Petals Animation
            const canvas = document.getElementById('sakura-canvas');
            const ctx = canvas.getContext('2d');
            let petals = [];
      
            function resizeCanvas() {
              canvas.width = window.innerWidth;
              canvas.height = window.innerHeight;
            }
            window.addEventListener('resize', resizeCanvas);
            resizeCanvas();
      
            for (let i = 0; i < 26; i++) {
              petals.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                r: Math.random() * 4 + 2.5,
                speedY: Math.random() * 0.9 + 0.4,
                speedX: Math.random() * 0.6 - 0.3,
                angle: Math.random() * Math.PI * 2,
                spin: (Math.random() - 0.5) * 0.03
              });
            }
      
            function animatePetals() {
              ctx.clearRect(0, 0, canvas.width, canvas.height);
              petals.forEach((p) => {
                p.y += p.speedY;
                p.x += p.speedX + Math.sin(p.angle) * 0.3;
                p.angle += p.spin;
                if (p.y > canvas.height + 10) {
                  p.y = -10;
                  p.x = Math.random() * canvas.width;
                }
                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate(p.angle);
                ctx.fillStyle = 'rgba(255, 118, 168, 0.55)';
                ctx.beginPath();
                ctx.ellipse(0, 0, p.r, p.r * 0.6, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
              });
              requestAnimationFrame(animatePetals);
            }
            animatePetals();
          });
    },
    academics: function () {
      onDomReady(() => {
            // 1. Mobile Menu Toggle
            const mobileBtn = document.getElementById('mobile-menu-btn');
            const mobileNav = document.getElementById('mobile-nav');
            mobileBtn.addEventListener('click', () => {
              const isHidden = mobileNav.classList.contains('hidden');
              mobileNav.classList.toggle('hidden');
              mobileBtn.setAttribute('aria-expanded', isHidden);
            });
      
            // 2. Academic Section Tabs (Timeline / UTeM Coursework / Honours Summary)
            const tabBtns = document.querySelectorAll('.acad-tab-btn');
            const panels = document.querySelectorAll('.acad-panel');
      
            tabBtns.forEach((btn) => {
              btn.addEventListener('click', () => {
                const target = btn.dataset.tabTarget;
      
                tabBtns.forEach((b) => {
                  b.className = 'acad-tab-btn cursor-pointer rounded-full px-4 py-1.5 font-mono text-xs font-semibold text-sakuraSoft hover:text-white transition';
                });
                btn.className = 'acad-tab-btn cursor-pointer rounded-full bg-gradient-to-r from-sakura to-roseGlow px-4 py-1.5 font-mono text-xs font-bold text-white shadow shadow-roseGlow/30 transition';
      
                panels.forEach((p) => {
                  if (p.id === `panel-${target}`) {
                    p.classList.remove('hidden');
                  } else {
                    p.classList.add('hidden');
                  }
                });
              });
            });
      
            // 3. Certificate PDF Preview Modal
            const backdrop = document.getElementById('cert-modal-backdrop');
            const frame = document.getElementById('cert-modal-frame');
            const modalTitle = document.getElementById('cert-modal-title');
            const externalLink = document.getElementById('cert-modal-external');
            const closeBtn = document.getElementById('cert-modal-close');
      
            function closeModal() {
              backdrop.classList.add('hidden');
              backdrop.classList.remove('flex');
              backdrop.setAttribute('aria-hidden', 'true');
              frame.src = '';
            }
      
            document.querySelectorAll('[data-open-cert]').forEach((btn) => {
              btn.addEventListener('click', () => {
                const url = btn.getAttribute('data-open-cert');
                const title = btn.getAttribute('data-cert-title') || 'Certificate Preview';
                modalTitle.textContent = title;
                externalLink.href = url;
                frame.src = url;
                backdrop.classList.remove('hidden');
                backdrop.classList.add('flex');
                backdrop.setAttribute('aria-hidden', 'false');
              });
            });
      
            closeBtn.addEventListener('click', closeModal);
            backdrop.addEventListener('click', (e) => {
              if (e.target === backdrop) closeModal();
            });
            document.addEventListener('keydown', (e) => {
              if (e.key === 'Escape' && !backdrop.classList.contains('hidden')) closeModal();
            });
      
            // 4. Falling Sakura Petals Canvas
            const canvas = document.getElementById('sakura-canvas');
            const ctx = canvas.getContext('2d');
            let petals = [];
      
            function resizeCanvas() {
              canvas.width = window.innerWidth;
              canvas.height = window.innerHeight;
            }
            window.addEventListener('resize', resizeCanvas);
            resizeCanvas();
      
            for (let i = 0; i < 26; i++) {
              petals.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                r: Math.random() * 4 + 2.5,
                speedY: Math.random() * 0.9 + 0.4,
                speedX: Math.random() * 0.6 - 0.3,
                angle: Math.random() * Math.PI * 2,
                spin: (Math.random() - 0.5) * 0.03
              });
            }
      
            function animatePetals() {
              ctx.clearRect(0, 0, canvas.width, canvas.height);
              petals.forEach((p) => {
                p.y += p.speedY;
                p.x += p.speedX + Math.sin(p.angle) * 0.3;
                p.angle += p.spin;
                if (p.y > canvas.height + 10) {
                  p.y = -10;
                  p.x = Math.random() * canvas.width;
                }
                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate(p.angle);
                ctx.fillStyle = 'rgba(255, 118, 168, 0.55)';
                ctx.beginPath();
                ctx.ellipse(0, 0, p.r, p.r * 0.6, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
              });
              requestAnimationFrame(animatePetals);
            }
            animatePetals();
          });
    },
    contact: function () {
      onDomReady(() => {
            // 1. Mobile Menu Toggle
            const mobileBtn = document.getElementById('mobile-menu-btn');
            const mobileNav = document.getElementById('mobile-nav');
            mobileBtn.addEventListener('click', () => {
              const isHidden = mobileNav.classList.contains('hidden');
              mobileNav.classList.toggle('hidden');
              mobileBtn.setAttribute('aria-expanded', isHidden);
            });
      
            // 2. One-Click Copy to Clipboard (using execCommand for iFrame compatibility)
            document.querySelectorAll('.copy-btn').forEach((btn) => {
              btn.addEventListener('click', () => {
                const text = btn.dataset.copy;
                const originalLabel = btn.textContent;
                const tempInput = document.createElement('input');
                tempInput.value = text;
                document.body.appendChild(tempInput);
                tempInput.select();
                try {
                  document.execCommand('copy');
                  btn.textContent = 'Copied! ✓';
                  btn.classList.add('bg-sakura', 'text-white');
                  setTimeout(() => {
                    btn.textContent = originalLabel;
                    btn.classList.remove('bg-sakura', 'text-white');
                  }, 2000);
                } catch (err) {
                  btn.textContent = text;
                }
                document.body.removeChild(tempInput);
              });
            });
      
            // 3. Topic Pill Selector
            const topicPills = document.querySelectorAll('.topic-pill');
            const topicInput = document.getElementById('inquiry-topic');
      
            topicPills.forEach((pill) => {
              pill.addEventListener('click', () => {
                topicInput.value = pill.dataset.topic;
                topicPills.forEach((p) => {
                  p.className = 'topic-pill cursor-pointer rounded-full border border-sakura/40 bg-midnight px-4 py-1.5 font-mono text-xs text-sakuraSoft hover:border-sakura hover:text-white transition';
                });
                pill.className = 'topic-pill cursor-pointer rounded-full bg-gradient-to-r from-sakura to-roseGlow px-4 py-1.5 font-mono text-xs font-bold text-white shadow shadow-roseGlow/30 transition';
              });
            });
      
            // 4. Form Validation & Mailto Builder
            const form = document.getElementById('portfolio-contact-form');
            const errorBox = document.getElementById('form-error');
            const successBox = document.getElementById('form-success');
            const successText = document.getElementById('form-success-text');
            const mailtoBtn = document.getElementById('mailto-launch-btn');
            const resetBtn = document.getElementById('reset-form-btn');
      
            form.addEventListener('submit', (e) => {
              e.preventDefault();
              const name = document.getElementById('sender-name').value.trim();
              const email = document.getElementById('sender-email').value.trim();
              const org = document.getElementById('sender-org').value.trim();
              const message = document.getElementById('sender-message').value.trim();
              const topic = topicInput.value;
      
              const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      
              if (!name || !emailValid || !message) {
                errorBox.classList.remove('hidden');
                successBox.classList.add('hidden');
                return;
              }
      
              errorBox.classList.add('hidden');
              const subject = encodeURIComponent(`[Portfolio · ${topic}] From ${name}${org ? ` (${org})` : ''}`);
              const body = encodeURIComponent(
                `Hi Farisya,\n\nName: ${name}\nEmail: ${email}\nOrganization: ${org || 'N/A'}\nTopic: ${topic}\n\nMessage:\n${message}`
              );
      
              mailtoBtn.href = `mailto:farisyanurain69@gmail.com?subject=${subject}&body=${body}`;
              successText.textContent = `Thanks, ${name}! Your "${topic}" message is prepared. Click below to send via your email app or reach out on WhatsApp.`;
              successBox.classList.remove('hidden');
            });
      
            resetBtn.addEventListener('click', () => {
              form.reset();
              successBox.classList.add('hidden');
              errorBox.classList.add('hidden');
            });
      
            // 5. Falling Sakura Petals Canvas
            const canvas = document.getElementById('sakura-canvas');
            const ctx = canvas.getContext('2d');
            let petals = [];
      
            function resizeCanvas() {
              canvas.width = window.innerWidth;
              canvas.height = window.innerHeight;
            }
            window.addEventListener('resize', resizeCanvas);
            resizeCanvas();
      
            for (let i = 0; i < 26; i++) {
              petals.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                r: Math.random() * 4 + 2.5,
                speedY: Math.random() * 0.9 + 0.4,
                speedX: Math.random() * 0.6 - 0.3,
                angle: Math.random() * Math.PI * 2,
                spin: (Math.random() - 0.5) * 0.03
              });
            }
      
            function animatePetals() {
              ctx.clearRect(0, 0, canvas.width, canvas.height);
              petals.forEach((p) => {
                p.y += p.speedY;
                p.x += p.speedX + Math.sin(p.angle) * 0.3;
                p.angle += p.spin;
                if (p.y > canvas.height + 10) {
                  p.y = -10;
                  p.x = Math.random() * canvas.width;
                }
                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate(p.angle);
                ctx.fillStyle = 'rgba(255, 118, 168, 0.55)';
                ctx.beginPath();
                ctx.ellipse(0, 0, p.r, p.r * 0.6, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
              });
              requestAnimationFrame(animatePetals);
            }
            animatePetals();
          });
    },
    experience: function () {
      onDomReady(() => {
            // 1. Mobile Menu Toggle
            const mobileBtn = document.getElementById('mobile-menu-btn');
            const mobileNav = document.getElementById('mobile-nav');
            mobileBtn.addEventListener('click', () => {
              const isHidden = mobileNav.classList.contains('hidden');
              mobileNav.classList.toggle('hidden');
              mobileBtn.setAttribute('aria-expanded', isHidden);
            });
      
            // 2. Experience Filter Pills
            const filterBtns = document.querySelectorAll('.exp-filter-btn');
            const expCards = document.querySelectorAll('.exp-card');
      
            filterBtns.forEach((btn) => {
              btn.addEventListener('click', () => {
                const filter = btn.dataset.expFilter;
                filterBtns.forEach((b) => {
                  b.className = 'exp-filter-btn cursor-pointer rounded-full border border-sakura/40 bg-navyCard px-4 py-2 text-sakuraSoft hover:border-sakura hover:text-white transition';
                });
                btn.className = 'exp-filter-btn cursor-pointer rounded-full bg-gradient-to-r from-sakura to-roseGlow px-4 py-2 font-bold text-white shadow shadow-roseGlow/30 transition';
      
                expCards.forEach((card) => {
                  if (filter === 'all' || card.dataset.expCat === filter) {
                    card.classList.remove('hidden');
                  } else {
                    card.classList.add('hidden');
                  }
                });
              });
            });
      
            // 3. Falling Sakura Petals Canvas
            const canvas = document.getElementById('sakura-canvas');
            const ctx = canvas.getContext('2d');
            let petals = [];
      
            function resizeCanvas() {
              canvas.width = window.innerWidth;
              canvas.height = window.innerHeight;
            }
            window.addEventListener('resize', resizeCanvas);
            resizeCanvas();
      
            for (let i = 0; i < 26; i++) {
              petals.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                r: Math.random() * 4 + 2.5,
                speedY: Math.random() * 0.9 + 0.4,
                speedX: Math.random() * 0.6 - 0.3,
                angle: Math.random() * Math.PI * 2,
                spin: (Math.random() - 0.5) * 0.03
              });
            }
      
            function animatePetals() {
              ctx.clearRect(0, 0, canvas.width, canvas.height);
              petals.forEach((p) => {
                p.y += p.speedY;
                p.x += p.speedX + Math.sin(p.angle) * 0.3;
                p.angle += p.spin;
                if (p.y > canvas.height + 10) {
                  p.y = -10;
                  p.x = Math.random() * canvas.width;
                }
                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate(p.angle);
                ctx.fillStyle = 'rgba(255, 118, 168, 0.55)';
                ctx.beginPath();
                ctx.ellipse(0, 0, p.r, p.r * 0.6, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
              });
              requestAnimationFrame(animatePetals);
            }
            animatePetals();
          });
    },
    home: function () {
      onDomReady(() => {
            // 1. Mobile Menu Toggle
            const mobileBtn = document.getElementById('mobile-menu-btn');
            const mobileNav = document.getElementById('mobile-nav');
            mobileBtn.addEventListener('click', () => {
              const isHidden = mobileNav.classList.contains('hidden');
              mobileNav.classList.toggle('hidden');
              mobileBtn.setAttribute('aria-expanded', isHidden);
            });
      
            // 2. Quick Contact Toggle
            const contactToggle = document.getElementById('quick-contact-toggle');
            const contactPanel = document.getElementById('quick-contact-panel');
            const contactBtnText = document.getElementById('quick-contact-btn-text');
      
            contactToggle.addEventListener('click', () => {
              const isHidden = contactPanel.hasAttribute('hidden');
              if (isHidden) {
                contactPanel.removeAttribute('hidden');
                contactToggle.setAttribute('aria-expanded', 'true');
                contactBtnText.textContent = 'Close';
              } else {
                contactPanel.setAttribute('hidden', '');
                contactToggle.setAttribute('aria-expanded', 'false');
                contactBtnText.textContent = 'Connect';
              }
            });
      
            // 3. Typewriter Role Animation
            const roles = ['Software Developer', 'UI/UX Designer', 'Web Creator', 'Problem Solver'];
            const typedEl = document.getElementById('typed-role');
            let roleIdx = 0;
            let charIdx = 0;
            let isDeleting = false;
      
            function typeLoop() {
              const current = roles[roleIdx];
              if (!isDeleting) {
                typedEl.textContent = current.substring(0, charIdx + 1);
                charIdx++;
                if (charIdx === current.length) {
                  isDeleting = true;
                  setTimeout(typeLoop, 1600);
                  return;
                }
              } else {
                typedEl.textContent = current.substring(0, charIdx - 1);
                charIdx--;
                if (charIdx === 0) {
                  isDeleting = false;
                  roleIdx = (roleIdx + 1) % roles.length;
                }
              }
              setTimeout(typeLoop, isDeleting ? 55 : 95);
            }
            typeLoop();
      
            // 4. Falling Sakura Petals Canvas
            const canvas = document.getElementById('sakura-canvas');
            const ctx = canvas.getContext('2d');
            let petals = [];
      
            function resizeCanvas() {
              canvas.width = window.innerWidth;
              canvas.height = window.innerHeight;
            }
            window.addEventListener('resize', resizeCanvas);
            resizeCanvas();
      
            for (let i = 0; i < 26; i++) {
              petals.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                r: Math.random() * 4 + 2.5,
                speedY: Math.random() * 0.9 + 0.4,
                speedX: Math.random() * 0.6 - 0.3,
                angle: Math.random() * Math.PI * 2,
                spin: (Math.random() - 0.5) * 0.03
              });
            }
      
            function animatePetals() {
              ctx.clearRect(0, 0, canvas.width, canvas.height);
              petals.forEach((p) => {
                p.y += p.speedY;
                p.x += p.speedX + Math.sin(p.angle) * 0.3;
                p.angle += p.spin;
                if (p.y > canvas.height + 10) {
                  p.y = -10;
                  p.x = Math.random() * canvas.width;
                }
                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate(p.angle);
                ctx.fillStyle = 'rgba(255, 118, 168, 0.55)';
                ctx.beginPath();
                ctx.ellipse(0, 0, p.r, p.r * 0.6, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
              });
              requestAnimationFrame(animatePetals);
            }
            animatePetals();
          });
    },
    works: function () {
      onDomReady(() => {
            // 1. Mobile Menu Toggle
            const mobileBtn = document.getElementById('mobile-menu-btn');
            const mobileNav = document.getElementById('mobile-nav');
            mobileBtn.addEventListener('click', () => {
              const isHidden = mobileNav.classList.contains('hidden');
              mobileNav.classList.toggle('hidden');
              mobileBtn.setAttribute('aria-expanded', isHidden);
            });
      
            // 2. Category Filter Bar
            const filterBtns = document.querySelectorAll('.work-filter-btn');
            const workCards = document.querySelectorAll('.work-card');
      
            filterBtns.forEach((btn) => {
              btn.addEventListener('click', () => {
                const filter = btn.dataset.filter;
                filterBtns.forEach((b) => {
                  b.className = 'work-filter-btn cursor-pointer rounded-full border border-sakura/40 bg-navyCard px-5 py-2.5 font-semibold text-sakuraSoft hover:border-sakura hover:text-white transition';
                });
                btn.className = 'work-filter-btn cursor-pointer rounded-full bg-gradient-to-r from-sakura to-roseGlow px-5 py-2.5 font-bold text-white shadow shadow-roseGlow/30 transition';
      
                workCards.forEach((card) => {
                  if (filter === 'all' || card.dataset.category === filter) {
                    card.classList.remove('hidden');
                  } else {
                    card.classList.add('hidden');
                  }
                });
              });
            });
      
            // 3. Case Study Data (Includes Project Screenshots!)
            const caseStudies = {
              'utem-elderly-home': {
                category: 'UTeM · Workshop 1 (2025)',
                title: 'Elderly Home Management System',
                summary: 'Centralized caregiving platform built to digitize resident health logs, medication schedules, and family visitation updates.',
                images: [
  {
    src: 'public/images/WORKSHOP%201/elderlyhome.png',
    label: ''
  },
  {
    src: 'public/images/WORKSHOP%201/elderly.png',
    label: 'Resident Health Log & Medication Alerts'
  }
],
                stages: {
                  wireframe: {
                    label: '1. Low-Fidelity Wireframe & Workflow',
                    notes: 'Mapped daily nurse shift handovers and family inquiry flows to eliminate repetitive paper forms.',
                    visual: 'Role-based sitemap separating Caregiver Shift Logs, Admin Inventory, and Family Portal.'
                  },
                  hifi: {
                    label: '2. Low Fidelity Interface',
                    notes: 'Built a clear caregiving interface for staff to manage resident profiles, record health updates, and check medication schedules.',
                    visual: 'C++ application connected to XAMPP/MySQL for organized resident and care records.'
                  },
                  metrics: {
                    label: '3. Workshop 1 Outcomes',
                    notes: 'The project brings essential care information into one place, helping caregivers update records and share visitation information with families.',
                    visual: [
                      'Resident profiles and care records',
                      'Health logs and medication schedule tracking',
                      'Caregiver shift logs and updates',
                      'Family visitation information',
                      'Demonstrated create, view, update, and delete record workflows'
                    ]
                  }
                }
              },
              'spbbt-mpd': {
                category: 'FYP · Politeknik PSMZA (Jury’s Choice Winner)',
                title: 'SPPBT Majlis Perbandaran Dungun',
                summary: 'Sistem Penyewaan Tanah & Premis built in collaboration with Majlis Perbandaran Dungun to modernize municipal rental applications.',
                images: [
                  { src: 'public/images/FYP/SEWAAN%20MPD.png', label: 'SPPBT Rental Portal' },
                  { src: 'public/images/FYP/mpd1.png'  },
                  { src: 'public/images/FYP/mpd2.png' }
                ],
                stages: {
                  wireframe: {
                    label: '1. Information Architecture & Stakeholder Mapping',
                    notes: 'Interviewed MPD officers to structure public lot browsing, applicant document uploads, and officer approval queues.',
                    visual: 'Dual-track user flow for Public Applicants and Municipal Officers.'
                  },
                  hifi: {
                    label: '2. High-Fidelity Web Portal',
                    notes: 'Built a clean, trustworthy municipal interface with clear lot availability status and step-by-step application tracking.',
                    visual: 'Live database-backed rental catalog with automated status notifications.'
                  },
                  metrics: {
                    label: '3. Exhibition & Jury Recognition',
                    notes: 'The portal moves rental applications online and gives the public and MPD staff a shared process for submitting, reviewing, and tracking requests.',
                    visual: [
                      'Browse available municipal premises and land lots',
                      'Submit rental applications and supporting documents online',
                      'MPD staff review applications and update decisions',
                      'Track application progress through the portal',
                      'Received the Jury’s Choice Collaboration Award at the PSMZA FYP Exhibition'
                    ]
                  }
                }
              },
              'utem-campus-nav': {
                category: 'Workshop 2 · UTeM FTMK (2026)',
                title: 'KitchenSync',
                summary: 'KitchenSync is an AI-powered web platform for small food and beverage businesses. It sends customer orders from the front counter to the kitchen in real time and updates ingredient stock automatically. It also suggests what to restock and tracks expiry dates, so businesses waste less food and save money.',
                images: [],
                stages: {
                  wireframe: {
                    label: '',
                    notes: 'Small food businesses often have no link between the front counter and the kitchen. Orders get delayed, stock runs out or expires, and food is wasted.',
                    visual: 'Staff lose time and money because ordering, stock, and waste are handled separately.'
                  },
                  hifi: {
                    label: '',
                    notes: 'KitchenSync is an AI-powered web platform that sends orders to the kitchen in real time and updates ingredient stock automatically.',
                    visual: 'Each order moves from Confirmed to Preparing to Ready, and the kitchen can mark every dish as done.'
                  },
                  metrics: {
                    label: '',
                    notes: '',
                    visual: [
                      'Real-time order management for the counter and kitchen',
                      'Receipt scanning to update inventory',
                      'AI restock suggestions based on past usage',
                      'Expiry tracking and waste records',
                      'Four roles: Platform Administrator, Company Owner, Employee, and Customer'
                    ]
                  }
                }
              },
              'utem-clinic-queue': {
                category: 'UTeM · Interactive Systems (2024)',
                title: 'Pusat Kesihatan Queue System',
                summary: 'Digital queue ticket issuer and waiting-room status screen designed to reduce clinic congestion.',
                images: [],
                stages: {
                  wireframe: {
                    label: '1. Heuristic Audit & Kiosk Flow',
                    notes: 'Evaluated traditional paper slip bottlenecks against Nielsen’s Visibility of System Status heuristic.',
                    visual: '2-step touch kiosk flow: Select Visit Type -> Receive Digital Ticket & Live Queue Position.'
                  },
                  hifi: {
                    label: '2. High-Contrast Waiting Display',
                    notes: 'Designed large typographic ticket callouts legible from across the clinic waiting area.',
                    visual: 'Real-time HTML/JS queue board with estimated wait time indicators.'
                  },
                  metrics: {
                    label: '3. Usability Findings',
                    notes: 'Eliminated uncertainty around how many patients remain ahead in the consultation queue.',
                    visual: 'Zero user errors during kiosk touch-target testing.'
                  }
                }
              },
              'freelance-kopi-pos': {
                category: 'Freelance Client Work (2025)',
                title: 'Kopi & Co. Cafe POS & Menu',
                summary: 'Tablet point-of-sale interface and mobile QR table menu crafted for an independent Melaka cafe.',
                images: [],
                stages: {
                  wireframe: {
                    label: '1. Barista Speed & Menu Grouping',
                    notes: 'Grouped drinks by temperature and base espresso type to minimize cashier cognitive load during rush hours.',
                    visual: 'Split-screen tablet layout: Category Grid (Left) + Live Order Receipt (Right).'
                  },
                  hifi: {
                    label: '2. Touch-Optimized POS & QR Menu',
                    notes: 'Applied Fitts’s Law with generous 48px+ touch targets for modifiers (ice level, oat milk, syrup).',
                    visual: 'Responsive web POS + customer-facing QR menu.'
                  },
                  metrics: {
                    label: '3. Client Impact',
                    notes: 'Delivered a fast, intuitive ordering interface tailored to the cafe’s daily workflow.',
                    visual: 'Cut average order entry taps by 35% during peak hour simulation.'
                  }
                }
              },
              'freelance-tutor-hub': {
                category: 'Freelance Client Work (2024)',
                title: 'StudyMate Tutoring Portal',
                summary: 'Clean peer-tutoring discovery and session booking web interface.',
                images: [],
                stages: {
                  wireframe: {
                    label: '1. Hick’s Law Filtering',
                    notes: 'Simplified tutor search to 3 core filters (Subject, Time Slot, Mode) to prevent choice overload.',
                    visual: 'Focused search bar + scannable tutor availability cards.'
                  },
                  hifi: {
                    label: '2. One-Page Slot Booking UI',
                    notes: 'Designed transparent hourly rate badges and instant calendar slot confirmation.',
                    visual: 'Mobile-first responsive booking modal.'
                  },
                  metrics: {
                    label: '3. Performance & Quality',
                    notes: 'Optimized semantic markup and lightweight assets for fast mobile loading.',
                    visual: '98/100 Lighthouse Performance & Accessibility score.'
                  }
                }
              },
              'utem-hci-kit': {
                category: 'UTeM · UI Engineering (2026)',
                title: 'Accessible UI & Design Token Kit',
                summary: 'Reusable Tailwind CSS component library engineered with strict WCAG AA contrast ratios and keyboard focus states.',
                images: [],
                stages: {
                  wireframe: {
                    label: '1. Component Inventory',
                    notes: 'Audited common form inputs, modals, badges, and navigation bars for keyboard and screen-reader gaps.',
                    visual: 'Token architecture for color, spacing, radius, and focus rings.'
                  },
                  hifi: {
                    label: '2. Interactive Component Library',
                    notes: 'Built accessible buttons, tabs, and modal dialogs with ARIA attributes and reduced-motion support.',
                    visual: 'Tailwind CSS utility classes paired with semantic HTML5.'
                  },
                  metrics: {
                    label: '3. Accessibility Verification',
                    notes: 'Verified contrast ratios and tab-order navigation across desktop and mobile viewports.',
                    visual: '100% WCAG 2.1 AA contrast compliance across all interactive states.'
                  }
                }
              }
            };
      
            const modalBackdrop = document.getElementById('case-modal-backdrop');
            const modalClose = document.getElementById('case-modal-close');
            const caseCategory = document.getElementById('case-category');
            const caseTitle = document.getElementById('case-title');
            const caseSummary = document.getElementById('case-summary');
            const caseImageWrap = document.getElementById('case-image-wrap');
            const caseActiveImg = document.getElementById('case-active-img');
            const caseImgPrev = document.getElementById('case-img-prev');
            const caseImgNext = document.getElementById('case-img-next');
            const caseImgCaption = document.getElementById('case-img-caption');
            const caseImgCounter = document.getElementById('case-img-counter');
            const stageLabel = document.getElementById('case-stage-label');
            const stageNotes = document.getElementById('case-stage-notes');
            const stageVisual = document.getElementById('case-stage-visual');
            const stageBtns = document.querySelectorAll('.case-stage-btn');
      
            let activeStudy = null;
            let activeImageIndex = 0;

            function showCaseImage(index) {
              const images = activeStudy && activeStudy.images ? activeStudy.images : [];
              if (!images.length) return;

              activeImageIndex = (index + images.length) % images.length;
              const image = images[activeImageIndex];
              const hasMultipleImages = images.length > 1;

              caseActiveImg.src = resolveAssetPath(image.src);
              caseActiveImg.alt = image.label;
              caseImgCaption.textContent = image.label;
              caseImgCounter.textContent = `${activeImageIndex + 1} / ${images.length}`;
              caseImgPrev.classList.toggle('hidden', !hasMultipleImages);
              caseImgNext.classList.toggle('hidden', !hasMultipleImages);
            }

            caseImgPrev.addEventListener('click', () => showCaseImage(activeImageIndex - 1));
            caseImgNext.addEventListener('click', () => showCaseImage(activeImageIndex + 1));
      
            function renderStage(stageKey) {
              if (!activeStudy) return;
              const data = activeStudy.stages[stageKey];
              stageLabel.textContent = data.label;
              stageNotes.textContent = data.notes;
              if (Array.isArray(data.visual)) {
                const list = document.createElement('ul');
                list.className = 'list-disc space-y-1 pl-5';
                data.visual.forEach((item) => {
                  const listItem = document.createElement('li');
                  listItem.textContent = item;
                  list.appendChild(listItem);
                });
                stageVisual.replaceChildren(list);
              } else {
                stageVisual.textContent = data.visual;
              }
      
              stageBtns.forEach((btn) => {
                if (btn.dataset.stage === stageKey) {
                  btn.className = 'case-stage-btn cursor-pointer rounded-full bg-gradient-to-r from-sakura to-roseGlow px-4 py-1.5 font-mono text-xs font-bold text-white transition';
                } else {
                  btn.className = 'case-stage-btn cursor-pointer rounded-full px-4 py-1.5 font-mono text-xs font-semibold text-sakuraSoft hover:text-white transition';
                }
              });
            }
      
            function openProject(key) {
              activeStudy = caseStudies[key];
              if (!activeStudy) return;
      
              caseCategory.textContent = activeStudy.category;
              caseTitle.textContent = activeStudy.title;
              caseSummary.textContent = activeStudy.summary;
      
              // Render images if available
              activeImageIndex = 0;
              if (activeStudy.images && activeStudy.images.length > 0) {
                caseImageWrap.classList.remove('hidden');
                showCaseImage(0);
              } else {
                caseImageWrap.classList.add('hidden');
              }
      
              renderStage('wireframe');
              modalBackdrop.classList.remove('hidden');
              modalBackdrop.classList.add('flex');
              modalBackdrop.setAttribute('aria-hidden', 'false');
            }
      
            function closeProjectModal() {
              modalBackdrop.classList.add('hidden');
              modalBackdrop.classList.remove('flex');
              modalBackdrop.setAttribute('aria-hidden', 'true');
            }
      
            document.querySelectorAll('[data-open-project]').forEach((btn) => {
              btn.addEventListener('click', () => openProject(btn.dataset.openProject));
            });
      
            stageBtns.forEach((btn) => {
              btn.addEventListener('click', () => renderStage(btn.dataset.stage));
            });
      
            modalClose.addEventListener('click', closeProjectModal);
            modalBackdrop.addEventListener('click', (e) => {
              if (e.target === modalBackdrop) closeProjectModal();
            });
      
            // 4. Lightbox for Exhibition Photos
            const lbBackdrop = document.getElementById('lightbox-backdrop');
            const lbImg = document.getElementById('lightbox-img');
            const lbCap = document.getElementById('lightbox-caption');
            const lbCounter = document.getElementById('lightbox-counter');
            const lbClose = document.getElementById('lightbox-close');
      
            function closeLightbox() {
              lbBackdrop.classList.add('hidden');
              lbBackdrop.classList.remove('flex');
              lbBackdrop.setAttribute('aria-hidden', 'true');
            }
      
            const lightboxItems = document.querySelectorAll('[data-lightbox-src]');
            lightboxItems.forEach((btn) => {
              btn.addEventListener('click', () => {
                lbImg.src = resolveAssetPath(btn.dataset.lightboxSrc);
                lbCap.textContent = btn.dataset.lightboxCap || '';
                lbCounter.textContent = `${Number(btn.dataset.lightboxIndex) + 1} / ${lightboxItems.length}`;
                lbBackdrop.classList.remove('hidden');
                lbBackdrop.classList.add('flex');
                lbBackdrop.setAttribute('aria-hidden', 'false');
              });
            });
      
            lbClose.addEventListener('click', closeLightbox);
            lbBackdrop.addEventListener('click', (e) => {
              if (e.target === lbBackdrop) closeLightbox();
            });
      
            document.addEventListener('keydown', (e) => {
              if (e.key === 'Escape') {
                closeProjectModal();
                closeLightbox();
              }
            });
      
            // 5. Falling Sakura Petals Canvas
            const canvas = document.getElementById('sakura-canvas');
            const ctx = canvas.getContext('2d');
            let petals = [];
      
            function resizeCanvas() {
              canvas.width = window.innerWidth;
              canvas.height = window.innerHeight;
            }
            window.addEventListener('resize', resizeCanvas);
            resizeCanvas();
      
            for (let i = 0; i < 26; i++) {
              petals.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                r: Math.random() * 4 + 2.5,
                speedY: Math.random() * 0.9 + 0.4,
                speedX: Math.random() * 0.6 - 0.3,
                angle: Math.random() * Math.PI * 2,
                spin: (Math.random() - 0.5) * 0.03
              });
            }
      
            function animatePetals() {
              ctx.clearRect(0, 0, canvas.width, canvas.height);
              petals.forEach((p) => {
                p.y += p.speedY;
                p.x += p.speedX + Math.sin(p.angle) * 0.3;
                p.angle += p.spin;
                if (p.y > canvas.height + 10) {
                  p.y = -10;
                  p.x = Math.random() * canvas.width;
                }
                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate(p.angle);
                ctx.fillStyle = 'rgba(255, 118, 168, 0.55)';
                ctx.beginPath();
                ctx.ellipse(0, 0, p.r, p.r * 0.6, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
              });
              requestAnimationFrame(animatePetals);
            }
            animatePetals();
          });
    }
  };
  const initializePage = initializers[page];
  if (initializePage) initializePage();
})();
