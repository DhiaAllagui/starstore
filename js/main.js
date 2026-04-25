function setCW(el,name){
  document.querySelectorAll('.color-dot').forEach(d=>d.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('cwName').textContent=name;
}
function setSz(el){
  if(el.classList.contains('out'))return;
  document.querySelectorAll('.sz').forEach(b=>b.classList.remove('active'));
  el.classList.add('active');
}
// Mobile Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
const body = document.body;

if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
  });
}

// Close menu when a link is clicked
document.querySelectorAll('.menu-link').forEach(link => {
  link.addEventListener('click', () => {
    menuToggle.classList.remove('active');
    mobileMenu.classList.remove('active');
    body.style.overflow = '';
  });
});

// Sticky header styling on scroll
const hdr=document.getElementById('hdr');
window.addEventListener('scroll',()=>{
  if (window.scrollY > 50) {
    hdr.style.background = 'rgba(10,10,10,0.95)';
    hdr.style.height = '70px';
  } else {
    hdr.style.background = 'rgba(10,10,10,0.8)';
    hdr.style.height = '80px';
  }
});
// Custom cursor
const cur=document.getElementById('cur'),ring=document.getElementById('curRing');
document.addEventListener('mousemove',e=>{
  cur.style.left=e.clientX+'px';cur.style.top=e.clientY+'px';
  ring.style.left=e.clientX+'px';ring.style.top=e.clientY+'px';
});
document.querySelectorAll('a,button,.color-dot,.sz,input').forEach(el=>{
  el.addEventListener('mouseenter',()=>{
    ring.style.width='54px';ring.style.height='54px';ring.style.borderColor='rgba(255,255,255,0.6)';
    cur.style.background='var(--white)';
  });
  el.addEventListener('mouseleave',()=>{
    ring.style.width='36px';ring.style.height='36px';ring.style.borderColor='rgba(255,255,255,0.3)';
    cur.style.background='var(--white)';
  });
});

// Intersection Observer for scroll animations
const observerOptions = {
  threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
    }
  });
}, observerOptions);

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ── ORDER MODAL LOGIC ──
const orderModal = document.getElementById('orderModal');
const orderBtnTrigger = document.getElementById('orderBtnTrigger');
const closeModal = document.getElementById('closeModal');
const orderForm = document.getElementById('orderForm');

if (orderBtnTrigger) {
  orderBtnTrigger.addEventListener('click', () => {
    orderModal.classList.add('active');
    body.style.overflow = 'hidden';
  });
}

if (closeModal) {
  closeModal.addEventListener('click', () => {
    orderModal.classList.remove('active');
    body.style.overflow = '';
  });
}

// Close on outside click
window.addEventListener('click', (e) => {
  if (e.target === orderModal) {
    orderModal.classList.remove('active');
    body.style.overflow = '';
  }
});

if (orderForm) {
  orderForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Collect Customer Info
    const fName = document.getElementById('firstName').value;
    const lName = document.getElementById('lastName').value;
    const phone = document.getElementById('phone').value;
    const addr = document.getElementById('address').value;
    const mail = document.getElementById('email').value;

    // Collect Product Details
    const color = document.getElementById('cwName').textContent;
    const sizeEl = document.querySelector('.sz.active');
    const size = sizeEl ? sizeEl.textContent : 'Non spécifiée';

    // Format WhatsApp Message
    const msg = `*NOUVELLE COMMANDE - STAR STORE*\n\n` +
                `*DÉTAILS DU PRODUIT*\n` +
                `--------------------------\n` +
                `MODÈLE : Sélection Premium Star Store\n` +
                `COLORIS : ${color}\n` +
                `TAILLE : ${size}\n\n` +
                `*INFOS CLIENT*\n` +
                `--------------------------\n` +
                `NOM : ${fName.toUpperCase()} ${lName.toUpperCase()}\n` +
                `TÉL : ${phone}\n` +
                `ADRESSE : ${addr}\n` +
                `EMAIL : ${mail}\n\n` +
                `--------------------------\n` +
                `*Merci de confirmer ma commande !*`;

    const encodedMsg = encodeURIComponent(msg);
    const waURL = `https://wa.me/21658674386?text=${encodedMsg}`;

    // Redirect to WhatsApp
    window.open(waURL, '_blank');
    
    // Close modal
    orderModal.classList.remove('active');
    body.style.overflow = '';
  });
}
