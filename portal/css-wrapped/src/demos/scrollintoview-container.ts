import { el, fragment, qs, qsa, uid } from '../lib/dom.js';

const SLIDES = ['Atlas', 'Birch', 'Coral', 'Delta', 'Ember', 'Fjord'];

export function mount(host: HTMLElement): void {
  const toggle = uid('siv');
  host.append(fragment(`
    <div class="demo-controls">
      <label><input type="checkbox" id="${toggle}" checked> Use <code>container: 'nearest'</code></label>
    </div>
    <div class="siv-track" tabindex="0" aria-label="Slides"></div>
    <div class="siv-thumbs" role="group" aria-label="Jump to slide"></div>
    <p class="demo-hint">Turn the option off and click a thumbnail: the whole page jumps too.</p>`));
  const track = qs(host, '.siv-track');
  const thumbs = qs(host, '.siv-thumbs');
  const check = qs<HTMLInputElement>(host, `#${toggle}`);
  SLIDES.forEach((name, i) => {
    track.append(el('div', { className: 'siv-slide', text: name }));
    const b = el('button', { className: 'btn', text: String(i + 1), attrs: { type: 'button', 'aria-label': `${i + 1}: show ${name}` } });
    thumbs.append(b);
  });
  const slides = qsa(track, '.siv-slide');
  qsa<HTMLButtonElement>(thumbs, 'button').forEach((button, i) => {
    button.addEventListener('click', () => {
      const options: ScrollIntoViewOptions & { container?: string } = { behavior: 'smooth', block: 'start', inline: 'center' };
      if (check.checked) options.container = 'nearest';
      slides[i]?.scrollIntoView(options);
    });
  });
}
