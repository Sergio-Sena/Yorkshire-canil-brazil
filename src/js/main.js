"use strict";

// Mobile menu
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!expanded));
    nav.classList.toggle("active");
  });

  nav.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      nav.classList.remove("active");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
}

// Lead form → WhatsApp
const formLead = document.getElementById("form-lead");

if (formLead) {
  formLead.addEventListener("submit", (e) => {
    e.preventDefault();
    const nome = document.getElementById("lead-nome").value.trim();
    const whatsapp = document.getElementById("lead-whatsapp").value.trim();
    const cleaned = whatsapp.replace(/\D/g, "");

    if (cleaned.length < 10 || cleaned.length > 11) {
      document.getElementById("lead-whatsapp").setCustomValidity("Informe um WhatsApp válido com DDD");
      document.getElementById("lead-whatsapp").reportValidity();
      return;
    }

    document.getElementById("lead-whatsapp").setCustomValidity("");
    const msg = encodeURIComponent(
      `Olá! Meu nome é ${nome}, meu WhatsApp é ${whatsapp}. Gostaria de ser avisado(a) quando houver filhotes de Yorkshire disponíveis. Obrigado!`
    );
    if (typeof fbq !== "undefined") fbq("track", "Lead");

    const wppUrl = `https://wa.me/5511977118201?text=${msg}`;
    let aberto = false;
    const abrir = () => { if (aberto) return; aberto = true; window.open(wppUrl, "_blank"); };

    if (typeof gtag !== "undefined") gtag("event", "conversion", { send_to: "AW-17082407599/GwLWCJ__4MgaEK-1w9E_", event_callback: abrir });
    window.dataLayer = window.dataLayer || [];
    dataLayer.push({
      event: "whatsapp_click",
      wpp_origem: "form_lead",
      wpp_btn: "Formulário de Lead",
      eventCallback: abrir,
      eventTimeout: 1200
    });
    setTimeout(abrir, 1200);
  });
}

// Scroll reveal animations
const reveals = document.querySelectorAll("section, .titulo-card, #diferenciais article, .depoimento, .blog-card, .filhotes-info");

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("revealed");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

reveals.forEach((el) => {
  el.classList.add("reveal");
  revealObserver.observe(el);
});

// Dynamic media loader with carousel
async function loadMedia() {
  if (!document.getElementById("famosos-grid") && !document.getElementById("emocoes-grid") && !document.getElementById("titulos-videos-grid") && !document.getElementById("natv-grid")) return;
  try {
    const res = await fetch("data/media.json");
    const data = await res.json();

    const famososGrid = document.getElementById("famosos-grid");
    const emocoesGrid = document.getElementById("emocoes-grid");
    const titulosVideosGrid = document.getElementById("titulos-videos-grid");


    const natvGrid = document.getElementById("natv-grid");

    if (natvGrid && data.natv) {
      const existing = natvGrid.querySelector('.video-section');
      renderVideoSection(natvGrid, data.natv.slice(1), "16/9", existing);
      bindWhatsAppLinks();
    }

    if (titulosVideosGrid && data.titulosVideos) {
      const existing = titulosVideosGrid.querySelector('.video-section');
      renderVideoSection(titulosVideosGrid, data.titulosVideos.slice(1), "9/16", existing);
      bindWhatsAppLinks();
    }

    if (famososGrid && data.famosos) {
      const existing = famososGrid.querySelector('.video-section');
      renderVideoSection(famososGrid, data.famosos.slice(1), "16/9", existing);
      bindWhatsAppLinks();
    }

    if (emocoesGrid && data.emocoes) {
      const existing = emocoesGrid.querySelector('.video-section');
      renderVideoSection(emocoesGrid, data.emocoes.slice(1), "16/9", existing);
      bindWhatsAppLinks();

      const btnVerTodos = document.getElementById("btn-ver-todos-emocoes");
      if (btnVerTodos && data.emocoesExtras) {
        btnVerTodos.addEventListener("click", () => {
          const allItems = [...data.emocoes, ...data.emocoesExtras];
          emocoesGrid.innerHTML = "";
          renderVideoSection(emocoesGrid, allItems, "16/9");
          bindWhatsAppLinks();
          btnVerTodos.remove();
        });
      }
    }
  } catch (e) {
    console.error("Erro ao carregar mídias:", e);
  }
}

