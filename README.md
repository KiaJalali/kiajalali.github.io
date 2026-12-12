# kiajalali.com

The site uses the JavaScript renderer from Jane Street’s virtual_dom at build time. Node renders the VNode trees into a LinkeDOM document, then serializes each page as HTML. The browser only runs the theme switch. No OCaml toolchain or Bonsai client runtime is needed.

## Development

Use Node 22.12+ and run `npm ci` followed by `npm run build`. Run `npm run preview` to serve dist locally. For automatic rebuilds, run `npm run dev` in a second terminal.

- Edit the page components, profile and work history in src/view.js.
- Edit styles in src/styles/global.css and the theme switch in src/scripts/theme.js.
- Keep the domain, favicon, robots and sitemap in public/.

Run `npm run deploy` to build and publish dist to gh-pages, including CNAME and .nojekyll.

## Renderer

vendor/virtualdom.cjs is an unmodified copy of [Jane Street’s bundled renderer](https://github.com/janestreet/virtual_dom/blob/e4b9bf6899228830b43c570144ed3651f547c924/lib/virtualdom.compiled.pretty.js), based on Matt Esch’s virtual-dom. Both licenses are in vendor/LICENSE. To update it, copy the upstream bundle, update the revision above and verify the generated HTML in both themes.
