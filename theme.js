(function () {
  "use strict";

  var storageKey = "portfolio-theme";
  var root = document.documentElement;
  var theme = "light";
  var themeColor = document.querySelector('meta[name="theme-color"]');

  try {
    theme = window.localStorage.getItem(storageKey) === "dark" ? "dark" : "light";
  } catch (error) {
    console.warn("The saved theme preference could not be read.", error);
  }

  function updateToggleButtons() {
    document.querySelectorAll("[data-theme-toggle]").forEach(function (button) {
      button.setAttribute("aria-pressed", String(theme === "dark"));
    });
  }

  function setTheme(nextTheme, persist) {
    theme = nextTheme === "dark" ? "dark" : "light";
    root.setAttribute("data-theme", theme);
    if (themeColor) {
      themeColor.setAttribute("content", theme === "dark" ? "#101311" : "#F7F6F1");
    }
    updateToggleButtons();

    if (persist) {
      try {
        window.localStorage.setItem(storageKey, theme);
      } catch (error) {
        console.warn("The theme preference could not be saved.", error);
      }
    }
  }

  function bindToggleButtons() {
    document.querySelectorAll("[data-theme-toggle]").forEach(function (button) {
      button.addEventListener("click", function () {
        setTheme(theme === "dark" ? "light" : "dark", true);
      });
    });
    updateToggleButtons();
  }

  setTheme(theme, false);
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindToggleButtons, { once: true });
  } else {
    bindToggleButtons();
  }
})();
