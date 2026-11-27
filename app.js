document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");
  if (toggle && nav) {
    toggle.addEventListener("click", () => nav.classList.toggle("open"));
  }

  const form = document.getElementById("visita-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const padre = document.getElementById("padre").value.trim();
      const nivel = document.getElementById("nivel").value;
      const fecha = document.getElementById("fecha").value;
      const notas = document.getElementById("notas").value.trim();

      const msg = [
        "Hola, me gustaría agendar una visita o solicitar informes para *Colegio Vanguardia* en Mexicali.",
        `• *Padre/Madre o Tutor:* ${padre}`,
        `• *Nivel de interés:* ${nivel}`,
        fecha ? `• *Fecha preferida:* ${fecha}` : "",
        notas ? `• *Comentarios:* ${notas}` : ""
      ].filter(Boolean).join("\n");

      window.open(`https://wa.me/526865548945?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
    });
  }
});
