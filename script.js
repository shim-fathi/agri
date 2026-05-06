const REVIEWS_KEY = 'pdp_reviews_v1';
let allReviews = JSON.parse(localStorage.getItem(REVIEWS_KEY) || '[]');
if (!allReviews.length) {
  allReviews = [
    { name: 'Chaminda Rathnayake', rating: 5, comment: 'The loan process was incredibly smooth. I received my funds within three days and was able to purchase a new tractor just in time for the harvest season.', date: '2025-03-14', approved: true },
    { name: 'Kumari Wijesinghe', rating: 5, comment: 'I have worked with several lenders and People\'s Development stands out for their genuine care for farmers. The staff were patient and explained everything clearly.', date: '2025-04-02', approved: true },
    { name: 'Nimal Fernando', rating: 4, comment: 'Good service overall. The seasonal repayment option was perfect for my paddy cultivation. Would recommend to any farmer looking for flexible financing.', date: '2025-04-18', approved: true },
    { name: 'Sithara Bandara', rating: 5, comment: 'Thanks to the plantation loan I received, my rubber estate has doubled in size. The advisory team also gave invaluable guidance on pest management.', date: '2025-04-29', approved: true },
  ];
  localStorage.setItem(REVIEWS_KEY, JSON.stringify(allReviews));
}

