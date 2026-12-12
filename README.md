# [kiajalali.com](https://kiajalali.com)

Personal site. The interactive artwork is generated from 48 ellipses in [OCaml](src/Curve.ml).

## Local preview

Requires Node 22.12 or later.

```sh
npm ci
npm run build
npm run preview
```

Run `npm run dev` in a second terminal to rebuild on changes.

## Deployment

`npm run deploy` builds the site and publishes it to `gh-pages`. The custom domain is set in [public/CNAME](public/CNAME).

The [renderer](https://github.com/janestreet/virtual_dom/tree/e4b9bf6899228830b43c570144ed3651f547c924/lib) is vendored under [these licenses](vendor/LICENSE).
