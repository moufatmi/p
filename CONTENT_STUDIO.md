# Content Studio

There are two ways to publish content to this site. Both edit the same JSON files, and both trigger the GitHub Pages workflow after a commit to `main`.

## Site lock

The public site is currently **locked pending verification**. `LaunchGate` returns a responsive `Moussab` teaser for every app route; existing claims are not rendered. `public/card.html` is also replaced by a locked teaser. Public `SEO`, `robots`, `sitemap`, `image-sitemap`, `card`, and `site.webmanifest` outputs are set to pending/noindex.

To render the existing English app in a local or production build, set:

```text
VITE_REVEAL_SITE=true
```

Revealing the app also requires restoring the locked `public/card.html`, `public/robots.txt`, `public/image-sitemap.xml`, `public/site.webmanifest`, `scripts/postbuild.mjs`, and `index.html` metadata, and verifying every claim first. The `VITE_REVEAL_SITE` flag only controls `App`, not the permanently replaced static files.

## 1. `/m-vault` — built-in studio

1. Open `https://moussab.com/#/m-vault`.
2. Double-click the `404` heading to unlock the studio.
3. Choose **Insights** or **The Lab**.
4. Create a new item or load an existing one.
5. Add a GitHub personal access token, test the connection, then publish.

### Token requirements

- Repository: `moufatmi/p`
- Classic token: `repo` scope
- Fine-grained token: repository access to `moufatmi/p`, **Contents: Read and write**

The token is saved only in the browser's `localStorage`. It is never written to the repository. Revoke it from GitHub when you no longer need it.

If direct publishing is unavailable, open the **JSON** tab or use **Copy JSON fallback**, then paste the object into the matching file:

- `src/data/insights.json`
- `src/data/lab.json`

## 2. `/admin/` — Sveltia CMS

Sveltia CMS is available at `https://moussab.com/admin/`.

Use **Sign In with Token** and the same GitHub token. The configuration lives at `public/admin/config.yml`. It uses the same `src/data/*.json` files, so the two editors stay in sync.

## Content files

- `src/data/insights.json` — long-form Insights. Fields: `slug`, `title`, `description`, `date`, `readTime`, `tags`, `content`.
- `src/data/lab.json` — Free Vault resources. Fields: `slug`, `title`, `description`, `category`, `type`, `date`, `readTime`, `tags`, `content`, optional `externalUrl`, optional `downloadUrl`.
- `content` is Markdown. The site renders it with `marked` and Tailwind Typography.
- Slugs should be lowercase Latin characters with hyphens. The built-in studio warns when a title cannot generate one automatically.

## Field Impact photos

The Field Impact strip reads from `src/data/fieldImpact.ts`.

1. Put optimized photos in `public/field-impact/`.
2. Add the public path to the matching item, for example `image: '/field-impact/global-shapers.jpg'`.
3. Keep the existing caption and location metadata. The styled placeholder is used whenever `image` is omitted.

## Deployment

- Run `npm run lint` before committing.
- Run `npm run build` to verify the site.
- The postbuild step writes `sitemap.xml`, `404.html`, and `.nojekyll` into `dist/`.
- Pushes to `main` deploy through `.github/workflows/deploy.yml` to `moussab.com`.
