=== Fernwell Bibliography ===
Contributors: fernwellgroup
Tags: bibliography, references, citation, hanging indent, footnotes
Requires at least: 6.4
Tested up to: 7.2
Requires PHP: 7.4
Stable tag: 1.0.1
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

A bibliography block with proper hanging indents, numbered or unnumbered, with an anchor on every numbered entry so citation links can jump to it.

== Description ==

Fernwell Bibliography adds a Gutenberg block for bibliographies and reference lists, formatted the way academic writing expects: each entry's first line sits flush left and the wrapped lines hang in beneath the text.

WordPress has no native way to do this, and faking it with spaces or line breaks falls apart the moment the text reflows. This block does it with real CSS, so the hang holds at any width, font size, or screen.

* **Numbered or unnumbered.** Numbered lists use real ordered-list numbers that renumber themselves when you add, remove, or reorder entries. Unnumbered lists give the plain author-date hanging indent used by APA, MLA, and Chicago.
* **Begin numbering anywhere.** Set the number the list starts at, so a bibliography split across sections keeps counting. The entry anchors follow the displayed number too.
* **Adjustable indent and spacing.** Set the hanging-indent depth, indent the whole block to line up with your layout, and control the space between entries.
* **One flowing list.** Type or paste your whole bibliography into a single block. Press Enter to start a new entry. Italics (for titles) and links (for DOIs) work inside an entry from the normal toolbar.
* **Jump-to anchors.** Every numbered entry gets an id echoing its number (`#1`, `#2`, …), so a citation number you link in the article body can jump straight to the matching reference. An optional prefix turns `#2` into `#ref-2` if you prefer.
* **Durable.** The list is saved as plain HTML, so published bibliographies keep rendering across editor updates, and even if the plugin is deactivated the list still shows as an ordinary numbered list.

There is no build step and no external dependencies.

== Installation ==

1. Upload the `fernwell-bibliography` folder to `/wp-content/plugins/`, or install the plugin through the Plugins screen in WordPress.
2. Activate the plugin through the **Plugins** screen.
3. In the post editor, add the **Fernwell Bibliography** block and type or paste your references, one per line. Adjust the list style, indent, and spacing in the block's **Bibliography** panel.

== Frequently Asked Questions ==

= How do I link a citation in my article to a reference? =

Set the block to **Numbered**. Each entry then gets an id that echoes its number, so linking a citation number in your article body to `#2` jumps the reader to entry 2. Use the **Anchor prefix** field if you want ids like `#ref-2` instead of `#2`.

= Can the numbering continue from an earlier list? =

Yes. Set **Begin numbering at** to the next number. Both the visible numbers and the per-entry jump anchors start from there, so a bibliography broken across sections stays consecutive.

= What's the difference between numbered and unnumbered? =

Numbered lists show ordered-list numbers (1, 2, 3, …) that renumber automatically. Unnumbered lists show no numbers, just the hanging indent, which is the style APA, MLA, and Chicago author-date references use.

= Can I put italics or links inside an entry? =

Yes. Select text inside an entry and use the normal formatting toolbar for italics (journal and book titles) and links (DOIs and URLs).

= Does it need a build step? =

No. The block is authored in plain JavaScript against the WordPress editor APIs, with no compile step, bundler, or external libraries.

= What happens if I deactivate the plugin? =

The bibliography still renders as an ordinary numbered or bulleted list, because the list is stored as plain HTML. Only the per-entry jump anchors go away.

== Screenshots ==

1. A numbered bibliography with hanging indents in a post.
2. The Bibliography panel: list style, begin numbering at, indent depth, block indent, space between entries, and the anchor prefix. Plus the standard Typography and Dimensions styles.
3. The block in the inserter, and its empty state: type or paste your references, one entry per line.

== Changelog ==

= 1.0.1 =
* Refined the plugin description.

= 1.0.0 =
* Initial release.
* Numbered and unnumbered hanging-indent bibliographies in a single flowing block.
* Begin-numbering-at control so a numbered list can continue across sections.
* Adjustable indent depth, whole-block indent, and space between entries.
* Standard Typography and Dimensions (margin, padding) support.
* Auto anchors on numbered entries (id echoes the displayed number), with an optional prefix.
* Italics and links inside entries via the standard toolbar.
* Static save with a render-time anchor pass, so content survives deactivation.

== Upgrade Notice ==

= 1.0.1 =
Documentation only; no functional changes.

= 1.0.0 =
Initial release.
