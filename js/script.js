// =========================================
// 1. CONFIGURACIÓN GENERAL
// =========================================

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

const header = document.querySelector(".site-header");

// =========================================
// 2. MENÚ RESPONSIVE
// =========================================

const navbarToggler = document.querySelector(".navbar-toggler");
const mainNavbar = document.getElementById("mainNavbar");

if (navbarToggler && mainNavbar) {
  const closeNav = () => {
    mainNavbar.classList.remove("show");
    navbarToggler.setAttribute("aria-expanded", "false");
  };

  navbarToggler.addEventListener("click", () => {
    const isOpen = mainNavbar.classList.toggle("show");
    navbarToggler.setAttribute("aria-expanded", String(isOpen));
  });

  mainNavbar.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeNav);
  });

  document.addEventListener("click", (event) => {
    if (
      mainNavbar.classList.contains("show") &&
      !mainNavbar.contains(event.target) &&
      !navbarToggler.contains(event.target)
    ) {
      closeNav();
    }
  });
}

// =========================================
// 3. NAVEGACIÓN ACTIVA AL SCROLLEAR
// =========================================

const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".site-header .nav-link");

if (sections.length && navItems.length) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const currentId = entry.target.id;
        navItems.forEach((link) => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${currentId}`,
          );
        });
      });
    },
    { rootMargin: "-25% 0px -60% 0px" },
  );

  sections.forEach((section) => navObserver.observe(section));
}

// =========================================
// 4. NUESTRO SISTEMA (TABS + CARRUSEL + DIALOG)
// =========================================

const ROLES_DATA = {
  mozos: {
    roleTitle: "ROL: Mozos",
    iconClass: "bi-person-badge",
    description:
      "Tomá pedidos desde una tablet en segundos, asigná consumos individuales a la pulsera NFC de cada comensal y visualizá el estado de tus mesas en tiempo real.",
    highlights: [
      "Toma de pedidos rápida sin errores de escritura",
      "Asociación directa a pulsera NFC por cliente",
      "Alertas instantáneas cuando un plato está listo",
    ],
    slides: [
      {
        title: "Vista de Salón y Mesas",
        caption:
          "Visualizá mesas libres, ocupadas y pedidos en tiempo real desde la tablet.",
        image: "img/system/mozo1.png",
      },
      {
        title: "Toma de Pedidos y Pulsera NFC",
        caption:
          "Cargá platos al instante y asocialos a la pulsera NFC de cada cliente.",
        image: "img/system/mozo2.png",
      },
    ],
  },
  cocinero: {
    roleTitle: "ROL: Cocinero",
    iconClass: "bi-fire",
    description:
      "Recibí comandas digitales organizadas por orden de llegada y prioridad. Olvidate de los tickets de papel ilegibles y notificá al mozo apenas el plato sale.",
    highlights: [
      "Pantalla KDS ordenada por tiempos de espera",
      "Detalle claro de alergias y modificaciones",
      "Notificación automática al salón al marcar listo",
    ],
    slides: [
      {
        title: "Tablero de Comandas en Cocina",
        caption:
          "Cada pedido aparece ordenado por mesa, horario y estado de preparación.",
        image: "img/system/Cocina1.png",
      },
      {
        title: "Control de Preparación y Entrega",
        caption:
          "Marcá platos como listos para avisar al mozo de forma inmediata.",
        image: "img/system/cocina2.png",
      },
    ],
  },
  cajero: {
    roleTitle: "ROL: Cajero",
    iconClass: "bi-credit-card",
    description:
      "Cobrá mesas grupales en segundos leyendo la pulsera NFC de cada persona o unificando consumos. Cierre de caja transparente y sin cuentas manuales.",
    highlights: [
      "Lectura instantánea de consumos por pulsera NFC",
      "División automática o pago grupal flexible",
      "Arqueo de caja y medios de pago centralizados",
    ],
    slides: [
      {
        title: "Cobro Express por Pulsera NFC",
        caption:
          "Consultá y cobrá el consumo exacto asociado a cada pulsera en segundos.",
        image: "img/system/caja1.png",
      },
      {
        title: "Gestión de Caja y Cuentas",
        caption:
          "Dividí o unificá cuentas de mesas grupales sin cálculos manuales.",
        image: "img/system/caja2.png",
      },
    ],
  },
  dueno: {
    roleTitle: "ROL: Dueño",
    iconClass: "bi-bar-chart-line",
    description:
      "Supervisá tu restaurante desde cualquier lugar con métricas en vivo, historial de movimientos, platos más vendidos y rendimiento por turno y mozo.",
    highlights: [
      "Dashboard de ventas y ticket promedio en tiempo real",
      "Auditoría completa de cada movimiento operativo",
      "Reportes por horario pico, rotación y productos",
    ],
    slides: [
      {
        title: "Panel de Administración y Métricas",
        caption:
          "Monitoreá ventas, mesas activas y rendimiento operativo en tiempo real.",
        image: "img/system/admin1.png",
      },
      {
        title: "Control Operativo y Reportes",
        caption:
          "Seguimiento detallado de movimientos, productos y gestión del local.",
        image: "img/system/admin2.png",
      },
    ],
  },
};

const systemTabs = document.querySelectorAll(".system-tab");
const systemRolePill = document.getElementById("system-role-pill");
const systemRoleTitle = document.getElementById("system-role-title");
const systemRoleDesc = document.getElementById("system-role-desc");
const systemHighlights = document.getElementById("system-highlights");
const systemCarouselCard = document.getElementById("system-carousel-card");
const systemSlideTrigger = document.getElementById("system-slide-trigger");
const systemSlideImg = document.getElementById("system-slide-img");
const systemSlideTitle = document.getElementById("system-slide-title");
const systemSlideCaption = document.getElementById("system-slide-caption");
const systemDots = document.getElementById("system-dots");
const systemPrevBtn = document.getElementById("system-prev-btn");
const systemNextBtn = document.getElementById("system-next-btn");

const systemLightboxEl = document.getElementById("system-lightbox");
const lightboxCloseBtn = document.getElementById("lightbox-close");
const lightboxTitle = document.getElementById("lightbox-title");
const lightboxDesc = document.getElementById("lightbox-desc");
const lightboxMedia = document.getElementById("lightbox-media");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCounter = document.getElementById("lightbox-counter");
const lightboxZoomBtn = document.getElementById("lightbox-zoom");
const lightboxPrevBtn = document.getElementById("lightbox-prev");
const lightboxNextBtn = document.getElementById("lightbox-next");

if (systemTabs.length && systemSlideImg) {
  let activeRoleKey = "mozos";
  let currentSlideIndex = 0;
  let isCarouselPaused = false;
  let isLightboxOpen = false;
  let isLightboxZoomed = false;

  const getActiveRole = () => ROLES_DATA[activeRoleKey];

  const setLightboxZoom = (zoomed) => {
    isLightboxZoomed = zoomed;
    lightboxMedia?.classList.toggle("is-zoomed", zoomed);
    if (lightboxMedia) {
      lightboxMedia.scrollLeft = 0;
      lightboxMedia.scrollTop = 0;
    }
    if (lightboxZoomBtn) {
      lightboxZoomBtn.setAttribute("aria-pressed", String(zoomed));
      lightboxZoomBtn.innerHTML = zoomed
        ? '<i class="bi bi-zoom-out" aria-hidden="true"></i><span>Ajustar</span>'
        : '<i class="bi bi-zoom-in" aria-hidden="true"></i><span>Ampliar</span>';
    }
  };

  const syncLightbox = () => {
    if (!isLightboxOpen) return;
    const role = getActiveRole();
    const slide = role.slides[currentSlideIndex];
    setLightboxZoom(false);
    lightboxTitle.textContent = slide.title;
    lightboxDesc.textContent = `${role.roleTitle} — ${slide.caption}`;
    lightboxImg.src = slide.image;
    lightboxImg.alt = slide.title;
    lightboxCounter.textContent = `Imagen ${currentSlideIndex + 1} de ${role.slides.length}`;
  };

  const renderSlide = () => {
    const role = getActiveRole();
    const slide = role.slides[currentSlideIndex];
    if (!slide) return;

    systemSlideImg.src = slide.image;
    systemSlideImg.alt = slide.title;
    systemSlideTitle.textContent = slide.title;
    systemSlideCaption.textContent = slide.caption;
    systemSlideTrigger?.setAttribute(
      "aria-label",
      `Ampliar imagen: ${slide.title}`,
    );

    if (systemDots) {
      systemDots.innerHTML = "";
      role.slides.forEach((_, idx) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = `system-dot${idx === currentSlideIndex ? " is-active" : ""}`;
        dot.setAttribute("aria-label", `Ir a imagen ${idx + 1}`);
        dot.addEventListener("click", () => {
          currentSlideIndex = idx;
          renderSlide();
          syncLightbox();
        });
        systemDots.appendChild(dot);
      });
    }
  };

  const renderRole = (roleKey) => {
    activeRoleKey = roleKey;
    currentSlideIndex = 0;
    const role = getActiveRole();

    systemTabs.forEach((tab) => {
      const selected = tab.dataset.role === roleKey;
      tab.classList.toggle("is-active", selected);
      tab.setAttribute("aria-selected", String(selected));
    });

    if (systemRolePill) {
      systemRolePill.innerHTML = `<i class="bi ${role.iconClass}" aria-hidden="true"></i><span>${role.roleTitle}</span>`;
    }
    if (systemRoleTitle) systemRoleTitle.textContent = role.roleTitle;
    if (systemRoleDesc) systemRoleDesc.textContent = role.description;

    if (systemHighlights) {
      systemHighlights.innerHTML = role.highlights
        .map(
          (item) =>
            `<li class="d-flex align-items-start gap-2"><i class="bi bi-check-circle-fill text-wine mt-1" aria-hidden="true"></i><span>${item}</span></li>`,
        )
        .join("");
    }

    renderSlide();
  };

  const stepSlide = (delta) => {
    const total = getActiveRole().slides.length;
    currentSlideIndex = (currentSlideIndex + delta + total) % total;
    renderSlide();
    syncLightbox();
  };

  systemTabs.forEach((tab) => {
    tab.addEventListener("click", () => renderRole(tab.dataset.role));
  });

  systemPrevBtn?.addEventListener("click", () => stepSlide(-1));
  systemNextBtn?.addEventListener("click", () => stepSlide(1));

  const openLightbox = () => {
    if (!systemLightboxEl) return;
    isLightboxOpen = true;
    syncLightbox();
    if (!systemLightboxEl.open) {
      systemLightboxEl.showModal();
    }
  };

  const closeLightbox = () => {
    setLightboxZoom(false);
    if (systemLightboxEl?.open) {
      systemLightboxEl.close();
    }
    isLightboxOpen = false;
  };

  systemSlideTrigger?.addEventListener("click", openLightbox);
  systemSlideTrigger?.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openLightbox();
    }
  });

  lightboxCloseBtn?.addEventListener("click", closeLightbox);
  systemLightboxEl?.addEventListener("click", (event) => {
    if (event.target === systemLightboxEl) closeLightbox();
  });
  systemLightboxEl?.addEventListener("close", () => {
    setLightboxZoom(false);
    isLightboxOpen = false;
  });

  lightboxZoomBtn?.addEventListener("click", () => {
    setLightboxZoom(!isLightboxZoomed);
  });
  lightboxImg?.addEventListener("click", () => {
    setLightboxZoom(!isLightboxZoomed);
  });

  lightboxPrevBtn?.addEventListener("click", () => stepSlide(-1));
  lightboxNextBtn?.addEventListener("click", () => stepSlide(1));

  document.addEventListener("keydown", (event) => {
    if (!isLightboxOpen) return;
    if (event.key === "ArrowLeft") stepSlide(-1);
    if (event.key === "ArrowRight") stepSlide(1);
  });

  systemCarouselCard?.addEventListener("mouseenter", () => {
    isCarouselPaused = true;
  });
  systemCarouselCard?.addEventListener("mouseleave", () => {
    isCarouselPaused = false;
  });

  if (!prefersReducedMotion) {
    setInterval(() => {
      if (!isCarouselPaused && !isLightboxOpen) {
        stepSlide(1);
      }
    }, 3200);
  }

  renderRole("mozos");
}

// =========================================
// 5. CARRUSEL INFINITO DE NUESTRO EQUIPO
// =========================================

const teamViewport = document.getElementById("team-viewport");
const teamTrack = document.getElementById("team-track");
const teamPrevBtn = document.getElementById("team-prev-btn");
const teamNextBtn = document.getElementById("team-next-btn");
const teamDots = document.getElementById("team-dots");

if (teamViewport && teamTrack) {
  const originalCards = Array.from(teamTrack.querySelectorAll(".team-card"));
  const totalReal = originalCards.length;
  const BUFFER = 5;

  if (totalReal > 0) {
    const headClones = originalCards.slice(-BUFFER).map((card) => {
      const clone = card.cloneNode(true);
      clone.setAttribute("aria-hidden", "true");
      clone.tabIndex = -1;
      return clone;
    });

    const tailClones = originalCards.slice(0, BUFFER).map((card) => {
      const clone = card.cloneNode(true);
      clone.setAttribute("aria-hidden", "true");
      clone.tabIndex = -1;
      return clone;
    });

    teamTrack.prepend(...headClones);
    teamTrack.append(...tailClones);
  }

  const allCards = Array.from(teamTrack.querySelectorAll(".team-card"));
  const teamCarouselWrap = teamViewport.parentElement;
  let activeIndex = 0;
  let trackCenterPos = BUFFER;
  let touchStartX = 0;
  let isTeamPaused = false;
  let snapTimeout = null;
  let teamAutoTimer = null;

  const resetTeamAutoplay = () => {
    if (prefersReducedMotion) return;
    clearInterval(teamAutoTimer);
    teamAutoTimer = setInterval(() => {
      if (!isTeamPaused) {
        moveTeam(1);
      }
    }, 2500);
  };

  const getVisibleCount = () => {
    if (window.innerWidth < 768) return 1;
    if (window.innerWidth < 992) return 3;
    return 5;
  };

  const renderTeamPosition = (animate = true) => {
    const visible = getVisibleCount();
    const half = Math.floor(visible / 2);
    const startPos = trackCenterPos - half;
    const endPos = startPos + visible - 1;

    const firstCard = allCards[0];
    const gap = parseFloat(getComputedStyle(teamTrack).gap) || 0;
    const cardWidth = firstCard ? firstCard.getBoundingClientRect().width : 0;
    const offset = startPos * (cardWidth + gap);

    if (!animate || prefersReducedMotion) {
      teamTrack.style.transition = "none";
      teamTrack.style.transform = `translateX(-${offset}px)`;
      void teamTrack.offsetWidth;
      teamTrack.style.transition = "";
    } else {
      teamTrack.style.transform = `translateX(-${offset}px)`;
    }

    allCards.forEach((card, idx) => {
      card.classList.remove("is-edge", "is-center");
      if (visible >= 3) {
        if (idx === startPos || idx === endPos) {
          card.classList.add("is-edge");
        } else if (idx === trackCenterPos) {
          card.classList.add("is-center");
        }
      } else if (idx === trackCenterPos) {
        card.classList.add("is-center");
      }
    });

    if (teamDots) {
      teamDots.innerHTML = "";
      for (let i = 0; i < totalReal; i++) {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = `team-dot${i === activeIndex ? " is-active" : ""}`;
        dot.setAttribute("aria-label", `Ver integrante ${i + 1} de ${totalReal}`);
        dot.addEventListener("click", () => {
          clearTimeout(snapTimeout);
          activeIndex = i;
          trackCenterPos = BUFFER + i;
          renderTeamPosition(true);
          resetTeamAutoplay();
        });
        teamDots.appendChild(dot);
      }
    }
  };

  const moveTeam = (delta) => {
    if (totalReal <= 1) return;
    clearTimeout(snapTimeout);

    activeIndex = (activeIndex + delta + totalReal) % totalReal;
    trackCenterPos += delta;
    renderTeamPosition(true);

    if (trackCenterPos < BUFFER || trackCenterPos >= BUFFER + totalReal) {
      snapTimeout = setTimeout(() => {
        trackCenterPos = BUFFER + activeIndex;
        renderTeamPosition(false);
      }, 460);
    }
  };

  teamPrevBtn?.addEventListener("click", () => {
    moveTeam(-1);
    resetTeamAutoplay();
  });
  teamNextBtn?.addEventListener("click", () => {
    moveTeam(1);
    resetTeamAutoplay();
  });

  (teamCarouselWrap || teamViewport).addEventListener("mouseenter", () => {
    isTeamPaused = true;
  });
  (teamCarouselWrap || teamViewport).addEventListener("mouseleave", () => {
    isTeamPaused = false;
  });
  (teamCarouselWrap || teamViewport).addEventListener("focusin", () => {
    isTeamPaused = true;
  });
  (teamCarouselWrap || teamViewport).addEventListener("focusout", () => {
    isTeamPaused = false;
  });

  teamViewport.addEventListener(
    "touchstart",
    (event) => {
      isTeamPaused = true;
      touchStartX = event.changedTouches[0].clientX;
    },
    { passive: true },
  );

  teamViewport.addEventListener(
    "touchend",
    (event) => {
      const diffX = event.changedTouches[0].clientX - touchStartX;
      if (Math.abs(diffX) > 40) {
        moveTeam(diffX < 0 ? 1 : -1);
      }
      isTeamPaused = false;
      resetTeamAutoplay();
    },
    { passive: true },
  );

  resetTeamAutoplay();

  window.addEventListener("resize", () => renderTeamPosition(false));
  renderTeamPosition(false);
}

// =========================================
// 7. AÑO AUTOMÁTICO DEL FOOTER
// =========================================

const currentYear = document.getElementById("current-year");
if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

// =========================================
// 8. SCROLL SUAVE PARA ANCLAS
// =========================================

document.addEventListener("click", (event) => {
  const link = event.target.closest('a[href^="#"]');
  const targetId = link?.getAttribute("href")?.slice(1);
  const target = targetId ? document.getElementById(targetId) : null;

  if (!target) return;

  event.preventDefault();
  history.pushState(null, "", `#${targetId}`);
  const headerOffset = header ? header.offsetHeight : 0;
  const targetY =
    target.getBoundingClientRect().top + window.scrollY - headerOffset;

  window.scrollTo({
    top: targetY,
    behavior: prefersReducedMotion ? "auto" : "smooth",
  });
});