function renderCarousel(container, items) {
  const wrapper = document.createElement("div");
  wrapper.className = "carousel";

  const track = document.createElement("div");
  track.className = "carousel-track";

  items.forEach(item => {
    track.innerHTML += `<div class="filhote-card">
      <img src="${item.src}" alt="${item.nome}" loading="lazy" width="280" height="280" />
      <div class="filhote-info">
        <h3>${item.nome}</h3>
        <p>${item.info}</p>
      </div>
    </div>`;
  });

  const btnPrev = document.createElement("button");
  btnPrev.className = "carousel-btn carousel-btn-prev";
  btnPrev.setAttribute("aria-label", "Anterior");
  btnPrev.innerHTML = "&#10094;";

  const btnNext = document.createElement("button");
  btnNext.className = "carousel-btn carousel-btn-next";
  btnNext.setAttribute("aria-label", "Próximo");
  btnNext.innerHTML = "&#10095;";

  wrapper.appendChild(btnPrev);
  wrapper.appendChild(track);
  wrapper.appendChild(btnNext);
  container.appendChild(wrapper);

  function getScrollAmount() {
    const item = track.querySelector(".filhote-card");
    return item ? item.offsetWidth + parseInt(getComputedStyle(track).gap || 16) : 300;
  }

  btnPrev.addEventListener("click", () => {
    track.scrollBy({ left: -getScrollAmount(), behavior: "smooth" });
  });

  btnNext.addEventListener("click", () => {
    track.scrollBy({ left: getScrollAmount(), behavior: "smooth" });
  });

  track.addEventListener("scroll", () => {
    btnPrev.style.opacity = track.scrollLeft > 0 ? "1" : "0";
    btnNext.style.opacity = track.scrollLeft < track.scrollWidth - track.clientWidth - 10 ? "1" : "0";
  });

  btnPrev.style.opacity = "0";
  btnNext.style.opacity = items.length > 3 ? "1" : "0";
}

function renderVideoSection(container, items, aspect, existingWrapper) {
  if (!items || items.length === 0) return;
  const first = items[0];
  const wrapper = existingWrapper || document.createElement("div");
  if (!existingWrapper) {
    wrapper.className = "video-section";
  }

  let playerWrap = wrapper.querySelector('.video-section-player-wrap');
  let player = wrapper.querySelector('.video-section-player');

  if (!existingWrapper) {
    playerWrap = document.createElement("div");
    playerWrap.className = "video-section-player-wrap";
    player = document.createElement("video");
    player.className = "video-section-player";
    player.controls = true;
    player.preload = "none";
    player.style.aspectRatio = aspect;
    if (first.poster) player.poster = first.poster;
    player.src = first.src;
    playerWrap.appendChild(player);

    const hasCta = items.some(i => i.nome);
    if (hasCta) {
      const ctaText = items[0].cta || "🐾 Quero um filhote como o deles";
      const ctaMsg = items[0].ctaMsg || "Olá! Vi os vídeos dos famosos no site e quero saber mais sobre os filhotes disponíveis!";
      const cta = document.createElement("a");
      cta.className = "video-section-cta btn-primary";
      cta.target = "_blank";
      cta.rel = "noopener";
      cta.textContent = ctaText;
      cta.href = `https://wa.me/5511977118201?text=${encodeURIComponent(ctaMsg)}`;
      playerWrap.appendChild(cta);
    }
    wrapper.appendChild(playerWrap);
    container.appendChild(wrapper);
  }

  const thumbTrack = document.createElement("div");
  thumbTrack.className = "video-section-thumbs";

  items.forEach((item, i) => {
    const thumb = document.createElement("button");
    thumb.className = "video-section-thumb" + (i === 0 ? " active" : "");
    thumb.setAttribute("aria-label", item.nome || `Vídeo ${i + 1}`);
    if (item.poster) thumb.style.backgroundImage = `url('${item.poster}')`;

    thumb.addEventListener("click", () => {
      player.classList.add("fading");
      setTimeout(() => {
        player.pause();
        player.src = item.src;
        if (item.poster) player.poster = item.poster;
        else player.removeAttribute("poster");
        player.load();
        player.play();
        player.classList.remove("fading");
      }, 200);
      thumbTrack.querySelectorAll(".video-section-thumb").forEach(t => t.classList.remove("active"));
      thumb.classList.add("active");
    });

    if (item.nome) {
      const thumbWrapper = document.createElement("div");
      thumbWrapper.className = "video-section-thumb-wrapper";
      thumbWrapper.appendChild(thumb);
      const label = document.createElement("div");
      label.className = "video-section-thumb-label";
      const text = item.profissao ? `${item.nome} • ${item.profissao}` : item.nome;
      label.innerHTML = `<span>${text}</span>`;
      thumbWrapper.appendChild(label);
      thumbTrack.appendChild(thumbWrapper);
    } else {
      thumbTrack.appendChild(thumb);
    }
  });

  if (items.length > 0) wrapper.appendChild(thumbTrack);
}

