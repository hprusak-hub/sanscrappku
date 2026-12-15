function waLink(message = "Halo Sanscrappku_, saya ingin bertanya.") {
  const number = String(SITE_DATA.whatsapp || "").replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

function renderCards(targetId, items, type) {
  const target = document.getElementById(targetId);
  if (!target) return;
  target.innerHTML = items.map((item, index) => {
    if (type === "steps") return `<article class="info-card"><div class="step-number">LANGKAH ${String(index + 1).padStart(2, "0")}</div><h3>${item.title}</h3><p>${item.description}</p></article>`;
    return `<article class="info-card"><div class="card-icon">${item.icon || "♻"}</div><h3>${item.title}</h3><p>${item.description}</p></article>`;
  }).join("");
}

function renderPrices() {
  const target = document.getElementById("price-list");
  if (!target) return;
  if (!SITE_DATA.priceList || SITE_DATA.priceList.length === 0) {
    target.innerHTML = '<tr><td colspan="3" class="empty-price">Harga belum dicantumkan. Silakan tanyakan harga terbaru melalui WhatsApp.</td></tr>';
    return;
  }
  target.innerHTML = SITE_DATA.priceList.map(item => {
    const price = typeof item.price === "number" ? `${SITE_DATA.currency} ${item.price.toLocaleString("id-ID")}` : (item.price || "Hubungi kami");
    return `<tr><td>${item.name}</td><td>${item.detail || "-"}</td><td>${price}</td></tr>`;
  }).join("");
}

function renderFaqs() {
  const target = document.getElementById("faq-list");
  if (!target) return;
  target.innerHTML = SITE_DATA.faqs.map(item => `<article class="info-card"><h3>${item.question}</h3><p>${item.answer}</p></article>`).join("");
}

function initWebsite() {
  const name = SITE_DATA.storeName || "Sanscrappku_";
  document.title = `${name} | Electronic Scrap Solution`;
  ["brand-name", "hero-brand", "contact-brand", "footer-brand", "footer-name"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = name;
  });
  const phone = String(SITE_DATA.whatsapp || "").replace(/\D/g, "");
  const phoneText = phone.startsWith("62") ? `0${phone.slice(2)}` : phone;
  const footerPhone = document.getElementById("footer-phone");
  if (footerPhone) { footerPhone.textContent = phoneText; footerPhone.href = `https://wa.me/${phone}`; }
  document.querySelectorAll("[data-wa]").forEach(link => { link.href = waLink("Halo " + name + ", saya ingin menawarkan barang elektronik bekas."); });
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
  renderCards("service-list", SITE_DATA.services, "services");
  renderCards("step-list", SITE_DATA.steps, "steps");
  renderPrices();
  renderFaqs();
}

document.addEventListener("DOMContentLoaded", initWebsite);
