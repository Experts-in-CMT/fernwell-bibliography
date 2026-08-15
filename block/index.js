/**
 * Hanging Indent — editor registration (no-build, global wp.* APIs).
 *
 * Static-save block: save() emits a plain <ol>/<ul> whose hanging indent lives
 * in CSS (driven by two custom properties) so already-published bibliographies
 * survive any future editor breakage. Numeric anchors are added at render time
 * on the server (see hanging-indent.php), never baked into the stored markup.
 */
( function ( blocks, element, blockEditor, components, i18n ) {
	'use strict';

	var el = element.createElement;
	var __ = i18n.__;

	var useBlockProps = blockEditor.useBlockProps;
	var RichText = blockEditor.RichText;
	var InspectorControls = blockEditor.InspectorControls;

	var PanelBody = components.PanelBody;
	var SelectControl = components.SelectControl;
	var RangeControl = components.RangeControl;
	var TextControl = components.TextControl;

	/**
	 * Build the list's tag + className + inline style from attributes.
	 * Used by BOTH the edit preview and save so they can never diverge.
	 */
	function listProps( attrs ) {
		var plain = attrs.listType === 'plain';
		var tag = plain ? 'ul' : 'ol';
		var indent = typeof attrs.indent === 'number' ? attrs.indent : 2.5;
		var gap = typeof attrs.gap === 'number' ? attrs.gap : 0.75;

		var classes = [ 'hanging-indent' ];
		if ( plain ) {
			classes.push( 'is-plain' );
		}

		var style = {
			'--hanging-indent-depth': indent + 'em',
			'--hanging-indent-gap': gap + 'em'
		};

		return {
			tag: tag,
			// A list with markers removed can lose its list semantics in some
			// screen readers; role="list" keeps them for the unnumbered case.
			role: plain ? 'list' : undefined,
			className: classes.join( ' ' ),
			style: style
		};
	}

	function Edit( props ) {
		var attrs = props.attributes;
		var setAttributes = props.setAttributes;
		var lp = listProps( attrs );

		var blockProps = useBlockProps( {
			className: lp.className,
			style: lp.style,
			role: lp.role
		} );

		var controls = el(
			InspectorControls,
			{},
			el(
				PanelBody,
				{ title: __( 'Bibliography', 'hanging-indent' ), initialOpen: true },
				el( SelectControl, {
					label: __( 'List style', 'hanging-indent' ),
					value: attrs.listType,
					options: [
						{ label: __( 'Numbered', 'hanging-indent' ), value: 'numbered' },
						{ label: __( 'Unnumbered (hanging indent only)', 'hanging-indent' ), value: 'plain' }
					],
					onChange: function ( v ) { setAttributes( { listType: v } ); }
				} ),
				el( RangeControl, {
					label: __( 'Indent depth (em)', 'hanging-indent' ),
					help: __( 'How far wrapped lines hang in from the first line.', 'hanging-indent' ),
					value: attrs.indent,
					min: 0,
					max: 6,
					step: 0.25,
					onChange: function ( v ) { setAttributes( { indent: typeof v === 'number' ? v : 2.5 } ); }
				} ),
				el( RangeControl, {
					label: __( 'Space between entries (em)', 'hanging-indent' ),
					value: attrs.gap,
					min: 0,
					max: 3,
					step: 0.25,
					onChange: function ( v ) { setAttributes( { gap: typeof v === 'number' ? v : 0.75 } ); }
				} ),
				attrs.listType !== 'plain'
					? el( TextControl, {
						label: __( 'Anchor prefix', 'hanging-indent' ),
						help: __( 'Each entry gets an id echoing its number so citation links can jump to it. Leave blank for #1, #2, … or set e.g. “ref-” for #ref-1.', 'hanging-indent' ),
						value: attrs.anchorPrefix,
						onChange: function ( v ) { setAttributes( { anchorPrefix: v } ); }
					} )
					: null
			)
		);

		// Spread the FULL block props onto RichText so the list element is the
		// block root (ref, data-block, focus handlers and all); RichText forwards
		// them to the element it renders.
		var list = el( RichText, Object.assign( {}, blockProps, {
			identifier: 'entries',
			tagName: lp.tag,
			multiline: 'li',
			value: attrs.entries,
			onChange: function ( v ) { setAttributes( { entries: v } ); },
			placeholder: __( 'Type or paste your references. Each new line becomes an entry.', 'hanging-indent' ),
			'aria-label': __( 'Bibliography entries', 'hanging-indent' )
		} ) );

		return el( element.Fragment, {}, controls, list );
	}

	function Save( props ) {
		var attrs = props.attributes;
		var lp = listProps( attrs );
		var blockProps = useBlockProps.save( {
			className: lp.className,
			style: lp.style,
			role: lp.role
		} );

		return el( RichText.Content, Object.assign( {}, blockProps, {
			tagName: lp.tag,
			multiline: 'li',
			value: attrs.entries
		} ) );
	}

	blocks.registerBlockType( 'hanging-indent/hanging-indent', {
		edit: Edit,
		save: Save
	} );
} )( window.wp.blocks, window.wp.element, window.wp.blockEditor, window.wp.components, window.wp.i18n );
