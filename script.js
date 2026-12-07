// COLOQUE AQUI O SEU NÚMERO DE WHATSAPP (DDI + DDD + NÚMERO)
const WHATSAPP_NUMBER = "5586999999999";

document.addEventListener("DOMContentLoaded", () => {
  // 1. SELEÇÃO DE OPÇÕES NA TRIAGEM
  function setupOptionGroup(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const buttons = container.querySelectorAll(".option-btn");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
      });
    });
  }

  setupOptionGroup("goalOptions");
  setupOptionGroup("stageOptions");

  // 2. MODAL DE TRIAGEM
  const triageModal = document.getElementById("triageModal");
  const triageBackdrop = triageModal.querySelector(".modal-backdrop");
  const closeTriageBtn = triageModal.querySelector(".close-triage");
  const nameInput = document.getElementById("clientName");

  function openTriageModal(preselectedGoal = null) {
    if (preselectedGoal) {
      const goalButtons = document.querySelectorAll("#goalOptions .option-btn");
      goalButtons.forEach((opt) => {
        if (opt.getAttribute("data-value") === preselectedGoal) {
          opt.classList.add("active");
        } else {
          opt.classList.remove("active");
        }
      });
    }

    triageModal.classList.add("open");
    triageModal.setAttribute("aria-hidden", "false");
    setTimeout(() => nameInput.focus(), 150);
  }

  function closeTriageModal() {
    triageModal.classList.remove("open");
    triageModal.setAttribute("aria-hidden", "true");
  }

  document.querySelectorAll(".btn-open-triage").forEach((btn) => {
    btn.addEventListener("click", () => {
      const goal = btn.getAttribute("data-goal");
      openTriageModal(goal);
    });
  });

  closeTriageBtn.addEventListener("click", closeTriageModal);
  triageBackdrop.addEventListener("click", closeTriageModal);

  // 3. ENVIO DO FORMULÁRIO PARA O WHATSAPP
  const triageForm = document.getElementById("triageForm");
  if (triageForm) {
    triageForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const clientName = nameInput.value.trim();
      const selectedGoal = document.querySelector("#goalOptions .option-btn.active")?.getAttribute("data-value") || "Não especificado";
      const selectedStage = document.querySelector("#stageOptions .option-btn.active")?.getAttribute("data-value") || "Não especificado";

      const message =
        `Oi John! Tudo certo? Me chamo *${clientName}*.\n\n` +
        `• *Objetivo:* ${selectedGoal}\n` +
        `• *Momento atual:* ${selectedStage}\n\n` +
        `Vi seu portfólio e gostaria de conversar sobre um orçamento.`;

      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, "_blank");
      closeTriageModal();
    });
  }

  // 4. CONTROLE DE VÍDEO NOS CARDS (HOVER NO PC + TOQUE NO CELULAR)
  const isTouchDevice = () => window.matchMedia("(hover: none) and (pointer: coarse)").matches;
  const projectCards = document.querySelectorAll(".project-mockup");

  function stopAllCardVideos(exceptCard = null) {
    projectCards.forEach((c) => {
      if (c !== exceptCard) {
        c.classList.remove("is-playing");
        const v = c.querySelector(".mockup-video");
        if (v) {
          v.pause();
          v.currentTime = 0;
        }
      }
    });
  }

  projectCards.forEach((card) => {
    const video = card.querySelector(".mockup-video");
    if (!video) return;

    // Desktop: Hover inicia e sair pausa
    card.addEventListener("mouseenter", () => {
      if (isTouchDevice()) return;
      stopAllCardVideos(card);
      card.classList.add("is-playing");
      video.play().catch(() => {
        card.classList.remove("is-playing");
      });
    });

    card.addEventListener("mouseleave", () => {
      if (isTouchDevice()) return;
      card.classList.remove("is-playing");
      video.pause();
      video.currentTime = 0;
    });

    // Celular / Tablet (Touch): Clicar no card alterna play/pause ali mesmo
    card.addEventListener("click", () => {
      if (!isTouchDevice()) {
        // No PC, clicar no card também pode abrir a tela ampliada
        const imgSrc = card.getAttribute("data-img");
        const videoSrc = card.getAttribute("data-video");
        const title = card.getAttribute("data-title");
        openMediaModal(imgSrc, videoSrc, title);
        return;
      }

      if (card.classList.contains("is-playing")) {
        card.classList.remove("is-playing");
        video.pause();
      } else {
        stopAllCardVideos(card);
        card.classList.add("is-playing");
        video.play().catch(() => {
          // Se o vídeo ainda não existir na pasta, abre o print ampliado
          card.classList.remove("is-playing");
          openMediaModal(card.getAttribute("data-img"), null, card.getAttribute("data-title"));
        });
      }
    });
  });

  // 5. MODAL / LIGHTBOX PARA AMPLIAR TELA (BOTÃO "AMPLIAR TELA")
  const imageModal = document.getElementById("imageModal");
  const modalImg = document.getElementById("modalImg");
  const modalVideo = document.getElementById("modalVideo");
  const modalTitle = document.getElementById("modalTitle");
  const closeModalBtn = document.getElementById("closeModal");
  const imageBackdrop = imageModal.querySelector(".modal-backdrop");

  function openMediaModal(imgSrc, videoSrc, title) {
    stopAllCardVideos();
    modalTitle.textContent = title;

    if (videoSrc) {
      modalImg.style.display = "none";
      modalVideo.style.display = "block";
      modalVideo.src = videoSrc;
      modalVideo.play().catch(() => {
        // Fallback para imagem se o arquivo .mp4 ainda não estiver na pasta
        modalVideo.style.display = "none";
        modalImg.style.display = "block";
        modalImg.src = imgSrc;
      });
    } else {
      modalVideo.style.display = "none";
      modalImg.style.display = "block";
      modalImg.src = imgSrc;
    }

    imageModal.classList.add("open");
    imageModal.setAttribute("aria-hidden", "false");
  }

  function closeMediaModal() {
    imageModal.classList.remove("open");
    imageModal.setAttribute("aria-hidden", "true");
    modalImg.src = "";
    modalVideo.pause();
    modalVideo.removeAttribute("src");
    modalVideo.load();
  }

  document.querySelectorAll(".btn-zoom").forEach((btn) => {
    btn.addEventListener("click", () => {
      const imgSrc = btn.getAttribute("data-img");
      const videoSrc = btn.getAttribute("data-video");
      const title = btn.getAttribute("data-title");
      openMediaModal(imgSrc, videoSrc, title);
    });
  });

  closeModalBtn.addEventListener("click", closeMediaModal);
  imageBackdrop.addEventListener("click", closeMediaModal);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (triageModal.classList.contains("open")) closeTriageModal();
      if (imageModal.classList.contains("open")) closeMediaModal();
    }
  });

  // 6. ACCORDION DO FAQ
  document.querySelectorAll(".accordion-header").forEach((header) => {
    header.addEventListener("click", () => {
      const item = header.parentElement;
      const isOpen = item.classList.contains("open");

      document.querySelectorAll(".accordion-item").forEach((i) => {
        i.classList.remove("open");
        i.querySelector(".acc-icon").textContent = "+";
      });

      if (!isOpen) {
        item.classList.add("open");
        header.querySelector(".acc-icon").textContent = "−";
      }
    });
  });
});