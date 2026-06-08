// Subway map interactivity: hover tooltips + click navigation.
// Stations with a data-href navigate; placeholder stations open the "em breve" modal.

(function () {
  const map = document.querySelector(".subway-map");
  if (!map) return;

  const lang = document.documentElement.lang || "pt";
  const t = {
    pt: {
      comingSoon: "Em breve",
      comingSoonDesc: "Esta estação ainda não foi publicada. Volte em breve.",
      sectionLabel: {
        introducao: "Introdução",
        parte: "Parte do programa",
        mapa: "Comunidade",
      },
    },
    en: {
      comingSoon: "Coming soon",
      comingSoonDesc:
        "This station has not been published yet. Check back soon.",
      sectionLabel: {
        introducao: "Introduction",
        parte: "Course part",
        mapa: "Community",
      },
    },
  }[lang === "en" ? "en" : "pt"];

  // ============ Tooltip ============
  const tooltip = document.createElement("div");
  tooltip.className = "tooltip";
  tooltip.setAttribute("role", "tooltip");
  document.body.appendChild(tooltip);

  function showTooltip(station, evt) {
    const title = station.dataset.title || "—";
    const desc = station.dataset.desc || "";
    const section = station.dataset.section || "parte";
    const sectionLabel = t.sectionLabel[section] || "";
    tooltip.innerHTML = `
      <div class="tt-track">${sectionLabel}</div>
      <div class="tt-title">${title}</div>
      ${desc ? `<div class="tt-desc">${desc}</div>` : ""}
    `;
    positionTooltip(evt);
    tooltip.classList.add("visible");
  }

  function positionTooltip(evt) {
    const pad = 14;
    let x = evt.clientX + pad;
    let y = evt.clientY + pad;
    const ttw = tooltip.offsetWidth;
    const tth = tooltip.offsetHeight;
    if (x + ttw + pad > window.innerWidth) x = evt.clientX - ttw - pad;
    if (y + tth + pad > window.innerHeight) y = evt.clientY - tth - pad;
    tooltip.style.left = x + "px";
    tooltip.style.top = y + "px";
  }

  function hideTooltip() {
    tooltip.classList.remove("visible");
  }

  // ============ Modal (for placeholder stations only) ============
  const modal = document.querySelector(".modal-backdrop");
  const modalTitle = modal?.querySelector(".modal h2");
  const modalTrack = modal?.querySelector(".modal-track");
  const modalDesc = modal?.querySelector(".modal-desc");
  const modalClose = modal?.querySelector(".modal-close");

  function openModal(station) {
    if (!modal) return;
    const title = station.dataset.title || "—";
    const desc = station.dataset.desc || "";
    const section = station.dataset.section || "parte";
    modalTitle.textContent = title;
    modalTrack.textContent = t.sectionLabel[section] || "";
    modalDesc.textContent = desc || t.comingSoonDesc;
    modal.classList.add("open");
    hideTooltip();
    document.addEventListener("keydown", onEsc);
  }

  function closeModal() {
    modal?.classList.remove("open");
    document.removeEventListener("keydown", onEsc);
  }

  function onEsc(e) {
    if (e.key === "Escape") closeModal();
  }

  modalClose?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  // ============ Bind stations ============
  map.querySelectorAll(".station").forEach((station) => {
    const href = station.dataset.href;
    station.addEventListener("mouseenter", (e) => showTooltip(station, e));
    station.addEventListener("mousemove", positionTooltip);
    station.addEventListener("mouseleave", hideTooltip);
    station.addEventListener("click", () => {
      if (href) {
        window.location.href = href;
      } else {
        openModal(station);
      }
    });
    station.setAttribute("tabindex", "0");
    station.setAttribute("role", "button");
    station.setAttribute("aria-label", station.dataset.title || "station");
    station.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        if (href) {
          window.location.href = href;
        } else {
          openModal(station);
        }
      }
    });
  });
})();
