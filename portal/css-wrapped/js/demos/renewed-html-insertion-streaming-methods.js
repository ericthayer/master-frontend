import { el, fragment, qs, uid } from '../lib/dom.js';
export function mount(host) {
    const id = uid('ins');
    host.append(fragment(`
    <label for="${id}" class="demo-hint">HTML from an untrusted user</label>
    <textarea id="${id}" class="ins-input" rows="3" spellcheck="false">&lt;b&gt;Nice work!&lt;/b&gt; &lt;em&gt;Love it.&lt;/em&gt; &lt;button onclick="alert(1)"&gt;Free prize&lt;/button&gt;&lt;script&gt;steal()&lt;/script&gt;</textarea>
    <div class="demo-controls"><button class="btn btn--primary" type="button">Insert with setHTML()</button></div>
    <div class="ins-out demo-box" aria-live="polite"></div>
    <p class="demo-hint">What was kept:</p>
    <pre class="ins-source" tabindex="0" aria-label="Resulting HTML"></pre>
    <details><summary>HTML methods this browser has</summary><ul class="ins-methods"></ul></details>`));
    const input = qs(host, 'textarea');
    const out = qs(host, '.ins-out');
    const source = qs(host, '.ins-source');
    const insert = () => {
        if ('setHTML' in out && typeof out.setHTML === 'function')
            out.setHTML(input.value);
        else
            out.textContent = input.value;
        source.textContent = out.innerHTML;
    };
    qs(host, '.demo-controls button').addEventListener('click', insert);
    insert();
    const names = new Set();
    for (const proto of [Element.prototype, CharacterData.prototype]) {
        for (const name of Object.getOwnPropertyNames(proto))
            if (/HTML(?:Unsafe)?$/.test(name))
                names.add(name);
    }
    qs(host, '.ins-methods').append(...[...names].sort().map((n) => el('li', { text: n })));
}
