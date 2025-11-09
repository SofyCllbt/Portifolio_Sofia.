// Tema claro/escuro com persistência
const body = document.body;
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
  body.classList.add('dark');
}

// Ícones: sabre de luz azul (tema claro) e vermelho (tema escuro)
const blueSabre = `
  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="3" y="10" width="6" height="4" rx="1" fill="#8b8b8b" />
    <rect x="9" y="11" width="12" height="2" rx="1" fill="#37b4ff" />
    <circle cx="5" cy="12" r="1" fill="#222" />
  </svg>`;
const redSabre = `
  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="3" y="10" width="6" height="4" rx="1" fill="#8b8b8b" />
    <rect x="9" y="11" width="12" height="2" rx="1" fill="#ff3b3b" />
    <circle cx="5" cy="12" r="1" fill="#222" />
  </svg>`;

function setThemeIcon() {
  if (!themeToggle) return;
  const isDark = body.classList.contains('dark');
  themeToggle.innerHTML = isDark ? redSabre : blueSabre;
  themeToggle.setAttribute('aria-label', isDark ? 'Alternar para tema claro' : 'Alternar para tema escuro');
}

if (themeToggle) {
  setThemeIcon();
  themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark');
    const isDark = body.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    setThemeIcon();
  });
}

// Atualizar ano do rodapé
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Modal genérico (Currículo e detalhes)
const resumeModal = document.getElementById('resumeModal');
const openResumeBtn = document.getElementById('openResume');
function openModal() { resumeModal?.classList.add('show'); resumeModal?.setAttribute('aria-hidden', 'false'); }
function closeModal() { resumeModal?.classList.remove('show'); resumeModal?.setAttribute('aria-hidden', 'true'); }
resumeModal?.addEventListener('click', (e) => { if (e.target instanceof HTMLElement && e.target.dataset.close === 'true') closeModal(); });
openResumeBtn?.addEventListener('click', openModal);

// Abrir modal ao clicar em cards de projeto
document.querySelectorAll('.open-card').forEach(btn => {
  btn.addEventListener('click', (e) => {
    const card = (e.currentTarget)?.closest('.card');
    const title = card?.querySelector('h3')?.textContent || 'Projeto';
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    if (modalTitle) modalTitle.textContent = title;
    if (modalBody) modalBody.textContent = 'Descrição breve do ' + title + ' com tecnologias e link.';
    openModal();
  });
});

// Typewriter na Home
const tw = document.querySelector('.typewriter');
if (tw) {
  const full = tw.dataset.text || tw.textContent || '';
  tw.textContent = '';
  let i = 0;
  const typer = () => {
    if (i <= full.length) { tw.textContent = full.slice(0, i++); setTimeout(typer, 80); }
  };
  typer();
}

// Reveal on scroll (IntersectionObserver)
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('visible'); });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Parallax suave no hero
const hero = document.querySelector('.hero');
window.addEventListener('scroll', () => {
  if (!hero) return;
  const offset = window.scrollY * 0.15;
  hero.style.backgroundPosition = `center ${offset}px`;
});

// Formulário com máscaras e validação
 function tel1 () {
            let tel_form = document.getElementById("tel").value 
            if (tel_form [0]!= "(") {
                 if(tel_form[0]!=undefined) {
            document.getElementById("tel").value="("+tel_form[0];
                 }
           
                }
            if (tel_form[3]!=")")
            {
                if (tel_form[3]!=undefined)
                {
                    document.getElementById("tel").value=tel_form.slice(0,3)+")"+tel_form[3];
                }
            }
            if (tel_form[4]!=" ")
            {
                if (tel_form[4]!=undefined)
                {
                    document.getElementById("tel").value=tel_form.slice(0,4)+" "+tel_form[4];
                }
            }
             if (tel_form[6]!=" ")
            {
                if (tel_form[6]!=undefined)
                {
                    document.getElementById("tel").value=tel_form.slice(0,6)+" "+tel_form[6];
                }
            }
             if (tel_form[11]!="-")
            {
                if (tel_form[11]!=undefined)
                {
                    document.getElementById("tel").value=tel_form.slice(0,11)+"-"+tel_form[11];
                }
            }


        
        }
