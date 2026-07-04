document.querySelectorAll('.gallery img').forEach((img) => {
  img.addEventListener('click', () => {
    img.classList.toggle('selected');
  });

  img.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      img.classList.toggle('selected');
    }
  });
});
