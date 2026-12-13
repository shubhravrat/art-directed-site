# Slop rules

Machine form: [references/slop-rules.yaml](../references/slop-rules.yaml). Source table: [slop-rules-source.txt](../slop-rules-source.txt). Red fails on any instance. Yellow fails above its threshold and can be waived in DESIGN.md only when the rule carries `waivable: true`. White is report-only. Absence checks run only for sites that take signups or payment (terms, privacy, demo) or load async data (skeleton).

| id | severity | detect | threshold | waivable | don't | do |
|---|---|---|---|---|---|---|
| italic-word | red | regex | 0 | no | One italic word in the headline, usually an adverb | Cut the word, or give it weight or size, not slant |
| sparkle | red | regex | 0 | no | Sparkle icons or ✨ labelling anything | Icon of the actual operation, or nothing |
| word-quiet | red | regex | 0 | no | "Quiet", "quietly" as a mood claim | State the mechanism that produces the quiet |
| pulsing-dot | red | regex | 0 | no | Pulsing green dot hard-coded as "live" | Bind to real state with all states, or a static label |
| hero-glow | red | regex | 0 | no | Blurred colour blobs behind the headline | Fix the emptiness with real content or scale |
| instrument-serif | red | regex | 0 | no | Instrument Serif | A serif chosen for the voice, with the reason stated |
| pill-above-headline | red | regex | 0 | no | Rounded pill or badge above the h1 | Delete; news goes in a banner or the headline |
| fake-stats | red | regex | 0 | no | Round unsourced numbers (99.9%, 10x, 2.3M) | Source inline or cut; describe the mechanism |
| harsh-gradients | red | regex | 0 | no | Violet→cyan gradients, gradient text | Flat brand colour or near-neighbour hues |
| rainbow | red | regex | 0 | no | Full-spectrum colour, conic gradients, hue-rotate | Hue encodes state or category; one or two decorative hues |
| emoji | red | regex | 0 | no | Emoji as UI glyphs | Real icons on the design grid, or nothing |
| liquid-glass | red | regex | 0 | yes | backdrop-blur panels over flat colour | Solid surfaces with a border; glass only over layered content |
| em-dash | red | regex | 0 | no | Em dashes in copy | Period, colon, parentheses; rewrite the sentence |
| fake-testimonials | red | regex | 0 | no | Invented quotes, Jane Doe, pravatar, Lorem ipsum | Zero testimonials until one real linkable one exists |
| bento-grid | red | regex | 0 | yes | Mismatched col-span tiles holding an icon and four words | Plain list or two columns unless tiles hold real shots |
| terminal-window | red | regex | 0 | no | Traffic-light dots over a fake npm install | Record a real session, or cut it |
| not-x-its-y | red | regex | 0 | no | "It's not X, it's Y" framing | Say what it is on the first try |
| purple-black | red | regex | 0 | no | Violet accents on near-black | Derive colour from the subject's domain |
| radial-orbs | red | regex | 0 | no | Blurred circles floating behind content | Delete; depth from content, type scale, grounds |
| arrows | yellow | regex | 2 | no | Arrow glyph on every button | Arrow only on links that leave the page or advance a flow |
| dots | yellow | regex | 2 | no | Middots gluing words or metadata | A real list, table, or definition list |
| eyebrow | yellow | regex | 2 | no | Uppercase letterspaced label above every heading | Delete; fix the heading |
| cream | yellow | regex | 0 | yes | Default warm off-white ground | Commit: true white, a real tint, or a dark ground |
| card-everything | yellow | regex | 6 | no | Every block a rounded bordered shadowed card | Cards only for separate equivalent objects; else rules and spacing |
| numbered-sections | yellow | regex | 3 | no | 01 / 02 / 03 on unordered sections | Number only real sequences |
| left-border | yellow | regex | 2 | no | Coloured left border on every emphasised block | One real callout or quote at most |
| three-cards | yellow | regex | 2 | no | Exactly three icon cards in a row | Count what you have; two blocks, a table, a list |
| word-real | yellow | regex | 1 | no | "Real" as an anti-claim | Name the specificity |
| two-word-sentences | yellow | regex | 1 | no | Staccato two-word fragments in a row | One sentence with subject, verb, object |
| scroll-fade | yellow | regex | 0 | yes | Sections fading in on scroll | Content present on arrival; motion only where something changed |
| dither | yellow | regex | 0 | yes | Dither, noise, halftone textures with no reason | Texture only when the subject is print, hardware, retro |
| lucide-default | yellow | regex | 1 | no | Default 24px stroke-2 Lucide set everywhere | Restroke and resize to the type; replace meaningful icons |
| pure-white | yellow | regex | 5 | no | bg-white on every section, undecided | Choose a ground value for a reason |
| drop-shadows | yellow | regex | 4 | no | shadow-lg on static sections | Shadow only on things that float |
| inter-font | yellow | regex | 0 | yes | Inter as the whole type system | Pair with a display face with a position, or pick a grotesque with character |
| checkmark-bullets | yellow | regex | 3 | no | Walls of ✓ bullets | Plain bullets or prose; ticks only in a comparison with crosses |
| three-tiers | yellow | regex | 0 | no | Free / Pro / Enterprise with "Most popular" | Price what is actually sold |
| soft-radius | yellow | regex | 8 | no | One large radius on every element | Radius scale tied to element size |
| dot-grid | yellow | regex | 0 | no | Graph-paper dot backgrounds | Flat colour or a real image; let alignment show the grid |
| animated-arrows | yellow | regex | 1 | no | Arrow nudging right on hover everywhere | At most one primary CTA, or static |
| hover-animations | yellow | regex | 5 | no | Scale, lift and transition-all on non-interactive things | Hover only on clickable things; transition named properties |
| neon | yellow | regex | 2 | no | Max-saturation hues, glowing text-shadow | Desaturate, raise lightness; one neon accent at most |
| pastel | yellow | regex | 4 | no | One -100 tint of every hue | Narrow hue range, vary lightness and chroma |
| testimonial-shape | white | regex | 3 | no | Testimonial-shaped data; verify people are real | Confirm sources; if any invented, cut all |
| uniform-section-rhythm | white | visual | 0 | no | Every section the same height, same padding, same centred heading over a row of equal blocks | Vary density and height; one dense section, one sparse; let one section break the column |
| no-focal-point | white | visual | 0 | no | Squint test shows no single dominant element per screen | One element per viewport is largest, darkest or most saturated; everything else steps down |
| category-generic | white | visual | 0 | no | Page passes as a generic SaaS landing page or as a competitor's site after a logo swap | Signature element from the subject's own world; palette, type and layout derived from the concept |
| no-tos | red | absence | 0 | no | No terms page on a site taking signups or payment | Write real terms, link in the footer |
| no-privacy | red | absence | 0 | no | No privacy or Impressum page on a site taking signups or payment | Write one matching what is collected |
| no-skeleton | yellow | absence | 0 | no | Async data with no loading state | Skeletons sized like the content |
| no-demo | red | absence | 0 | no | Product never shown | One honest screenshot or capture |

Counts: red/regex 19, yellow/regex 24, white/regex 1, white/visual 3, red/absence 3, yellow/absence 1. Total 51.
