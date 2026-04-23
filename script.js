/*
 * script.js — Dark Mode Toggle
 * ─────────────────────────────
 * Reads and saves the theme to localStorage.
 * Updates aria-checked and the label text on toggle.
 *
 * NOTE: The anti-flash script in index.html <head> applies
 * the saved theme BEFORE this file runs, so there is no flash.
 */

var html    = document.documentElement;
var toggle  = document.getElementById("theme-toggle");
var labelEl = document.getElementById("toggle-label");

function setTheme(theme) {
  html.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);
  var isDark = (theme === "dark");
  toggle.setAttribute("aria-checked", String(isDark));
  labelEl.textContent = isDark ? "Dark" : "Light";
}

/* Sync label with whatever theme was already applied by the anti-flash script */
setTheme(html.getAttribute("data-theme") || "light");

/* Toggle on click */
toggle.addEventListener("click", function () {
  var current = html.getAttribute("data-theme");
  setTheme(current === "dark" ? "light" : "dark");
});