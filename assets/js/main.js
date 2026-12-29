document.querySelector('#year').textContent = new Date().getFullYear();

const viewer = document.querySelector('.viewer');
if (viewer && viewer.showModal) {
  const preview = viewer.querySelector('img');
  const counter = viewer.querySelector('.viewer-controls span');
  let images, current;

  function showImage(index) {
    current = (index + images.length) % images.length;
    preview.src = images[current].src;
    preview.alt = images[current].alt;
    counter.textContent = (current + 1) + ' / ' + images.length;
  }

  document.querySelectorAll('.product').forEach(product => {
    const links = [...product.querySelectorAll('.screens a')];
    product.querySelectorAll('.screens a, .gallery-link').forEach(link => {
      link.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        viewer.querySelector('#viewer-title').textContent = product.querySelector('h3').textContent;
        images = links.map(item => item.querySelector('img'));
        showImage(Math.max(0, links.indexOf(link)));
        viewer.showModal();
      });
    });
  });
  viewer.querySelectorAll('[data-step]').forEach(button => {
    button.addEventListener('click', () => showImage(current + Number(button.dataset.step)));
  });
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') showImage(current - 1);
    if (event.key === 'ArrowRight') showImage(current + 1);
  });
  let start;
  preview.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, {passive: true});
  preview.addEventListener('touchend', event => {
    if (!start || window.visualViewport?.scale > 1) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(end.clientY - start.clientY)) {
      showImage(current - Math.sign(dx));
    }
    start = null;
  });
  viewer.addEventListener('click', event => {
    if (event.target === viewer || event.target.hasAttribute('data-close')) viewer.close();
  });
}
