// Cuenta regresiva para el matrimonio civil. Fecha del PDF: 16/01/2027.
// Se usa mediodía como referencia visual porque el PDF no indica la hora exacta de inicio.
const weddingDate = new Date("2027-01-16T12:00:00-05:00");

function updateCountdown() {
  const now = new Date();
  const distance = weddingDate.getTime() - now.getTime();
  const values = {
    days: Math.max(0, Math.floor(distance / (1000 * 60 * 60 * 24))),
    hours: Math.max(0, Math.floor((distance / (1000 * 60 * 60)) % 24)),
    minutes: Math.max(0, Math.floor((distance / (1000 * 60)) % 60)),
    seconds: Math.max(0, Math.floor((distance / 1000) % 60))
  };

  Object.entries(values).forEach(([id, value]) => {
    const element = document.getElementById(id);
    if (element) element.textContent = id === "days"
      ? String(value).padStart(3, "0")
      : String(value).padStart(2, "0");
  });

  if (distance <= 0) {
    const label = document.querySelector(".countdown-wrap .small-caps");
    if (label) label.textContent = "¡Hoy celebramos el amor!";
  }
}

updateCountdown();
setInterval(updateCountdown, 1000);

// Para habilitar la confirmación por WhatsApp, reemplaza el valor por el número
// completo con código de país, solo dígitos. Ejemplo de formato: 519XXXXXXXX.
const whatsappNumber = "";
const rsvpLink = document.getElementById("rsvp-link");
const rsvpNote = document.getElementById("rsvp-note");

if (whatsappNumber.trim()) {
  const message = encodeURIComponent("¡Hola! Quiero confirmar mi asistencia al matrimonio de Shirley y Osmar.");
  rsvpLink.href = `https://wa.me/${whatsappNumber}?text=${message}`;
  rsvpLink.target = "_blank";
  rsvpLink.rel = "noopener";
  rsvpNote.textContent = "Confirma tu asistencia por WhatsApp.";
} else {
  rsvpLink.addEventListener("click", (event) => {
    event.preventDefault();
    rsvpNote.textContent = "Pronto compartiremos el número para confirmar asistencia. ¡Gracias!";
  });
}
