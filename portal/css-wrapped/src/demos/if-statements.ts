import { fragment, qs, uid } from '../lib/dom.js';

export function mount(host: HTMLElement): void {
  const id = uid('if');
  host.append(fragment(`
    <fieldset class="demo-controls if-sizes">
      <legend>--size</legend>
      <label><input type="radio" name="${id}" value="small"> small</label>
      <label><input type="radio" name="${id}" value="medium" checked> medium</label>
      <label><input type="radio" name="${id}" value="large"> large</label>
    </fieldset>
    <div class="if-stage"><span class="if-button">Button</span></div>
    <p class="demo-hint">One rule, three paddings. Rotate your phone: the label row switches direction with if(media(orientation)).</p>
    <div class="if-layout"><span>A</span><span>B</span><span>C</span></div>`));
  const stage = qs(host, '.if-stage');
  host.addEventListener('change', (e) => {
    const input = e.target as HTMLInputElement;
    if (input.name === id) stage.style.setProperty('--size', input.value);
  });
  stage.style.setProperty('--size', 'medium');
}
