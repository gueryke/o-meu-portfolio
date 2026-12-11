document.addEventListener('DOMContentLoaded', () => {
      // Envio real do formulário de contato via Web3Forms (AJAX)
  const contactForm = document.getElementById('portfolio-contact-form');
  const contactStatus = document.getElementById('contact-form-status');
  const submitBtn = document.getElementById('contact-submit-btn');

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!contactStatus || !submitBtn) return;

      const originalBtnText = submitBtn.textContent;
      submitBtn.textContent = 'Enviando...';
      submitBtn.disabled = true;
      contactStatus.textContent = '';

      const formData = new FormData(contactForm);
      const object = Object.fromEntries(formData);
      const json = JSON.stringify(object);

      try {
        const response = await fetch('https://web3forms.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: json
        });

        const result = await response.json();
        if (response.status === 200) {
          contactStatus.style.color = '#00ff88';
          contactStatus.textContent = 'Mensagem enviada com sucesso! Responderei em breve.';
          contactForm.reset();
        } else {
          contactStatus.style.color = '#ff4d4d';
          contactStatus.textContent = result.message || 'Erro ao enviar. Tente novamente.';
        }
      } catch (error) {
        contactStatus.style.color = '#ff4d4d';
        contactStatus.textContent = 'Falha na conexão. Verifique sua internet e tente novamente.';
      } finally {
        submitBtn.textContent = originalBtnText;
        submitBtn.disabled = false;
      }
    });
  }

  const grid = document.querySelector('.portfolio-parallax-grid');
  const glow = document.querySelector('.portfolio-parallax-glow');
  const pCursor = document.getElementById('portfolio-cursor');
  const cttCard = document.querySelector('.project-card-ctt');

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let cursorX = mouseX;
  let cursorY = mouseY;

  let mouseNormX = 0;
  let mouseNormY = 0;
  let scrollY = window.scrollY;

  let isOverDepthZone = false;
  let isOverCttCard = false;
  let lastTrailTime = 0;

  // Seções que possuem o fundo parallax visível (profundidade)
  const depthSections = document.querySelectorAll('#home, #habilidades, #experiencia');

  function updateParallax() {
    if (grid) {
      const gx = -mouseNormX * 26;
      const gy = -mouseNormY * 26 - (scrollY * 0.08) % 48;
      grid.style.transform = `translate3d(${gx}px, ${gy}px, 0)`;
    }
    if (glow) {
      const lx = mouseNormX * 48;
      const ly = mouseNormY * 48;
      glow.style.transform = `translate3d(${lx}px, ${ly}px, 0)`;
    }
  }

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    mouseNormX = (e.clientX / window.innerWidth) - 0.5;
    mouseNormY = (e.clientY / window.innerHeight) - 0.5;
    updateParallax();

    // Verifica se o cursor está passando sobre uma área com profundidade parallax
    let overDepth = false;
    depthSections.forEach((sec) => {
      const rect = sec.getBoundingClientRect();
      if (mouseY >= rect.top && mouseY <= rect.bottom) {
        overDepth = true;
      }
    });
    isOverDepthZone = overDepth;
  });

  window.addEventListener('scroll', () => {
    scrollY = window.scrollY;
    updateParallax();
  }, { passive: true });

  // Detecta hover exclusivo no card do Click The Target!
  if (cttCard) {
    cttCard.addEventListener('mouseenter', () => {
      isOverCttCard = true;
    });
    cttCard.addEventListener('mouseleave', () => {
      isOverCttCard = false;
    });
  }

  // Loop de física do cursor (1.5x mais lento + rastro Sandevistan nas zonas parallax)
  function animatePortfolioCursor() {
    if (pCursor) {
      pCursor.classList.remove('mode-sandevistan', 'mode-target');

      let lerp = 1.0;

      if (isOverCttCard) {
        pCursor.classList.add('mode-target');
        lerp = 0.85;
      } else if (isOverDepthZone) {
        pCursor.classList.add('mode-sandevistan');
        // 1.5x mais lento / pesado com inércia suave estilo Sandevistan
        lerp = 0.16;
      }

      const dx = mouseX - cursorX;
      const dy = mouseY - cursorY;
      cursorX += dx * lerp;
      cursorY += dy * lerp;

      pCursor.style.left = `${cursorX}px`;
      pCursor.style.top = `${cursorY}px`;

      // Rastro seccionado Cyberpunk no modo Sandevistan
      const dist = Math.hypot(dx, dy);
      const now = Date.now();
      if (isOverDepthZone && !isOverCttCard && dist > 1.8 && now - lastTrailTime > 30) {
        lastTrailTime = now;
        const ghost = document.createElement('div');
        ghost.className = 'p-sandevistan-ghost';
        ghost.style.left = `${cursorX}px`;
        ghost.style.top = `${cursorY}px`;
        document.body.appendChild(ghost);
        setTimeout(() => ghost.remove(), 380);
      }
    }

    requestAnimationFrame(animatePortfolioCursor);
  }
  requestAnimationFrame(animatePortfolioCursor);

  // Faíscas saindo do cursor ao clicar
  function spawnCursorSparks(x, y, isCyan) {
    const colors = isCyan
      ? ['#00f0ff', '#80f8ff', '#ffffff']
      : ['#ff1e2d', '#ffd700', '#ff8800', '#ffffff'];

    for (let i = 0; i < 12; i++) {
      const spark = document.createElement('div');
      spark.className = 'cursor-click-spark';
      spark.style.left = `${x}px`;
      spark.style.top = `${y}px`;
      spark.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      spark.style.boxShadow = `0 0 6px ${spark.style.backgroundColor}`;

      const angle = Math.random() * Math.PI * 2;
      const distance = 22 + Math.random() * 48;
      spark.style.setProperty('--dx', `${Math.cos(angle) * distance}px`);
      spark.style.setProperty('--dy', `${Math.sin(angle) * distance}px`);

      document.body.appendChild(spark);
      setTimeout(() => spark.remove(), 450);
    }
  }

  // Efeito holofote + inclinação 3D + onda de clique nos cards
  const cards = document.querySelectorAll(
    '.about-card, .skill-group, .project-card, .timeline-card, .contact-link-card'
  );

  cards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);

      const rotateX = ((y / rect.height) - 0.5) * -6;
      const rotateY = ((x / rect.width) - 0.5) * 6;
      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });

    card.addEventListener('mousedown', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const ripple = document.createElement('div');
      ripple.className = 'card-click-ripple';
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
      card.appendChild(ripple);
      setTimeout(() => ripple.remove(), 650);

      spawnCursorSparks(cursorX, cursorY, isOverDepthZone && !isOverCttCard);
    });
  });

  // Efeito magnético nos botões
  const buttons = document.querySelectorAll('.btn');

  buttons.forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const offsetX = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
      const offsetY = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
      btn.style.transform = `translate(${offsetX}px, ${offsetY}px) scale(1.03)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
});
