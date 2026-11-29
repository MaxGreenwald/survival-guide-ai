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
    if (event.target.closest("a, .js-buy")) {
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

  const desktopQuery = window.matchMedia("(min-width: 961px)");
  desktopQuery.addEventListener("change", function (event) {
    if (event.matches) {
      setMenu(false);
    }
  });

  const checkoutDialog = document.getElementById("checkout-soon");

  function readyCheckoutUrl() {
    if (typeof CHECKOUT_URL !== "string") {
      return "";
    }
    const value = CHECKOUT_URL.trim();
    if (!value) {
      return "";
    }
    try {
      const url = new URL(value);
      if (url.protocol !== "https:") {
        return "";
      }
      return url.href;
    } catch (error) {
      return "";
    }
  }

  document.querySelectorAll(".js-buy").forEach(function (button) {
    button.addEventListener("click", function () {
      const url = readyCheckoutUrl();
      if (url) {
        window.location.assign(url);
        return;
      }
      if (checkoutDialog && typeof checkoutDialog.showModal === "function") {
        checkoutDialog.showModal();
      }
    });
  });
})();
