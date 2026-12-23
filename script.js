(() => {
  "use strict";

  // Mobile menu toggle
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Highlight active section in navigation
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll('.main-nav a[href^="#"]');
  if ("IntersectionObserver" in window && sections.length && navLinks.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((a) => {
            a.classList.toggle("is-active", a.getAttribute("href") === `#${id}`);
          });
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  // Gallery lightbox
  const dialog = document.getElementById("lightbox");
  const dialogImg = document.getElementById("lightbox-img");
  const dialogCap = document.getElementById("lightbox-caption");
  const dialogClose = document.getElementById("lightbox-close");
  document.querySelectorAll(".work-media").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!dialog || !dialogImg || !dialogCap) return;
      dialogImg.src = btn.dataset.full || "";
      dialogImg.alt = btn.dataset.caption || "";
      dialogCap.textContent = btn.dataset.caption || "";
      if (typeof dialog.showModal === "function") {
        dialog.showModal();
      }
    });
  });
  if (dialogClose && dialog) {
    dialogClose.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) dialog.close();
    });
  }

  // Contact form validation (must contain "@" and a domain) + honest mailto handoff
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  if (form && status) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = (document.getElementById("sender-name")?.value || "").trim();
      const email = (document.getElementById("sender-email")?.value || "").trim();
      const message = (document.getElementById("sender-message")?.value || "").trim();

      status.classList.remove("is-error", "is-ok");

      if (!name) {
        status.textContent = "Укажите, пожалуйста, ваше имя.";
        status.classList.add("is-error");
        return;
      }
      if (!email || !email.includes("@") || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        status.textContent = "Проверьте email: адрес должен содержать символ «@» и домен.";
        status.classList.add("is-error");
        return;
      }
      if (!message) {
        status.textContent = "Напишите короткое сообщение перед отправкой.";
        status.classList.add("is-error");
        return;
      }

      const subject = encodeURIComponent(`Сообщение с сайта-портфолио от ${name}`);
      const body = encodeURIComponent(`Имя: ${name}\nEmail для ответа: ${email}\n\n${message}`);
      status.textContent = "Данные проверены — открываю черновик письма в почтовом клиенте.";
      status.classList.add("is-ok");
      window.location.href = `mailto:itmosekker@gmail.com?subject=${subject}&body=${body}`;
    });
  }
})();
