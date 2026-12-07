// =====================================================
// settings.js — the Settings page (durations and light/dark theme).
// Uses loadData(), updateData() and applyTheme() from storage.js.
// =====================================================

const settingsForm = document.getElementById("settings-form");
const focusInput = document.getElementById("focus-minutes");
const breakInput = document.getElementById("break-minutes");
const settingsMessage = document.getElementById("settings-message");
const themeRadios = document.querySelectorAll('input[name="theme"]');

// Keep a number between min and max, falling back if it isn't a number
function clampMinutes(value, min, max, fallback) {
  const number = Math.round(Number(value));
  if (!Number.isFinite(number)) return fallback;
  return Math.min(max, Math.max(min, number));
}

// Show the saved values in the form
function fillForm() {
  const data = loadData();
  focusInput.value = data.focusMinutes;
  breakInput.value = data.breakMinutes;
  themeRadios.forEach(function (radio) {
    radio.checked = radio.value === data.theme;
  });
}

settingsForm.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading
  const data = updateData(function (data) {
    data.focusMinutes = clampMinutes(focusInput.value, 1, 120, data.focusMinutes);
    data.breakMinutes = clampMinutes(breakInput.value, 1, 60, data.breakMinutes);
  });
  focusInput.value = data.focusMinutes;
  breakInput.value = data.breakMinutes;
  settingsMessage.textContent = "Saved. A session that's already running or paused keeps its current time.";
});

// The theme changes as soon as you pick one
themeRadios.forEach(function (radio) {
  radio.addEventListener("change", function () {
    updateData(function (data) { data.theme = radio.value; });
    applyTheme(radio.value);
  });
});

// If the theme changes in another tab, update the radio buttons.
// (The duration boxes are left alone so we never overwrite something you're typing.)
window.addEventListener("storage", function (event) {
  if (event.key !== STORAGE_KEY) return;
  const theme = loadData().theme;
  themeRadios.forEach(function (radio) {
    radio.checked = radio.value === theme;
  });
});

fillForm();
