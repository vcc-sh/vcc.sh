# vcc.sh

The public vcc.sh website, served at [vcc.sh](https://vcc.sh). A static
React + TypeScript site built with Vite.

## Development

```sh
npm ci
npm run dev      # local dev server
npm run build    # type-check and build into dist/
npx eslint .     # lint
```

Node is pinned in `.node-version`; CI and Cloudflare's builds both read it.

### Where things live

- `src/projects.ts` lists the projects. Adding an entry there creates both the
  project's card on the rail in the hero and the section that card links to.
  An entry with a `release` gets a lit card and the install panel, and carries
  its latest `version` and `released` date by hand, so update them when a
  release ships. An entry with a `plan` instead is a planned project: an unlit
  card on the rail and a panel saying what the first release will cover.
- `src/style.css` defines five colour schemes (`amber`, `phosphor`,
  `blueprint`, `copper`, `ultraviolet`), each in a light and a dark tone, as
  CSS custom properties.
- The site ships the `amber` scheme. To change it, edit the `data-scheme`
  attribute on `<html>` in both `index.html` and `public/404.html`.
- Light or dark follows the visitor's system setting until they pick one with
  the toggle in the header, which cycles system, light and dark and keeps the
  choice in localStorage under `theme`. A small inline script in each of those
  two files applies it before first paint; `src/hooks/useTheme.tsx` owns it
  from then on.

## CI

GitHub Actions (`.github/workflows/ci.yml`) runs lint, `tsc -b` and the build on
every pull request and on pushes to `master`. Lint is advisory and does not
block.

## Deployments

Cloudflare builds and deploys the site straight from this repository, so there
are no Cloudflare credentials in GitHub. The site is a Worker serving static
assets, configured in `wrangler.jsonc`; response headers come from
`public/_headers`.

- **Production:** every push to `master` deploys to `vcc.sh` and `www.vcc.sh`.
- **Previews:** every other branch gets its own preview, rebuilt on each push
  and removed when the branch is deleted.

### Preview deployments

A branch's preview lives at:

```
https://<branch>-vcc-sh.cloudflare-n7ts5.workers.dev
```

For example, `new-pricing` is at
`https://new-pricing-vcc-sh.cloudflare-n7ts5.workers.dev`.
Characters that cannot appear in a hostname, such as `/`, are replaced, so
prefer short branch names made of lowercase letters, digits and dashes.

Previews require signing in with a GitHub account that is a member of the
`vcc-sh` organisation. They are not indexed by search engines.

A branch must contain `wrangler.jsonc` with its `previews` block for the preview
build to succeed, so branch from an up-to-date `master`.

## License

Apache-2.0. See [LICENSE](LICENSE) and [NOTICE](NOTICE).

Copyright The vcc.sh Authors. Contributions are accepted under the same licence, as its section 5
provides; contributors keep the copyright in what they write.
