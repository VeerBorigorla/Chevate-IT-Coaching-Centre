// Util: current year
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile nav
const navToggle = document.getElementById('navToggle');
const menu = document.getElementById('menu');
navToggle?.addEventListener('click', () => {
  const expanded = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', String(!expanded));
  menu.classList.toggle('show');
});

// IntersectionObserver for reveal
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);}
  });
},{ threshold: .1 });
revealEls.forEach(el=>io.observe(el));

// Lightweight tilt effect
document.querySelectorAll('[data-tilt]').forEach(card =>{
  let rAF;
  function onMove(e){
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width/2;
    const cy = rect.top + rect.height/2;
    const dx = (e.clientX - cx)/rect.width;
    const dy = (e.clientY - cy)/rect.height;
    cancelAnimationFrame(rAF);
    rAF = requestAnimationFrame(()=>{
      card.style.transform = `rotateX(${(-dy*6).toFixed(2)}deg) rotateY(${(dx*8).toFixed(2)}deg)`;
    });
  }
  function reset(){ card.style.transform = 'rotateX(0deg) rotateY(0deg)'; }
  card.addEventListener('mousemove', onMove);
  card.addEventListener('mouseleave', reset);
});

// Fake form submission (demo only)
function submitForm(e){
  e.preventDefault();
  const note = document.getElementById('form-note');
  note.textContent = 'Thanks! We will email your orientation invite within 24 hours.';
  e.target.reset();
  return false;
}
