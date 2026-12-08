
document.addEventListener("DOMContentLoaded", () => {

    /* =====================================
       1. APERTURA DE LA INVITACIÓN
    ===================================== */

    const openingScreen = document.getElementById("opening-screen");
    const envelope = document.getElementById("envelope");
    const openButton = document.getElementById("open-invitation");

    const music = document.getElementById("background-music");
    const musicButton = document.getElementById("music-toggle");

    let invitationOpened = false;

    openButton.addEventListener("click", async () => {

        if (invitationOpened) return;

        invitationOpened = true;

        // Iniciar animación del sobre
        envelope.classList.add("open");

        // Intentar reproducir música tras el clic del usuario
        try {
            await music.play();
            musicButton.classList.add("active", "playing");
        } catch (error) {
            console.log("No se pudo iniciar la música:", error);
            musicButton.classList.add("active");
        }

        // Ocultar la pantalla después de abrir el sobre
        setTimeout(() => {
            openingScreen.classList.add("hidden");

            document.body.classList.add("invitation-opened");

            // Permitir desplazamiento por la invitación
            document.body.style.overflow = "auto";

        }, 1700);

    });


    /* =====================================
       2. CONTROL DE MÚSICA
    ===================================== */

    musicButton.addEventListener("click", async () => {

        if (music.paused) {

            try {
                await music.play();
                musicButton.classList.add("playing");
            } catch (error) {
                console.log("No se pudo reproducir la música:", error);
            }

        } else {

            music.pause();
            musicButton.classList.remove("playing");

        }

    });

    music.addEventListener("pause", () => {
        musicButton.classList.remove("playing");
    });

    music.addEventListener("play", () => {
        musicButton.classList.add("playing");
    });


    /* =====================================
       3. ANIMACIONES AL DESPLAZARSE
    ===================================== */

    const animatedElements = document.querySelectorAll(
        ".section, .family-grid article, .person-group, .event-card, .timeline-item"
    );

    animatedElements.forEach(element => {
        element.classList.add("reveal");
    });

    const observer = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
    });

    animatedElements.forEach(element => {
        observer.observe(element);
    });


    /* =====================================
       4. CUENTA REGRESIVA
    ===================================== */

    const weddingDate = new Date("2027-01-16T12:00:00-05:00");

    function updateCountdown() {

        const now = new Date();
        const distance = weddingDate.getTime() - now.getTime();

        const values = {
            days: Math.max(0, Math.floor(
                distance / (1000 * 60 * 60 * 24)
            )),

            hours: Math.max(0, Math.floor(
                (distance / (1000 * 60 * 60)) % 24
            )),

            minutes: Math.max(0, Math.floor(
                (distance / (1000 * 60)) % 60
            )),

            seconds: Math.max(0, Math.floor(
                (distance / 1000) % 60
            ))
        };

        Object.entries(values).forEach(([id, value]) => {

            const element = document.getElementById(id);

            if (element) {
                element.textContent = id === "days"
                    ? String(value).padStart(3, "0")
                    : String(value).padStart(2, "0");
            }

        });

        if (distance <= 0) {

            const label = document.querySelector(
                ".countdown-wrap .small-caps"
            );

            if (label) {
                label.textContent = "¡Hoy celebramos el amor!";
            }

        }

    }

    updateCountdown();
    setInterval(updateCountdown, 1000);


    /* =====================================
       5. CONFIRMACIÓN POR WHATSAPP
    ===================================== */

    // Colocar el número completo con código de país.
    // Ejemplo de formato: 519XXXXXXXX

    const whatsappNumber = "51953211384";

    const rsvpLink = document.getElementById("rsvp-link");
    const rsvpNote = document.getElementById("rsvp-note");

    if (whatsappNumber.trim()) {

        const message = encodeURIComponent(
            "¡Hola! Quiero confirmar mi asistencia al matrimonio de Shirley y Osmar 💍❤️.\n\n" +
            "Fecha: 16 de enero de 2027.\n\n" +
            "¡Muchas gracias!"
        );

        rsvpLink.href =
            `https://wa.me/${whatsappNumber}?text=${message}`;

        rsvpLink.target = "_blank";
        rsvpLink.rel = "noopener noreferrer";

        rsvpNote.textContent =
            "Confirma tu asistencia por WhatsApp.";

    } else {

        rsvpLink.addEventListener("click", (event) => {

            event.preventDefault();

            rsvpNote.textContent =
                "Pronto compartiremos el número para confirmar asistencia. ¡Gracias!";

        });

    }

});
