import { fragment, qs, uid } from '../lib/dom.js';
export function mount(host, support) {
    const id = uid('hic');
    const form = `<form class="hic-form" drawable><label for="${id}">Your name</label><input id="${id}" type="text" value="Ada"><button class="btn btn--primary" type="submit">Say hi</button><output for="${id}"></output></form>`;
    if (support !== 'yes') {
        host.append(fragment(form));
    }
    else {
        host.append(fragment(`
      <canvas class="hic-canvas" content="drawable">${form}</canvas>
      <p class="demo-hint">The dots and the form are painted on one canvas. You can still type, tab and click.</p>`));
        const canvas = qs(host, 'canvas');
        const ctx = canvas.getContext('2d');
        const card = qs(host, 'form');
        const accent = getComputedStyle(host).getPropertyValue('--accent');
        canvas.addEventListener('paint', () => {
            if (!ctx)
                return;
            const ratio = devicePixelRatio;
            ctx.reset();
            ctx.fillStyle = accent;
            ctx.globalAlpha = 0.35;
            for (let x = 0; x < canvas.width; x += 22 * ratio) {
                for (let y = 0; y < canvas.height; y += 22 * ratio)
                    ctx.fillRect(x, y, 3 * ratio, 3 * ratio);
            }
            ctx.globalAlpha = 1;
            ctx.translate(24 * ratio, 34 * ratio);
            ctx.rotate(-0.04);
            ctx.drawElementImage?.(card, 0, 0);
        });
        new ResizeObserver(() => {
            canvas.width = Math.round(canvas.clientWidth * devicePixelRatio);
            canvas.height = Math.round(canvas.clientHeight * devicePixelRatio);
            canvas.requestPaint?.();
        }).observe(canvas);
    }
    qs(host, 'form').addEventListener('submit', (event) => {
        event.preventDefault();
        qs(host, 'output').value = `Hi, ${qs(host, 'input').value}!`;
    });
}