function setNavActive() {
  const path = window.location.pathname.split('/').pop();
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(link => {
    const href = link.getAttribute('href');
    if (!href) return;
    if (href === path || (path === '' && href === 'home.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

function handleNavbarScroll() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  navbar.classList.toggle('scrolled', window.scrollY > 40);
}

function initScrollReveal() {
  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 60) el.classList.add('visible');
  });
}

window.addEventListener('scroll', () => {
  handleNavbarScroll();
  initScrollReveal();
});

function renderReviews() {
  const list = document.getElementById('reviewsList');
  if (!list) return;
  const approved = allReviews.filter(r => r.approved);
  if (!approved.length) {
    list.innerHTML = '<div class="no-reviews"><i class="far fa-comment-dots"></i>Be the first to share your experience!</div>';
    return;
  }
  list.innerHTML = approved.map((r, i) => `
    <div class="review-item" style="animation-delay:${i * .08}s">
      <div class="review-header">
        <div class="reviewer-info">
          <div class="reviewer-avatar">${r.name.charAt(0).toUpperCase()}</div>
          <div>
            <div class="reviewer-name">${escHtml(r.name)}</div>
            <div class="reviewer-date">${formatDate(r.date)}</div>
          </div>
        </div>
        <div class="review-stars">${'<i class="fas fa-star"></i>'.repeat(r.rating)}${'<i class="far fa-star" style="color:var(--border)"></i>'.repeat(5-r.rating)}</div>
      </div>
      <p class="review-comment">${escHtml(r.comment)}</p>
    </div>
  `).join('');
}

function escHtml(s) {
  return s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

function formatDate(d) {
  const dt = new Date(d);
  if (Number.isNaN(dt.getTime())) return d;
  return dt.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

const galleryImages = [
  { url: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80', caption: 'Rice Paddy Fields' },
  { url: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&q=80', caption: 'Harvest Season' },
  { url: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80', caption: 'Modern Irrigation' },
  { url: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=800&q=80', caption: 'Tea Plantation' },
  { url: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80', caption: 'Vegetable Garden' },
  { url: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?w=800&q=80', caption: 'Farmer Family' },
  { url: 'https://images.unsplash.com/photo-1543257580-7269da773bf5?w=800&q=80', caption: 'Tractor at Work' },
  { url: 'https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=800&q=80', caption: 'Coconut Plantation' },
  { url: 'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=800&q=80', caption: 'Fresh Produce' },
];
let lbIndex = 0;

function buildGallery() {
  const grid = document.getElementById('galleryGrid');
  if (!grid || grid.childElementCount > 0) return;
  grid.innerHTML = galleryImages.map((img, i) => `
    <div class="gallery-item reveal" onclick="openLightbox(${i})">
      <img src="${img.url}" alt="${img.caption}" loading="lazy" />
      <div class="gallery-overlay"><span>${img.caption}</span></div>
    </div>
  `).join('');
  setTimeout(initScrollReveal, 50);
}

function openLightbox(i) {
  lbIndex = i;
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  if (!lightbox || !lbImg) return;
  lbImg.src = galleryImages[i].url;
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  const lightbox = document.getElementById('lightbox');
  if (!lightbox) return;
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

function lbNav(dir) {
  lbIndex = (lbIndex + dir + galleryImages.length) % galleryImages.length;
  const lbImg = document.getElementById('lbImg');
  if (!lbImg) return;
  lbImg.src = galleryImages[lbIndex].url;
}

function sendContact() {
  const fields = ['c-fname','c-lname','c-email','c-message'];
  const missing = fields.some(f => !document.getElementById(f)?.value.trim());
  const phoneEl = document.getElementById('c-phone');
  if (missing) {
    document.querySelectorAll('.contact-form-wrap input, .contact-form-wrap textarea').forEach(el => {
      if (!el.value.trim()) el.style.borderColor = '#e53935';
      else el.style.borderColor = '';
    });
    return;
  }
  fields.forEach(f => { const el = document.getElementById(f); if (el) el.value = ''; });
  if (phoneEl) phoneEl.value = '';
  document.querySelectorAll('.contact-form-wrap input, .contact-form-wrap textarea').forEach(el => { el.style.borderColor = ''; });
  showToast('Your message has been sent. We\'ll respond within 1 business day.');
}

function showToast(msg) {
  const t = document.getElementById('toast');
  const msgEl = document.getElementById('toastMsg');
  if (!t || !msgEl) return;
  msgEl.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 4000);
}

function openModal(type) {
  const content = modalContent[type];
  if (!content) return;
  const titleEl = document.getElementById('modal-title');
  const bodyEl = document.getElementById('modal-body');
  const overlay = document.getElementById('modal-overlay');
  if (!titleEl || !bodyEl || !overlay) return;
  titleEl.textContent = content.title;
  bodyEl.innerHTML = content.body;
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(force) {
  const overlay = document.getElementById('modal-overlay');
  if (!overlay) return;
  if (force === true || force?.target === overlay) {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }
}

const modalContent = {
  terms: {
    title: 'Terms & Conditions',
    body: `
      <h3>1. Acceptance of Terms</h3>
      <p>By accessing and using People's Development & Plantation services, you agree to be bound by these Terms and Conditions. If you do not agree, please discontinue use of our services immediately.</p>
      <h3>2. Loan Eligibility</h3>
      <p>All loan applications are subject to credit assessment, identity verification, and approval by our lending committee. We reserve the right to decline any application without providing specific reasons.</p>
      <h3>3. Interest Rates & Repayment</h3>
      <p>Interest rates are determined at the time of loan disbursement and are subject to regulatory guidelines. Repayment schedules must be adhered to as agreed in the loan contract.</p>
      <h3>4. Default & Penalties</h3>
      <p>Failure to repay within the agreed schedule may result in late fees, reporting to credit bureaus, and legal recovery proceedings. Borrowers are encouraged to contact us early if facing repayment difficulties.</p>
      <h3>5. Privacy</h3>
      <p>Personal information provided during the application process is handled in accordance with our Privacy Policy and applicable data protection legislation.</p>
      <h3>6. Amendments</h3>
      <p>People's Development & Plantation reserves the right to amend these terms at any time. Continued use of services following notification constitutes acceptance of the revised terms.</p>
    `
  },
  privacy: {
    title: 'Privacy Policy',
    body: `
      <h3>1. Information We Collect</h3>
      <p>We collect personal information including name, national identity number, contact details, financial records, and agricultural asset details for the purpose of loan assessment and service delivery.</p>
      <h3>2. How We Use Your Data</h3>
      <p>Information is used to process loan applications, communicate with borrowers, comply with legal obligations, and improve our services. We do not sell personal data to third parties.</p>
      <h3>3. Data Sharing</h3>
      <p>We may share information with credit bureaus, government regulatory bodies, and partner financial institutions as required by law or for loan processing purposes, with your consent where applicable.</p>
      <h3>4. Data Security</h3>
      <p>We implement industry-standard security measures to protect your data from unauthorized access, alteration, or disclosure. All digital records are encrypted and access-controlled.</p>
      <h3>5. Your Rights</h3>
      <p>You have the right to access, correct, or request deletion of your personal information, subject to legal retention requirements. Contact our data protection officer at privacy@pdplantation.lk.</p>
      <h3>6. Cookies</h3>
      <p>Our website uses functional cookies to enhance your browsing experience. You may disable cookies through your browser settings, though this may affect certain features.</p>
      <h3>7. Contact</h3>
      <p>For privacy-related inquiries, please write to us at No. 42, Galle Road, Colombo 03, or email privacy@pdplantation.lk.</p>
    `
  }
};

function toggleMenu() {
  const hb = document.getElementById('hamburger');
  const mm = document.getElementById('mobileMenu');
  if (!hb || !mm) return;
  hb.classList.toggle('open');
  mm.classList.toggle('open');
}

document.addEventListener('DOMContentLoaded', () => {
  setNavActive();
  handleNavbarScroll();
  initScrollReveal();

  const starPicker = document.getElementById('starPicker');
  if (starPicker) {
    starPicker.addEventListener('mouseover', e => {
      if (!e.target.dataset.val) return;
      const v = +e.target.dataset.val;
      document.querySelectorAll('#starPicker i').forEach((s,i) => {
        s.classList.toggle('hover', i < v);
      });
    });
    starPicker.addEventListener('mouseleave', () => {
      document.querySelectorAll('#starPicker i').forEach((s,i) => {
        s.classList.remove('hover');
        s.classList.toggle('active', i < selectedStars);
      });
    });
    starPicker.addEventListener('click', e => {
      if (!e.target.dataset.val) return;
      selectedStars = +e.target.dataset.val;
      document.querySelectorAll('#starPicker i').forEach((s,i) => s.classList.toggle('active', i < selectedStars));
    });
  }

  const submitReviewBtn = document.getElementById('submitReview');
  if (submitReviewBtn) {
    submitReviewBtn.addEventListener('click', () => {
      const name = document.getElementById('rev-name').value.trim();
      const comment = document.getElementById('rev-comment').value.trim();
      if (!name || !comment || !selectedStars) {
        shakeForm();
        return;
      }
      submitReviewBtn.classList.add('submitting');
      submitReviewBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>&nbsp; Sending…';
      setTimeout(() => {
        const review = {
          name,
          rating: selectedStars,
          comment,
          date: new Date().toISOString().split('T')[0],
          approved: false
        };
        allReviews.push(review);
        localStorage.setItem(REVIEWS_KEY, JSON.stringify(allReviews));
        document.getElementById('rev-name').value = '';
        document.getElementById('rev-comment').value = '';
        selectedStars = 0;
        document.querySelectorAll('#starPicker i').forEach(s => s.classList.remove('active'));
        submitReviewBtn.classList.remove('submitting');
        submitReviewBtn.innerHTML = '<i class="fas fa-paper-plane"></i>&nbsp; Share Your Experience';
        showToast('Thank you for your feedback!');
      }, 1200);
    });
  }

  if (document.getElementById('reviewsList')) renderReviews();
  if (document.getElementById('galleryGrid')) buildGallery();

  const lightbox = document.getElementById('lightbox');
  if (lightbox) {
    lightbox.addEventListener('click', e => {
      if (e.target === lightbox) closeLightbox();
    });
  }
});

let selectedStars = 0;

function shakeForm() {
  const wrap = document.querySelector('.review-form-wrap');
  if (!wrap) return;
  wrap.style.animation = 'none';
  wrap.offsetHeight;
  wrap.style.animation = 'shake .4s ease';
}
