const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
if (menuButton && nav) {
  menuButton.addEventListener('click', () => nav.classList.toggle('open'));
}

const revealItems = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });
revealItems.forEach(item => observer.observe(item));

const dialog = document.querySelector('#imageDialog');
if (dialog) {
  const image = dialog.querySelector('img');
  const caption = dialog.querySelector('p');
  document.querySelectorAll('.zoomable').forEach(figure => {
    figure.addEventListener('click', () => {
      const figureImage = figure.querySelector('img');
      const figureCaption = figure.querySelector('figcaption');
      image.src = figureImage.src;
      image.alt = figureImage.alt;
      caption.textContent = figureCaption ? figureCaption.textContent : figureImage.alt;
      dialog.showModal();
    });
  });
  document.querySelector('#closeDialog').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
}
