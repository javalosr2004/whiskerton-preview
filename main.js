// Concept preview: the application form never sends anything anywhere.
document.querySelector('.form').addEventListener('submit', (event) => {
  event.preventDefault();
  event.target.querySelector('.form-note').textContent =
    'Thanks for trying it. Forms are turned off in this concept preview, so nothing was sent.';
});
