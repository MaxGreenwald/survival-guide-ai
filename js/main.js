/* ============================================================
   WAITLIST CONFIG
   This form does not collect data and does not call any service.

   To connect an endpoint later, edit only this block:
   1. Set WAITLIST_ENDPOINT to your own HTTPS URL.
      Example:
      const WAITLIST_ENDPOINT = "https://example.com/waitlist";
   2. In deliverWaitlist(), POST { name, email, consent } as JSON.
   3. Update the Content-Security-Policy meta tag in index.html
      so connect-src and form-action allow that origin.
   4. Keep the consent checkbox unticked by default.
   5. Do not add third-party scripts, pixels, or analytics.

   Leave WAITLIST_ENDPOINT as an empty string until then.
   An empty string shows the "waitlist opens soon" message
   and sends nothing.
   ============================================================ */
const WAITLIST_ENDPOINT = "";

(function () {
  const header = document.querySelector(".site-header");
  const nav = document.getElementById("site-nav");
  const toggle = document.querySelector(".nav-toggle");
  const toggleLabel = toggle.querySelector(".visually-hidden");

  function setMenu(open) {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggleLabel.textContent = open ? "Close menu" : "Menu";
  }

  toggle.addEventListener("click", function () {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    setMenu(open);
  });

  nav.addEventListener("click", function (event) {
    if (event.target.closest("a")) {
      setMenu(false);
    }
  });

  document.addEventListener("click", function (event) {
    if (toggle.getAttribute("aria-expanded") !== "true") {
      return;
    }
    if (header.contains(event.target)) {
      return;
    }
    setMenu(false);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      toggle.focus();
    }
  });

  const desktopQuery = window.matchMedia("(min-width: 801px)");
  desktopQuery.addEventListener("change", function (event) {
    if (event.matches) {
      setMenu(false);
    }
  });

  const form = document.getElementById("waitlist-form");
  const thanks = document.getElementById("waitlist-thanks");
  const error = document.getElementById("waitlist-error");
  const email = document.getElementById("waitlist-email");
  const consent = document.getElementById("waitlist-consent");
  const again = document.getElementById("waitlist-again");

  function clearFieldState() {
    error.hidden = true;
    error.textContent = "";
    email.removeAttribute("aria-invalid");
    consent.removeAttribute("aria-invalid");
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const emailValue = email.value.trim();
    email.value = emailValue;
    const problems = [];

    if (!emailValue || email.validity.typeMismatch) {
      problems.push(
        emailValue
          ? "That email address does not look complete."
          : "Enter an email address."
      );
      email.setAttribute("aria-invalid", "true");
    } else {
      email.removeAttribute("aria-invalid");
    }

    if (!consent.checked) {
      problems.push(
        "Tick the box if you want email from us. It stays off until you choose it."
      );
      consent.setAttribute("aria-invalid", "true");
    } else {
      consent.removeAttribute("aria-invalid");
    }

    if (problems.length) {
      error.textContent = problems.join(" ");
      error.hidden = false;
      (email.getAttribute("aria-invalid") === "true" ? email : consent).focus();
      return;
    }

    clearFieldState();
    deliverWaitlist({
      name: document.getElementById("waitlist-name").value.trim(),
      email: emailValue,
      consent: true,
    });

    form.hidden = true;
    thanks.hidden = false;
    thanks.focus();
  });

  again.addEventListener("click", function () {
    form.reset();
    clearFieldState();
    thanks.hidden = true;
    form.hidden = false;
    email.focus();
  });

  email.addEventListener("input", clearFieldState);
  consent.addEventListener("change", clearFieldState);

  function deliverWaitlist(payload) {
    if (!WAITLIST_ENDPOINT) {
      return;
    }

    // Endpoint is set, but sending is intentionally not implemented.
    // Add the request here when you are ready to collect addresses.
    void payload;
  }
})();
