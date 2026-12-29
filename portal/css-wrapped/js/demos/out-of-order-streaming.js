import { el, fragment, qs } from '../lib/dom.js';
const STYLE = '<!doctype html><style>body{margin:0;padding:14px;font:16px/1.5 system-ui;background:#131819;color:#e4ece9}.w{padding:12px;border-radius:8px;background:#3ecf8e;color:#052518;font-weight:700}</style>';
const START = '<h1 style="font-size:1.2rem;margin:0">My article</h1><div><?start name="widget">Loading widget…<?end></div><p>This text was ready right away.</p>';
const PATCH = '<template for="widget"><div class="w">The slow widget arrived!</div></template>';
export function mount(host) {
    host.append(fragment(`
    <div class="demo-controls"><button class="btn btn--primary" type="button">Load the page slowly</button></div>
    <div class="oos-stage"></div>
    <p class="demo-hint">The widget’s HTML comes last, two seconds later, yet lands near the top.</p>`));
    const stage = qs(host, '.oos-stage');
    let timer = 0;
    const load = () => {
        window.clearTimeout(timer);
        const frame = el('iframe', { attrs: { title: 'Page that streams in two parts' } });
        stage.replaceChildren(frame);
        const doc = frame.contentDocument;
        if (!doc)
            return;
        // Keeping the document open feeds the parser in chunks, like a slow server.
        doc.open();
        doc.write(STYLE + START);
        timer = window.setTimeout(() => {
            doc.write(PATCH);
            doc.close();
        }, 2000);
    };
    qs(host, 'button').addEventListener('click', load);
    load();
}
