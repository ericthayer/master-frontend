export const details2026 = {
    'focusgroup': {
        uses: ['Text editor toolbars', 'Tab lists', 'Segmented controls'],
        notes: [
            'Pressing Tab goes to the next group, and the arrow keys move inside a group.',
            'It remembers the last item used, unless you add nomemory.',
            'It can fill in basic accessibility roles when none are set.',
        ],
        ask: 'How many times do I have to press Tab to get past our toolbar?',
    },
    'customizable-select-listbox': {
        uses: ['Filter panels', 'Column pickers for tables', 'Choosing several tags at once'],
        notes: [
            'It’s simpler to style than the dropdown kind because there is no button or popup.',
            'Groups can have a real heading, using <legend>.',
            'On desktop, picking several items in a native list may need Ctrl or Cmd held down. Test it with people.',
        ],
        ask: 'Could our filter list be a native multi-select?',
    },
    'respect-overscroll-behavior-on-non-scrollable-scroll-containers': {
        uses: ['Modals and drawers', 'Chat panels in a corner', 'Maps inside a page'],
        notes: [
            'The setting existed before, but it only worked when the box had something to scroll.',
            'The backdrop has to be made a scroll container too, with overflow: hidden.',
            'The old fix, locking scroll on the page, often causes a small sideways jump.',
        ],
        ask: 'Does the page move behind our modals on a phone?',
    },
    'scroll-triggered-animations': {
        uses: ['Section reveals on marketing pages', 'Charts that draw when they appear', 'Counters and highlights'],
        notes: [
            'Scroll-triggered means it plays by time once triggered. Scroll-driven means scrolling moves it frame by frame.',
            'You choose what happens on the way out: reverse, pause or stay.',
            'Respect reduced motion, and never hide content that depends on the animation to show up.',
        ],
        ask: 'Can our reveal-on-scroll effects drop their JavaScript?',
    },
    'scroll-state-scrolled-support': {
        uses: ['Mobile headers', 'Bottom toolbars', '“Back to top” buttons'],
        notes: [
            'It remembers the last direction, so the bar stays hidden when scrolling stops.',
            'It extends the scroll-state queries from 2025.',
            'Make sure the bar comes back when someone tabs into it with a keyboard.',
        ],
        ask: 'Does our header hide on scroll, and does it return for keyboard users?',
    },
    'element-scoped-view-transitions': {
        uses: ['Sorting or filtering a list', 'Swapping content in one card', 'Two animations running at once'],
        notes: [
            'A page-level transition freezes the whole page while it runs. This one leaves the rest usable.',
            'Open popovers stay on top instead of being covered.',
            'Several can run at the same time.',
        ],
        ask: 'Do our list animations block clicks elsewhere?',
    },
    'csspseudoelement-objects': {
        uses: ['Badges on buttons', 'Click areas drawn in CSS', 'Detecting clicks on a dialog’s backdrop'],
        notes: [
            'A pseudo-element is a decoration that CSS adds and the HTML doesn’t contain.',
            'Keyboard and screen reader users can’t reach a pseudo-element on its own. Use a real button for real actions.',
            'Later versions also cover the dialog backdrop, scroll markers and view transitions.',
        ],
        ask: 'Is anything clickable here drawn only in CSS?',
    },
    'the-named-timeline-range-scroll': {
        uses: ['Chapter progress in long articles', 'Side navigation that fills up as you read', 'Reveals that never play backwards'],
        notes: [
            'Older ranges only cover the time a section is visible. scroll covers the full page.',
            'It works for both scroll-driven and scroll-triggered animations.',
            'Progress bars like these are decoration. Hide them from screen readers.',
        ],
        ask: 'Can our reading progress bar track chapters?',
    },
    'css-scroll-axis-lock': {
        uses: ['Maps', 'Whiteboards and canvases', 'Zoomed-in photos'],
        notes: [
            'Axis locking helps on normal pages, because it stops sideways drift while reading. Only turn it off for 2D surfaces.',
            'It keeps the browser’s own smooth scrolling and momentum.',
            'You’ll feel it on a touchscreen or trackpad, not with a mouse wheel.',
        ],
        ask: 'Does panning our map feel sticky on a phone?',
    },
    'scroll-marker-group-modes': {
        uses: ['Tabs: product details, specs and reviews', 'Links: a photo gallery or article index', 'Onboarding steps'],
        notes: [
            'In tabs mode, slides you can’t see are hidden from the keyboard and from screen readers.',
            'In links mode, every marker is its own Tab stop.',
            'Choose by meaning. If people switch between views of one thing, use tabs.',
        ],
        ask: 'Are these dots tabs or links?',
    },
    'css-navigation-source': {
        uses: ['Grid to detail pages, like this playground', 'Search results to a product', 'A loading state on the link that was clicked'],
        notes: [
            'It matches for as long as the navigation is running.',
            'It only works on the page you are leaving. Going back still needs a small script, and this demo has one.',
            'Older browsers fall back to a plain cross-fade.',
        ],
        ask: 'Can our listing page morph into the detail page without a script for each card?',
    },
    'media-element-state-pseudo-classes': {
        uses: ['Custom video players', 'Podcast episode lists that mark what’s playing', 'A “tap to unmute” label'],
        notes: [
            ':buffering and :stalled are loading states, so :playing still matches at the same time.',
            'Together with :has(), a player can restyle everything around the video.',
            'Pair state colors with an icon or a word.',
        ],
        ask: 'Have we designed the buffering and stalled states?',
    },
    'single-axis-scroll-containers': {
        uses: ['Pricing and comparison tables', 'Schedules', 'Spreadsheet-like views'],
        notes: [
            'Before, any box that scrolled sideways also became a vertical scroller, which broke sticky headers.',
            'The header sticks to the page while the first column sticks to the table.',
            'It changes how existing pages behave, so it’s worth checking tables you already have.',
        ],
        ask: 'Can the header row stay in view on our wide tables?',
    },
    'css-anchor-positioning-with-transforms': {
        uses: ['Tooltips on cards that zoom on hover', 'Labels on draggable items', 'Menus attached to animated buttons'],
        notes: [
            'Before this change, labels stayed where the element was before it moved.',
            'The label follows the outer box of a rotated element, so leave some room.',
            'Nothing changes in the code. The browser’s behavior is what changed.',
        ],
        ask: 'Do our tooltips drift when the thing under them animates?',
    },
    'column-wrapping-for-multicol': {
        uses: ['Long-form articles', 'Glossaries and link lists', 'Page-by-page reading views'],
        notes: [
            'Set the column height to less than the screen, so each row can be read without scrolling back.',
            'A gap between rows makes the reading order clear.',
            'It can combine with scroll snapping to make pages.',
        ],
        ask: 'Would columns make this long page easier to read?',
    },
    'meta-name-text-scale': {
        uses: ['Any site people read on a phone', 'Forms and account pages', 'Design systems with rem-based type'],
        notes: [
            'It works when sizes are set in rem or em. Text set in px won’t grow.',
            'Chrome DevTools can imitate a larger text size, in the Rendering tab.',
            'Draw your key screens at a larger text size as well, and look for clipped labels.',
        ],
        ask: 'What happens to our layout at 150% text size?',
    },
    'css-border-shape': {
        uses: ['Step indicators and breadcrumbs', 'Speech bubbles', 'Stamps, seals and badges'],
        notes: [
            'corner-shape changes only the corners. border-shape can change the whole outline.',
            'Give it two shapes and the browser fills the space between them, for cutouts and uneven borders.',
            'Shadows follow the shape, which clip-path can’t do.',
        ],
        ask: 'Is this shape an image today? Could it be a border?',
    },
    'css-contrast-color': {
        uses: ['Tags with colors picked by users', 'White-label themes', 'Avatars with initials'],
        notes: [
            'It only returns black or white. Mix the result with your brand color if you want something softer.',
            'It uses the WCAG 2 contrast formula, which can feel off on mid-tones.',
            'It helps with contrast but doesn’t replace checking it.',
        ],
        ask: 'Do we store a text color for every background color?',
    },
    'css-gap-decorations': {
        uses: ['Card grids with dividers', 'Calendars', 'Newspaper-style layouts'],
        notes: [
            'Lines sit in the middle of the gap and don’t push anything around.',
            'You can choose how lines meet at crossings, and whether they show next to empty cells.',
            'Lines can alternate, such as solid then dashed.',
        ],
        ask: 'Are our grid dividers borders on each card?',
    },
    'css-text-fit-property': {
        uses: ['Poster and campaign headlines', 'Big numbers in dashboards', 'Card titles in many languages'],
        notes: [
            'A limit, such as 200% or 60%, keeps text from getting huge or too small to read.',
            'consistent scales all lines together, and per-line scales each one.',
            'Test with the longest and shortest real text you have.',
        ],
        ask: 'What’s the longest headline this has to hold?',
    },
    'css-flex-wrap-balance': {
        uses: ['Tags and filter chips', 'Logo walls', 'Button groups'],
        notes: [
            'It keeps the lowest number of rows, then evens them out.',
            'For text, the matching feature is text-wrap: balance.',
            'Older browsers simply wrap as before, so it’s safe to add.',
        ],
        ask: 'Can we balance the chips on this page?',
    },
    'color-alpha-function': {
        uses: ['Hover and pressed tints', 'Soft borders', 'Overlays on photos'],
        notes: [
            'It can also scale an opacity the color already has.',
            'Contrast changes with whatever is behind a see-through color, so check it on real backgrounds.',
            'It can cut down the number of tint tokens you maintain.',
        ],
        ask: 'How many of our color tokens are the same color at another opacity?',
    },
    'responsively-sized-iframes': {
        uses: ['Comment widgets', 'Social posts', 'Forms from another service'],
        notes: [
            'Both sides have to agree. The embedded page says which sites may size it.',
            'The browser sizes it once on load. The embed must ask again if it changes.',
            'In our testing with Chromium 159, the meta tag only worked with an allow-origins value.',
        ],
        ask: 'Which of our embeds have a scrollbar inside them?',
    },
    'css-margin-trim': {
        uses: ['Cards filled with editor content', 'Modals', 'Email-style article blocks'],
        notes: [
            'It only touches the outer edges. Space between items stays.',
            'You can trim just the start or just the end.',
            'It replaces the usual “no margin on the last child” rule.',
        ],
        ask: 'Why is there extra space at the bottom of this card?',
    },
    'better-feature-detection-with-at-rule-and-named-feature': {
        uses: ['Rolling out a new layout step by step', 'Planning fallbacks in a design spec', 'Checking what a customer’s browser can do'],
        notes: [
            '@supports has been around for years. These two checks fill its gaps.',
            'named-feature() uses a fixed list of names set by the browser.',
            'A “no” can also mean the browser doesn’t know the check itself.',
        ],
        ask: 'What do people see in browsers without this feature?',
    },
    'css-light-dark-with-image-values': {
        uses: ['Hero backgrounds', 'Empty-state illustrations', 'Subtle gradients behind content'],
        notes: [
            'Both values must be the same kind: two colors or two images.',
            'It follows the color scheme of the element, so one section can stay dark on a light page.',
            'Set color-scheme, or the light value is always used.',
        ],
        ask: 'Do our illustrations have a dark version?',
    },
    'animationevent-animation': {
        uses: ['Play and pause controls', 'Chained motion sequences', 'Debugging a complex animation'],
        notes: [
            'Before this, scripts had to guess which animation had fired by its name.',
            'It also works for transitions and for animations on CSS decorations.',
            'Moving content that lasts more than five seconds needs a way to pause it.',
        ],
        ask: 'Can people pause this animation?',
    },
    'the-opaquerange-interface': {
        uses: ['Search with filters', 'Mentions and hashtags', 'Marking a mistake in a field'],
        notes: [
            'Before, teams stacked a fake copy of the text behind the input to color it.',
            'It can also tell you where a word is, so a suggestion menu can open under it.',
            'Color is only a hint here. Explain errors in text as well.',
        ],
        ask: 'Is our search field a real input or a lookalike?',
    },
    'css-random': {
        uses: ['Confetti and particles', 'Scattered photo collages', 'Background patterns'],
        notes: [
            'Without a key, everything gets its own value. A shared key keeps things in step.',
            'A step can limit results to round numbers, such as every 15 degrees.',
            'Values can change on reload, so don’t use it where the layout must be the same each time.',
        ],
        ask: 'Where would a little variety help this pattern?',
    },
    'the-revert-rule-keyword': {
        uses: ['Component variants', 'Overrides on a single page', 'Cleaning up old styles'],
        notes: [
            'revert undoes all of a site’s styles for a property, and revert-layer undoes one layer. revert-rule undoes only the current rule.',
            'It works on any property.',
            'It goes back to whatever matched before, so the result depends on the other rules.',
        ],
        ask: 'Are we repeating base values just to undo a variant?',
    },
    'out-of-order-streaming': {
        uses: ['Dashboards with one slow widget', 'Product pages with live stock', 'Large menus that aren’t needed at first'],
        notes: [
            'The placeholder is a natural spot for a skeleton screen.',
            'Give the placeholder the same size as the final content, so the page doesn’t jump.',
            'Doing this used to take JavaScript or a framework.',
        ],
        ask: 'Which part of this page is the slowest, and can the rest show first?',
    },
    'renewed-html-insertion-streaming-methods': {
        uses: ['Comments and reviews', 'Rich text from an editor', 'Loading long content bit by bit'],
        notes: [
            'Methods with “Unsafe” in the name skip the cleaning step.',
            'The cleaning removes scripts and click handlers but keeps basic formatting.',
            'Decide which formatting users may use, and design for it.',
        ],
        ask: 'How do we clean HTML that comes from users?',
    },
    'html-in-canvas': {
        uses: ['Creative tools and editors', 'Product configurators in 3D', 'Games with menus and forms'],
        notes: [
            'Text stays selectable, searchable and readable by screen readers.',
            'Three.js, Babylon.js, PlayCanvas and PixiJS are adding support.',
            'For most sites, normal HTML is still the simpler choice.',
        ],
        ask: 'Can people select the text or tab to the buttons in this canvas?',
    },
};
