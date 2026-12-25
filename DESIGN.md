# Design direction

**Idea: read on paper, work on the cutting mat.** A studio desk has two surfaces. Reading happens on quiet paper. Making happens on a green cutting mat with a fine yellow grid. Every exercise on the site sits on the mat, so the learner always knows when it is their turn. Nothing else uses the mat color as a large surface.

**Second idea: the ruler.** A lesson's six steps are marks on a ruler. Progress fills the ruler. It is the only progress device inside a lesson.

## Color
- Paper `#f7f8f6`, sheet `#ffffff`, ink `#17211d`, soft ink `#4b5a53`, line `#d5dcd7`.
- Mat `#0f4f41` with grid lines in `#e9d66b` at low opacity. Blade yellow `#f4d03f` marks the one main action on the mat.
- Links and focus use mat green on paper and blade yellow on the mat.
- Feedback: strong green, weak red, partial amber. Always paired with a word, never color alone.
- Dark theme keeps the same roles: paper `#101715`, sheet `#18211e`, mat `#0b3a30`.

## Type
- Headings and interface: Schibsted Grotesk. Sturdy, a little editorial.
- Reading: Atkinson Hyperlegible Next, 18px, line height 1.6, measure 68 characters.
- Numbers, ruler marks and data: Atkinson Hyperlegible Mono.
- Sizes: 14, 16, 18, 22, 28, 38. Sentence case everywhere.

## Space and shape
- 4px base: 4, 8, 12, 16, 24, 32, 48, 72.
- Corners are 3px, like cut card. Lines, not shadows, separate things.
- Left-aligned. One column of reading. Wide layouts only for the mat.

## Motion
- 120 to 200ms, only to show that something changed. Off under reduced motion.

## Avoid
Gradients, glass, emoji as icons, rows of identical feature cards, everything centered.

Flawed practice screens live in a frame labeled "Flawed on purpose". Their controls are inert, so a flaw can never trap the keyboard.
