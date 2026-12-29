import { fragment } from '../lib/dom.js';

export function mount(host: HTMLElement): void {
  host.append(fragment(`
    <div class="ntr-root">
      <div class="ntr-bars" aria-hidden="true">
        <span>Before</span><i class="ntr-bar ntr-before"></i>
        <span>In</span><i class="ntr-bar ntr-in"></i>
        <span>After</span><i class="ntr-bar ntr-after"></i>
      </div>
      <div class="ntr-scroller" tabindex="0" role="region" aria-label="Long page with one tracked chapter">
        <div class="ntr-pad">Scroll down ↓</div>
        <section class="ntr-section">Tracked chapter</section>
        <div class="ntr-pad">Keep going, then scroll back up ↑</div>
      </div>
    </div>`));
}
