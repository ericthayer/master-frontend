export const details2025 = {
    'invoker-commands': {
        uses: ['Opening dialogs, drawers and menus from a button', 'Clickable component docs and prototypes', 'Close buttons inside a modal'],
        notes: [
            'Built-in commands include show-modal, close, show-popover, hide-popover and toggle-popover.',
            'Your own commands start with two dashes, such as --celebrate. Those still need a little JavaScript to do something.',
            'A polyfill exists for older browsers.',
        ],
        ask: 'Can our dialog buttons use command and commandfor instead of click handlers?',
    },
    'dialog-light-dismiss': {
        uses: ['Quick pickers and previews that close with an outside click', 'Forms with unsaved work that should not close by accident', 'Legal or payment steps that need a clear choice'],
        notes: [
            'A dialog opened with showModal() closes on Esc by default, even without closedby.',
            'Spec the dismiss behavior for each modal. “any” suits low-risk content, “none” suits steps with something to lose.',
            'Always include a visible close button. Not everyone knows about Esc or outside clicks.',
        ],
        ask: 'Which closedby value does each of our modals use, and is it what the design calls for?',
    },
    'popover-hint': {
        uses: ['Tooltips on items inside an open menu', 'Link previews', 'Short help text next to a form field'],
        notes: [
            'The three types are auto (closes others), manual (closes only when told to) and hint (short-lived, leaves menus and panels open).',
            'It pairs well with interest invokers, which open the hint on hover or focus.',
            'Keep hints short, and never put the only copy of important information in one.',
        ],
        ask: 'Do our tooltips close an open menu today?',
    },
    'customizable-select': {
        uses: ['Country pickers with flags', 'Plan or theme pickers with a description under each name', 'Matching dropdowns to your design system'],
        notes: [
            'The list opens above everything else on the page and flips when there is no room below.',
            'Options can hold images and text, but not links or buttons.',
            'You can show less in the closed button than in the list, by hiding parts of <selectedcontent>.',
        ],
        ask: 'Could we replace our custom dropdown with a styled native select?',
    },
    'scroll-marker-button': {
        uses: ['Image galleries', 'Onboarding steps', 'Product carousels'],
        notes: [
            'The browser disables an arrow when there is nothing left to scroll that way.',
            'A scroll button moves about 85% of the visible area.',
            'Give each arrow a text label in the CSS, so screen readers announce something useful.',
        ],
        ask: 'Does our carousel library do anything these built-in controls don’t?',
    },
    'scroll-target-group': {
        uses: ['Tables of contents in long docs', 'Settings pages with a side menu', 'One-page sites with a sticky nav'],
        notes: [
            'You write the links yourself, so you have full control over how they look.',
            'It uses the same “current item” selector as carousel dots, :target-current.',
            'Don’t rely on color alone for the active link. Add weight or a bar.',
        ],
        ask: 'Can our docs sidebar highlight the current section without a script?',
    },
    'anchored-container-queries': {
        uses: ['Tooltip arrows', 'Menus whose corner radius changes when they open upward', 'Callouts that shift their pointer near a screen edge'],
        notes: [
            'It builds on CSS anchor positioning, which places one element next to another.',
            'The query reacts to which fallback position the browser picked, not to screen size.',
            'Design all the flipped states. The browser will use them.',
        ],
        ask: 'What do our tooltips look like when they flip?',
    },
    'interest-invokers': {
        uses: ['Profile hover cards', 'Product callouts on a photo', 'Previewing a link before opening it'],
        notes: [
            'It works on links as well as buttons, so hover can preview while a click still navigates.',
            'The default delay is half a second. interest-delay changes it.',
            'Touch users may not discover it, so keep the main action on tap.',
        ],
        ask: 'How do our hover cards behave with a keyboard or on a phone?',
    },
    'scroll-state-queries': {
        uses: ['Sticky headers that gain a shadow', 'Carousels that spotlight the centered card', '“Scroll for more” hints that disappear at the end'],
        notes: [
            'There are three states to test here: stuck, snapped and scrollable.',
            'The styles apply to things inside the watched element, not to the element itself.',
            'Changes can use normal CSS transitions, so they can fade instead of snapping.',
        ],
        ask: 'Is there a scroll script we could remove by using these queries?',
    },
    'tree-counting-functions': {
        uses: ['Lists that appear one item after another', 'Color ramps across a set of tags', 'Items arranged around a circle'],
        notes: [
            'The count updates by itself when items are added or removed.',
            'sibling-index() starts at 1, so subtract 1 when the first item should have no delay.',
            'Cap long staggers. By item 20, a delay per item feels slow.',
        ],
        ask: 'Are our staggered lists numbered by hand today?',
    },
    'scrollintoview-container': {
        uses: ['Thumbnail strips under a gallery', 'Tabs that scroll sideways on phones', 'Jumping to a step inside a panel'],
        notes: [
            'This is a JavaScript option, not CSS.',
            'The problem it solves shows up when a scroller sits inside a page that also scrolls.',
            'Smooth scrolling should be turned off for people who ask for reduced motion.',
        ],
        ask: 'Does the page jump when someone uses our carousel controls?',
    },
    'nested-view-transition-groups': {
        uses: ['Cards that expand into a detail view', 'Card flips in 3D', 'Images cropped by a rounded frame'],
        notes: [
            'Without it, each named element animates on its own layer above the page, so clipping is lost.',
            'Setting it up takes two parts: nest the group, then add the clipping back.',
            'This playground’s own page transitions use the simpler, un-nested kind.',
        ],
        ask: 'Do our expanding cards lose their rounded corners mid-animation?',
    },
    'dom-state-preserving-move': {
        uses: ['Moving a playing video into a corner player', 'Rearranging dashboard widgets', 'Reordering a list while a field is focused'],
        notes: [
            'Moving an iframe the old way reloads it, and a playing video loses its place.',
            'Running CSS animations also carry on instead of restarting.',
            'People see no visual change. What they notice is that nothing resets.',
        ],
        ask: 'What resets when someone rearranges widgets in our product?',
    },
    'advanced-attr-function': {
        uses: ['Star ratings', 'Progress bars', 'Tags colored by a value in the HTML'],
        notes: [
            'You say which type to expect, such as a number, color or length, and can give a fallback.',
            'Keep the value readable for screen readers too. A styled attribute is not announced by itself.',
            'It can also give each card a unique view transition name from its id.',
        ],
        ask: 'Which of our components have a class for every value that could be one attribute?',
    },
    'toggleevent-source': {
        uses: ['Cookie banners', 'Confirm and cancel dialogs', 'Learning which entry point opens a panel'],
        notes: [
            'The source is only set when a control opened or closed the element. Pressing Esc has no source button.',
            'This demo uses a cookie banner, like the one on the CSS Wrapped page.',
            'It helps answer “which button did people use?” with less tracking code.',
        ],
        ask: 'Can we tell which button closed this dialog in our analytics?',
    },
    'text-box-features': {
        uses: ['Buttons and badges', 'Large headlines next to an image', 'Icon and label pairs'],
        notes: [
            '“cap” trims to the top of capital letters and “alphabetic” trims to the baseline.',
            'Trimmed text takes up less space, so padding values may need to go up when you adopt it.',
            'Figma has a similar setting, vertical trim, so the two can finally match.',
        ],
        ask: 'Can we turn on text-box trimming for buttons, and update the padding tokens with it?',
    },
    'shape-function': {
        uses: ['Wavy or slanted section edges', 'Image frames', 'Badges and ribbons'],
        notes: [
            'Percentages stretch with the element, and fixed units keep a curve the same height at every width.',
            'Clipping cuts off borders and shadows. For those, look at border-shape.',
            'You can drive the curve from a custom property and animate it.',
        ],
        ask: 'Can this section edge be a CSS shape instead of an exported SVG?',
    },
    'if-statements': {
        uses: ['Component sizes and variants', 'A small tweak for landscape screens', 'Trying a new value only where it’s supported'],
        notes: [
            'It can test three things: media(), supports() and style().',
            'The first condition that is true wins, and else catches everything left over.',
            'Keep one plain fallback line above it for browsers that don’t know if().',
        ],
        ask: 'Would our component variants be easier to read as one property with conditions?',
    },
    'custom-functions': {
        uses: ['Tints and shades from one brand color', 'Fluid type sizes', 'Corner radius rules that change near the screen edge'],
        notes: [
            'Function names and arguments start with two dashes.',
            'Arguments can have default values.',
            'A shared name for a formula is worth documenting next to your tokens.',
        ],
        ask: 'Which formulas do we copy and paste in our CSS?',
    },
    'expanded-range-syntax': {
        uses: ['Status colors by score', 'Low, medium and high stock labels', 'Weather or usage cards'],
        notes: [
            'Values need a type, such as a percentage, before the browser can compare them.',
            'The same comparisons work inside if().',
            'Pair color changes with text or an icon, so the state doesn’t depend on color.',
        ],
        ask: 'Could one number drive these states instead of a class for each?',
    },
    'stretch-sizing-keyword': {
        uses: ['Full-height side panels', 'Inputs that fill a row but keep a margin', 'App shells with an inset main area'],
        notes: [
            '100% ignores margins, so the element ends up too big by the size of the margins.',
            'stretch sizes the element including its margins.',
            'It works for both width and height.',
        ],
        ask: 'Is this scrollbar here because something is 100% plus a margin?',
    },
    'corner-shape': {
        uses: ['Squircle app icons and avatars', 'Ticket and coupon edges', 'Chamfered tags'],
        notes: [
            'It needs a border-radius. That sets the size of the corner, and corner-shape sets its form.',
            'Each corner can have its own shape.',
            'superellipse() covers everything between the named shapes, and shapes can animate.',
        ],
        ask: 'Our icons use squircles in Figma. Do they in the product?',
    },
};
