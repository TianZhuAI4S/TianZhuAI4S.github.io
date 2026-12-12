const viewer = document.querySelector('.viewer');
const citation = document.querySelector('.citation');
const canvas = viewer.querySelector('.canvas');
const enlarged = canvas.querySelector('img');
const resize = viewer.querySelector('.resize');

function toggleZoom(zoom) {
  viewer.classList.toggle('zoom', zoom);
  resize.setAttribute('aria-label', zoom ? 'Zoom out' : 'Zoom in');
  canvas.scrollTo(0, 0);
}

for (const dialog of [viewer, citation]) {
  dialog.querySelector('.close').onclick = () => dialog.close();
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
}

resize.onclick = () => toggleZoom(!viewer.classList.contains('zoom'));
enlarged.onclick = resize.onclick;
viewer.onclose = () => {
  enlarged.removeAttribute('src');
  toggleZoom(false);
};

for (const cover of document.querySelectorAll('.cover')) {
  cover.onclick = () => {
    const image = cover.querySelector('img');
    enlarged.src = image.src;
    enlarged.alt = image.alt;
    viewer.querySelector('strong').textContent = image.alt;
    viewer.showModal();
  };
}

for (const button of document.querySelectorAll('.show-authors, .expand')) {
  button.onclick = () => {
    const target = document.getElementById(button.getAttribute('aria-controls'));
    const opening = target.hidden;
    target.hidden = !opening;
    button.setAttribute('aria-expanded', String(opening));
    if (button.matches('.show-authors')) {
      button.parentElement.querySelector('.shortlist').hidden = opening;
      button.textContent = opening ? 'Show fewer' : `Show all ${button.dataset.count} authors`;
    }
  };
}

for (const button of document.querySelectorAll('.bib')) {
  let reset;
  button.onclick = async () => {
    const paper = button.closest('.paper');
    const reference = paper.querySelector('.reference').textContent;
    try {
      await navigator.clipboard.writeText(reference);
    } catch {
      // When clipboard access is unavailable, let the reader copy the selected entry.
      const text = citation.querySelector('textarea');
      text.value = reference;
      citation.showModal();
      text.focus();
      text.select();
      return;
    }
    button.querySelector('span').textContent = 'Copied';
    button.classList.add('copied');
    document.querySelector('[role=status]').textContent =
      'BibTeX copied for ' + paper.querySelector('h3').textContent;
    clearTimeout(reset);
    reset = setTimeout(() => {
      button.classList.remove('copied');
      button.querySelector('span').textContent = 'BibTeX';
    }, 1800);
  };
}
