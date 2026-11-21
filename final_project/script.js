// Switch between light and dark mode.
const themeButton = document.querySelector('.theme-toggle');

themeButton.addEventListener('click', function () {
  document.body.classList.toggle('light-mode');
  if (document.body.classList.contains('light-mode')) {
    themeButton.textContent = 'Dark Mode';
    themeButton.setAttribute('aria-pressed', 'true');
    themeButton.setAttribute('aria-label', 'Switch to dark mode');
  } else {
    themeButton.textContent = 'Light Mode';
    themeButton.setAttribute('aria-pressed', 'false');
    themeButton.setAttribute('aria-label', 'Switch to light mode');
  }
});
