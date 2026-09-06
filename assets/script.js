document.addEventListener('DOMContentLoaded', () => {
  const yearElements = document.querySelectorAll('#year');
  yearElements.forEach((element) => {
    element.textContent = new Date().getFullYear();
  });

  const form = document.getElementById('newsletter-form');
  const message = document.getElementById('form-message');

  if (form && message) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      message.textContent = 'Thank you for subscribing to Chirokeey News!';
      form.reset();
    });
  }

  const buttons = document.querySelectorAll('.sport-btn');
  const panels = document.querySelectorAll('.sport-panel');

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const selectedSport = button.dataset.sport;

      buttons.forEach((btn) => btn.classList.remove('active'));
      panels.forEach((panel) => panel.classList.remove('active'));

      button.classList.add('active');
      const activePanel = document.getElementById(selectedSport);
      if (activePanel) {
        activePanel.classList.add('active');
      }
    });
  });
});
