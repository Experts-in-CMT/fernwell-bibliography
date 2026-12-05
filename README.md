# Fernwell Bibliography

A WordPress block for bibliographies and reference lists with proper hanging indents: the first line of each entry sits flush left and the wrapped lines hang in beneath the text. Numbered or unnumbered, with a jump-to anchor on every numbered entry.

No build step, no dependencies, static-save output.

## Features

- **Numbered or unnumbered.** Real ordered-list numbers that auto-renumber, or a plain author-date hanging indent (APA / MLA / Chicago).
- **Begin numbering anywhere.** Start the count at any number (native `<ol start>`) to continue a bibliography across sections; anchors follow the displayed number.
- **Adjustable indent and spacing.** Control the hanging-indent depth, indent the whole block to match your layout, and the space between entries. Standard Typography and Dimensions (margin/padding) supports are on too.
- **One flowing list.** Type or paste the whole bibliography into one block; Enter starts a new entry. Italics and links work inside an entry.
- **Jump-to anchors.** Every numbered entry gets an id echoing its number (`#1`, `#2`, …) so a citation number linked in the article body can jump to the matching reference. Optional prefix for `#ref-2`-style ids.
- **Durable.** Saved as plain HTML; published bibliographies keep rendering across editor updates, and even survive the plugin being deactivated (only the anchors drop off).

## Installation

Copy the `fernwell-bibliography` folder into `wp-content/plugins/` and activate it from the Plugins screen.

Requires WordPress 6.4+ and PHP 7.4+.

## Usage

1. Add the **Fernwell Bibliography** block to a post.
2. Type or paste your references, one per line (Enter starts a new entry).
3. In the block's **Bibliography** panel, choose the list style (numbered / unnumbered), the begin-numbering-at value, the indent depth, the block indent, and the space between entries.
4. For numbered lists, link a citation number in your article body to `#N` (or `#prefixN`) to jump the reader to entry _N_.

## How it works

The block is a `<div class="hanging-indent">` wrapping a single `RichText` (`multiline="li"`) list (`<ol>` numbered, `<ul>` unnumbered). The hanging indent is pure CSS driven by custom properties written inline on the wrapper:

- `--hanging-indent-depth`: how far wrapped lines hang in
- `--hanging-indent-gap`: vertical space between entries
- `--hanging-indent-block`: optional indent for the whole block
- `--hanging-indent-start`: seeds the numbered counter when a list begins above 1

The per-entry `id` attributes are **not** stored in post content. They are added at render time by a small PHP pass (`WP_HTML_Tag_Processor`), so the saved markup stays a clean, durable list: deactivate the plugin and the bibliography still renders, just without the jump anchors.

## Development

Plain JavaScript against the global `wp.*` editor APIs, no JSX, bundler, or compile step. Edit the files under `block/` directly:

- `block/block.json`: block metadata and attributes
- `block/index.js`: editor UI and static `save()`
- `block/style.css`: front-end and shared styles (the hanging-indent mechanism)
- `block/editor.css`: editor-only tweaks

`fernwell-bibliography.php` registers the assets (versioned by file mtime) and adds the render-time anchor pass.

## License

Licensed under [GPL-2.0-or-later](LICENSE).
