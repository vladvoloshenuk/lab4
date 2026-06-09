document.addEventListener("DOMContentLoaded", () => {
    const yearElement = document.querySelector("#currentYear");
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    const form = document.querySelector("#bookingForm");
    if (form) {
        form.addEventListener("submit", (event) => {
            event.preventDefault();
            const formData = new FormData(form);
            const clientName = formData.get("clientName") || "Клієнт";
            const service = formData.get("service") || "не вказано";
            const date = formData.get("date") || "не вказано";
            const city = formData.get("city") || "не вказано";
            const email = formData.get("email") || "не вказано";
            const phone = formData.get("phone") || "не вказано";
            const message = formData.get("message") || "без додаткового коментаря";
            const agreement = formData.get("agreement") || "не підтверджено";

            const mailBody = [
                `Ім'я: ${clientName}`,
                `Email: ${email}`,
                `Телефон: ${phone}`,
                `Послуга: ${service}`,
                `Бажана дата: ${date}`,
                `Місто/локація: ${city}`,
                `Коментар: ${message}`,
                `Підтвердження даних: ${agreement}`
            ].join("\n");

            const mailtoLink = `mailto:olena.kovalenko@photo.ua?subject=${encodeURIComponent("Заявка на фотозйомку")}&body=${encodeURIComponent(mailBody)}`;
            const result = document.querySelector("#formResult");
            if (result) {
                result.classList.remove("d-none");
                result.textContent = `Заявку від ${clientName} сформовано. Дані всіх полів підготовлено для відправлення через поштовий клієнт.`;
            }
            window.location.href = mailtoLink;
            form.reset();
        });
    }

    const filterButtons = document.querySelectorAll(".filter-btn");
    const galleryItems = document.querySelectorAll(".gallery-item");
    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            filterButtons.forEach((btn) => btn.classList.remove("active"));
            button.classList.add("active");
            const filter = button.dataset.filter;
            galleryItems.forEach((item) => {
                const isVisible = filter === "all" || item.dataset.category === filter;
                item.classList.toggle("hidden", !isVisible);
            });
        });
    });

    const modal = document.querySelector("#photoModal");
    if (modal) {
        modal.addEventListener("show.bs.modal", (event) => {
            const trigger = event.relatedTarget;
            const image = trigger.getAttribute("data-image");
            const title = trigger.getAttribute("data-title");
            const description = trigger.getAttribute("data-description");
            modal.querySelector("#photoModalLabel").textContent = title;
            modal.querySelector("#photoModalImage").setAttribute("src", image);
            modal.querySelector("#photoModalImage").setAttribute("alt", title);
            modal.querySelector("#photoModalText").textContent = description;
        });
    }
});
