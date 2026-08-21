// ================================
// ELENAILS
// Основные небольшие взаимодействия
// ================================


// Плавный скролл для ссылок

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (event) {

        const targetId = this.getAttribute("href");

        if (targetId === "#") return;

        const target = document.querySelector(targetId);

        if (!target) return;

        event.preventDefault();

        target.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

});


// ================================
// Маска телефона
// ================================

const phoneInput = document.querySelector('input[name="phone"]');

if (phoneInput) {

    phoneInput.addEventListener("input", function () {

        let value = this.value.replace(/\D/g, "");

        if (value.startsWith("8")) {
            value = "7" + value.substring(1);
        }

        if (!value.startsWith("7")) {
            value = "7" + value;
        }

        value = value.substring(0, 11);

        let formatted = "+7";

        if (value.length > 1) {
            formatted += " (" + value.substring(1, 4);
        }

        if (value.length >= 4) {
            formatted += ") ";
        }

        if (value.length >= 4) {
            formatted += value.substring(4, 7);
        }

        if (value.length >= 7) {
            formatted += "-" + value.substring(7, 9);
        }

        if (value.length >= 9) {
            formatted += "-" + value.substring(9, 11);
        }

        this.value = formatted;

    });

}


// ================================
// Год в footer
// ================================

const yearElement = document.querySelector(".footer p");

if (yearElement) {

    yearElement.textContent =
        `© ${new Date().getFullYear()} Elenails · Оренбург`;

}