(() => {
  const basic = document.querySelector(".basic-sidebar");
  const basicBackdrop = document.querySelector(".basic-backdrop");
  const basicTrigger = document.querySelector(".basic-trigger");
  const premium = document.querySelector(".premium-sidebar");
  const premiumBackdrop = document.querySelector(".premium-backdrop");
  const premiumTrigger = document.querySelector(".premium-trigger");

  function setOpen(sidebar, backdrop, trigger, open) {
    sidebar.classList.toggle("is-open", open);
    backdrop.classList.toggle("is-visible", open);
    sidebar.dataset.open = String(open);
    trigger.setAttribute("aria-expanded", String(open));
    if (open) sidebar.setAttribute("aria-modal", "true");
    else sidebar.removeAttribute("aria-modal");
  }

  // Basic off-canvas controls
  basicTrigger.addEventListener("click", () => setOpen(basic, basicBackdrop, basicTrigger, true));
  basic.querySelector(".close-basic").addEventListener("click", () => setOpen(basic, basicBackdrop, basicTrigger, false));
  basicBackdrop.addEventListener("click", () => setOpen(basic, basicBackdrop, basicTrigger, false));
  basic.querySelectorAll(".basic-link").forEach(link => link.addEventListener("click", event => {
    event.preventDefault();
    basic.querySelectorAll(".basic-link").forEach(item => item.classList.remove("active"));
    link.classList.add("active");
    setOpen(basic, basicBackdrop, basicTrigger, false);
  }));

  // Premium off-canvas controls — same state/class pattern shown in the video.
  premiumTrigger.addEventListener("click", () => {
    premium.classList.add("is-open");
    premiumBackdrop.classList.add("is-visible");
    premium.dataset.open = "true";
    premiumTrigger.setAttribute("aria-expanded", "true");
  });
  function closePremium() {
    premium.classList.remove("is-open");
    premiumBackdrop.classList.remove("is-visible");
    premium.dataset.open = "false";
    premiumTrigger.setAttribute("aria-expanded", "false");
  }
  premiumBackdrop.addEventListener("click", closePremium);
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      setOpen(basic, basicBackdrop, basicTrigger, false);
      closePremium();
    }
  });

  // Expand/collapse the More submenu.
  const moreToggle = premium.querySelector(".more-toggle");
  const moreSection = premium.querySelector(".more-section");
  moreToggle.addEventListener("click", () => {
    const expanded = moreToggle.getAttribute("aria-expanded") === "true";
    moreToggle.setAttribute("aria-expanded", String(!expanded));
    moreSection.classList.toggle("collapsed", expanded);
    moreToggle.querySelector(".more-arrow").textContent = expanded ? "⌄" : "⌃";
  });

  // Light/dark appearance switch.
  const themeCheckbox = premium.querySelector(".theme-checkbox");
  const themeName = premium.querySelector(".theme-name");
  const sunTile = premium.querySelector(".sun-tile");
  themeCheckbox.addEventListener("change", () => {
    const dark = themeCheckbox.checked;
    premium.dataset.theme = dark ? "dark" : "light";
    themeName.textContent = dark ? "Dark Mode" : "Light Mode";
    sunTile.textContent = dark ? "☾" : "☼";
  });

  premium.querySelectorAll(".nav-item,.sub-item").forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      premium.querySelectorAll(".nav-item").forEach(item => item.classList.remove("active"));
      if (link.classList.contains("nav-item")) link.classList.add("active");
      else {
        const parent = premium.querySelector('.nav-item[href="#p-contact"]');
        parent.classList.add("active");
      }
      closePremium();
    });
  });
  premium.querySelector(".profile-row").addEventListener("click", () => {
    premium.querySelector(".profile-info small").textContent = "Profile selected";
  });

  setOpen(basic, basicBackdrop, basicTrigger, true);
  premium.dataset.open = "true";
  premiumTrigger.setAttribute("aria-expanded", "true");
})();