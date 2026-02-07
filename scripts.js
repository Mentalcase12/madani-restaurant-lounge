document.addEventListener('DOMContentLoaded', function(){
  // Mobile nav toggle
  const navToggle = document.querySelector('.nav-toggle');
  const siteNav = document.querySelector('.site-nav');
  navToggle && navToggle.addEventListener('click', ()=>{
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    siteNav.classList.toggle('open');
  });

  // Fade-in on scroll
  const observer = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.classList.add('in-view');
        observer.unobserve(e.target);
      }
    });
  },{threshold:0.12});
  document.querySelectorAll('.fade-in').forEach(el=>observer.observe(el));

});

function handleReservation(evt){
  evt.preventDefault();
  const form = evt.target;
  const date = form.querySelector('#res-date').value;
  const time = form.querySelector('#res-time').value;
  const guests = form.querySelector('#res-guests').value;
  if(!date || !time || !guests){
    alert('Please complete all reservation fields.');
    return false;
  }
  const selected = new Date(date + 'T' + time);
  const now = new Date();
  if(selected < now){
    alert('Please select a future date and time.');
    return false;
  }
  // For prototype: show confirmation and reset
  alert(`Reservation requested:\nDate: ${date}\nTime: ${time}\nGuests: ${guests}\n\nOur team will confirm via phone or Instagram.`);
  form.reset();
  return false;
}

// Smooth scrolling for internal links (enhanced UX)
document.addEventListener('click', function(e){
  const a = e.target.closest('a[href^="#"]');
  if(!a) return;
  const href = a.getAttribute('href');
  if(href === '#' || href === '#!') return;
  const target = document.querySelector(href);
  if(target){
    e.preventDefault();
    target.scrollIntoView({behavior:'smooth', block:'start'});
    // close mobile nav if open
    const nav = document.querySelector('.site-nav');
    if(nav && nav.classList.contains('open')) nav.classList.remove('open');
  }
});

// Simple lightbox for gallery images
(function(){
  const galleryImages = document.querySelectorAll('.gallery .g-item img');
  if(!galleryImages.length) return;

  const lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.innerHTML = '<button class="close" aria-label="Close">✕</button><img alt="Gallery image" src=""/>';
  document.body.appendChild(lightbox);
  const lbImg = lightbox.querySelector('img');
  const closeBtn = lightbox.querySelector('.close');

  function open(src, alt){
    lbImg.src = src;
    lbImg.alt = alt || 'Image';
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function close(){
    lightbox.classList.remove('open');
    lbImg.src = '';
    document.body.style.overflow = '';
  }

  galleryImages.forEach(img=>{
    img.style.cursor = 'zoom-in';
    img.addEventListener('click', ()=>open(img.src, img.alt));
  });

  closeBtn.addEventListener('click', close);
  lightbox.addEventListener('click', (e)=>{ if(e.target === lightbox) close(); });
  document.addEventListener('keydown', (e)=>{ if(e.key === 'Escape') close(); });
})();