loadMedia();

// WhatsApp UTM tracking: identifica origem do lead e persiste na sessao
function bindWhatsAppLinks() {
  const params = new URLSearchParams(window.location.search);
  const utmSource = params.get("utm_source");
  const utmMedium = params.get("utm_medium");
  const gclid = params.get("gclid");
  const isPago = Boolean(gclid || (utmSource === "google" && utmMedium === "cpc"));

  if (isPago) sessionStorage.setItem("ycb_origem", "pago");
  const origemFinal = sessionStorage.getItem("ycb_origem") === "pago" ? "pago" : "organico";

  document.querySelectorAll('a[href*="wa.me/5511977118201"]').forEach((link) => {
    if (link.dataset.wppBound === "true" || link.closest("#form-lead")) return;
    link.dataset.wppBound = "true";

    const secao =
      link.closest("section")?.id ||
      (link.classList.contains("whatsapp-float") ? "flutuante" : "rodape");

    const urlObj = new URL(link.href);
    if (!urlObj.searchParams.get("text")) {
      const prefixo = origemFinal === "pago"
        ? "Olá! Vi vocês no Google"
        : "Olá! Encontrei vocês pelo site";
      const complemento = secao === "faq"
        ? " e gostaria de saber valores e disponibilidade dos filhotes de Yorkshire."
        : " e tenho interesse em um filhote de Yorkshire.";
      link.href = `https://wa.me/5511977118201?text=${encodeURIComponent(prefixo + complemento)}`;
    }

    link.addEventListener("click", function (e) {
      const href = this.href;
      const novaAba = this.target === "_blank";
      const btnTexto = this.innerText?.trim().slice(0, 40) || this.getAttribute("aria-label") || "link";

      e.preventDefault();
      let disparado = false;
      const navegar = () => {
        if (disparado) return;
        disparado = true;
        novaAba ? window.open(href, "_blank", "noopener") : (window.location.href = href);
      };

      if (typeof gtag !== "undefined") gtag("event", "conversion", { send_to: "AW-17082407599/GwLWCJ__4MgaEK-1w9E_", event_callback: navegar });
      window.dataLayer = window.dataLayer || [];
      dataLayer.push({
        event: "whatsapp_click",
        wpp_origem: origemFinal,
        wpp_secao: secao,
        wpp_btn: btnTexto,
        eventCallback: navegar,
        eventTimeout: 600
      });
      setTimeout(navegar, 600);
    });
  });
}

bindWhatsAppLinks();
