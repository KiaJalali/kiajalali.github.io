# kiajalali.com

The site uses the JavaScript renderer from Jane Street’s virtual_dom at build time. Node renders the VNode trees into a LinkeDOM document, then serializes each page as HTML. The build compiles the OCaml geometry in src/Curve.ml using the npm-provided BuckleScript compiler. The browser loads the pattern module on demand. No separate OCaml installation is required.

## Development

Use Node 22.12+ and run `npm ci` followed by `npm run build`. Run `npm run preview` to serve dist locally. For automatic rebuilds, run `npm run dev` in a second terminal.

- Edit the page components, profile and work history in src/view.js.
- Edit styles in src/styles/global.css and the theme switch in src/scripts/theme.js.
- Keep the domain, favicon, robots and sitemap in public/.

Run `npm run deploy` to build and publish dist to gh-pages, including CNAME and .nojekyll.

## Renderer

vendor/virtualdom.cjs is an unmodified copy of [Jane Street’s bundled renderer](https://github.com/janestreet/virtual_dom/blob/e4b9bf6899228830b43c570144ed3651f547c924/lib/virtualdom.compiled.pretty.js), based on Matt Esch’s virtual-dom. Both licenses are in vendor/LICENSE. To update it, copy the upstream bundle, update the revision above and verify the generated HTML in both themes.

## Interactive mark

Tap or press Enter to cycle through the five patterns. Drag horizontally to change their shape. Left and right select patterns and Escape resets the fold while focused. Reduced motion skips the transitions. The initial SVG also works without scripts.

The OCaml function ellipse returns one sample of a 48-ellipse curve. src/pattern.js draws those samples and interpolates between shapes. src/scripts/controls.js handles input and loads the compiled module.
