/**
 * Hanging Indent — editor registration (no-build, global wp.* APIs).
 *
 * Static-save block: save() emits a wrapper <div> whose child is a plain
 * <ol>/<ul>, with the hanging indent in CSS (driven by custom properties) so
 * published bibliographies survive editor updates. Numeric anchors are added at
 * render time on the server (see hanging-indent.php), never baked into storage.
 *
 * Why the wrapper <div>: RichText `multiline` puts useBlockProps (the block's
 * class + inline CSS vars) on the editable <li>, leaving the <ol>/<ul> bare in
 * the editor — so a class on the list can't be styled consistently between the
 * canvas and the front end. Putting useBlockProps on a <div> block-root and
 * targeting `.hanging-indent > ol/ul` makes both contexts structurally identical.
 */
( function ( blocks, element, blockEditor, components, i18n ) {
	'use strict';

	var el = element.createElement;
	var __ = i18n.__;
	var sprintf = i18n.sprintf;

	var useBlockProps = blockEditor.useBlockProps;
	var RichText = blockEditor.RichText;
	var InspectorControls = blockEditor.InspectorControls;

	var PanelBody = components.PanelBody;
	var SelectControl = components.SelectControl;
	var RangeControl = components.RangeControl;
	var TextControl = components.TextControl;

	/**
	 * Build the block-root <div> props + the child list's tag/attrs from
	 * attributes. Used by BOTH edit and save so they can never diverge.
	 */
	function listProps( attrs ) {
		var plain = attrs.listType === 'plain';
		var tag = plain ? 'ul' : 'ol';
		var indent = typeof attrs.indent === 'number' ? attrs.indent : 2.5;
		var gap = typeof attrs.gap === 'number' ? attrs.gap : 0.75;
		var start = typeof attrs.start === 'number' && attrs.start > 0 ? Math.floor( attrs.start ) : 1;
		var blockIndent = typeof attrs.blockIndent === 'number' && attrs.blockIndent > 0 ? attrs.blockIndent : 0;

		// CSS custom properties live on the block-root <div>; the list and its
		// items inherit them (custom properties inherit).
		var style = {
			'--hanging-indent-depth': indent + 'em',
			'--hanging-indent-gap': gap + 'em'
		};
		if ( ! plain && start > 1 ) {
			style[ '--hanging-indent-start' ] = String( start - 1 );
		}
		// Optional whole-block indent; emitted only when set, so a block at 0
		// keeps minimal, unchanged markup.
		if ( blockIndent > 0 ) {
			style[ '--hanging-indent-block' ] = blockIndent + 'em';
		}

		return {
			tag: tag,
			// role="list" keeps list semantics when list-style is removed (Safari).
			role: 'list',
			// Native start attribute is emitted only above the default, so a
			// deactivated plugin still numbers correctly; kept off at 1 to avoid
			// re-validating existing content.
			start: ( ! plain && start > 1 ) ? start : undefined,
			className: 'hanging-indent',
			style: style
		};
	}

	function Edit( props ) {
		var attrs = props.attributes;
		var setAttributes = props.setAttributes;
		var lp = listProps( attrs );

		// useBlockProps on the block-root <div>, NOT on RichText.
		var blockProps = useBlockProps( { className: lp.className, style: lp.style } );

		var controls = el(
			InspectorControls,
			{},
			el(
				PanelBody,
				{ title: __( 'Bibliography', 'fernwell-bibliography' ), initialOpen: true },
				el( SelectControl, {
					label: __( 'List style', 'fernwell-bibliography' ),
					value: attrs.listType,
					options: [
						{ label: __( 'Numbered', 'fernwell-bibliography' ), value: 'numbered' },
						{ label: __( 'Unnumbered (hanging indent only)', 'fernwell-bibliography' ), value: 'plain' }
					],
					onChange: function ( v ) { setAttributes( { listType: v } ); }
				} ),
				attrs.listType !== 'plain'
					? el( TextControl, {
						label: __( 'Begin numbering at', 'fernwell-bibliography' ),
						type: 'number',
						min: 1,
						value: attrs.start,
						help: __( "The first entry's number (and its anchor). Use it to continue a list across sections.", 'fernwell-bibliography' ),
						onChange: function ( v ) {
							var n = parseInt( v, 10 );
							setAttributes( { start: ( isNaN( n ) || n < 1 ) ? 1 : n } );
						}
					} )
					: null,
				el( RangeControl, {
					label: __( 'Indent depth (em)', 'fernwell-bibliography' ),
					// em is relative to the text size; at the usual 16px, 1in = 96px,
					// so 0.5in = 48px = 3em. Show the live inch value as a guide.
					help: sprintf(
						__( 'How far wrapped lines hang in from the first line. ≈ %s in at a 16px text size (½ inch ≈ 3 em).', 'fernwell-bibliography' ),
						( Math.round( ( ( typeof attrs.indent === 'number' ? attrs.indent : 2.5 ) / 6 ) * 100 ) / 100 ).toFixed( 2 )
					),
					value: attrs.indent,
					min: 0,
					max: 6,
					step: 0.25,
					onChange: function ( v ) { setAttributes( { indent: typeof v === 'number' ? v : 2.5 } ); }
				} ),
				el( RangeControl, {
					label: __( 'Block indent (em)', 'fernwell-bibliography' ),
					help: __( 'Indent the whole block, e.g. to line it up with your theme’s list indentation.', 'fernwell-bibliography' ),
					value: attrs.blockIndent,
					min: 0,
					max: 6,
					step: 0.25,
					onChange: function ( v ) { setAttributes( { blockIndent: typeof v === 'number' ? v : 0 } ); }
				} ),
				el( RangeControl, {
					label: __( 'Space between entries (em)', 'fernwell-bibliography' ),
					value: attrs.gap,
					min: 0,
					max: 3,
					step: 0.25,
					onChange: function ( v ) { setAttributes( { gap: typeof v === 'number' ? v : 0.75 } ); }
				} ),
				attrs.listType !== 'plain'
					? el( TextControl, {
						label: __( 'Anchor prefix', 'fernwell-bibliography' ),
						help: __( 'Each entry gets an id echoing its number so citation links can jump to it. Leave blank for #1, #2, … or set e.g. “ref-” for #ref-1.', 'fernwell-bibliography' ),
						value: attrs.anchorPrefix,
						onChange: function ( v ) { setAttributes( { anchorPrefix: v } ); }
					} )
					: null
			)
		);

		var list = el( RichText, {
			identifier: 'entries',
			tagName: lp.tag,
			multiline: 'li',
			role: lp.role,
			start: lp.start,
			value: attrs.entries,
			onChange: function ( v ) { setAttributes( { entries: v } ); },
			placeholder: __( 'Type or paste your references. Each new line becomes an entry.', 'fernwell-bibliography' ),
			'aria-label': __( 'Bibliography entries', 'fernwell-bibliography' )
		} );

		return el( element.Fragment, {}, controls, el( 'div', blockProps, list ) );
	}

	function Save( props ) {
		var attrs = props.attributes;
		var lp = listProps( attrs );
		var blockProps = useBlockProps.save( { className: lp.className, style: lp.style } );

		return el(
			'div',
			blockProps,
			el( RichText.Content, {
				tagName: lp.tag,
				multiline: 'li',
				role: lp.role,
				start: lp.start,
				value: attrs.entries
			} )
		);
	}

	blocks.registerBlockType( 'hanging-indent/hanging-indent', {
		edit: Edit,
		save: Save
	} );
} )( window.wp.blocks, window.wp.element, window.wp.blockEditor, window.wp.components, window.wp.i18n );
