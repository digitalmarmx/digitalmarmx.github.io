// ← Cambia aquí tu número de WhatsApp de DigitalMar (52 + 10 dígitos). Se usa en toda la página y los demos.
const WA = "527716086543";
function waLink(t){ return "https://wa.me/" + WA + "?text=" + encodeURIComponent(t); }
document.querySelectorAll("[data-wa]").forEach(a => { a.href = waLink(a.dataset.wa); a.target = "_blank"; a.rel = "noopener"; });
