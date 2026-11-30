const dialog = document.querySelector('#lightbox');
const preview = dialog.querySelector('img');
const caption = dialog.querySelector('#image-caption');

for (const trigger of document.querySelectorAll('button[data-caption]')) {
  trigger.addEventListener('click', () => {
    const thumbnail = trigger.querySelector('img');
    preview.src = trigger.dataset.image || thumbnail.src;
    preview.alt = trigger.dataset.alt || thumbnail.alt;
    caption.textContent = trigger.dataset.caption;
    dialog.showModal();
  });
}

dialog.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});