// =========================================
// 9. APARICIÓN AL HACER SCROLL
// =========================================

const REVEAL_SELECTORS = [
  ".hero-text",
  ".hero-image",
  ".info-card",
  ".system-panel",
  ".team-carousel",
];

if (!prefersReducedMotion) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries
        .filter((entry) => entry.isIntersecting)
        .forEach((entry, index) => {
          entry.target.style.setProperty("--reveal-delay", `${index * 0.06}s`);
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        });
    },
    { threshold: 0.08, rootMargin: "0px 0px -5% 0px" },
  );

  document.querySelectorAll(REVEAL_SELECTORS.join(",")).forEach((element) => {
    element.classList.add("reveal");
    revealObserver.observe(element);
  });
}

// =========================================
// 10. EFECTO DEL HERO AL BAJAR
// =========================================

const hero = document.querySelector(".hero");
const heroContent = document.querySelector(".hero-content");

if (hero && heroContent && !prefersReducedMotion) {
  let heroProgress = 0;
  let heroUpdatePending = false;

  const updateHeroProgress = () => {
    heroUpdatePending = false;
    if (window.innerWidth < 768) {
      if (heroProgress !== 0) {
        heroProgress = 0;
        heroContent.style.setProperty("--hero-progress", "0");
      }
      return;
    }

    const progress = Math.min(window.scrollY / hero.offsetHeight, 1);
    if (progress === heroProgress) return;
    heroProgress = progress;
    heroContent.style.setProperty("--hero-progress", progress.toFixed(3));
  };

  window.addEventListener(
    "scroll",
    () => {
      if (heroUpdatePending) return;
      heroUpdatePending = true;
      requestAnimationFrame(updateHeroProgress);
    },
    { passive: true },
  );
}
