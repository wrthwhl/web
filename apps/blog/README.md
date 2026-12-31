# Blog

Notes on things I build, meant for https://blog.wrthwhl.cloud. [Astro](https://astro.build) with MDX, plain files, no server.

- `src/content/posts/<name>/index.mdx`: one folder per post, with its pictures.
- `src/layouts/page.css`: the look, taken from `apps/wrthwhl`.
- `src/projects/<app>/`: the parts of an app that a post shows, copied so that a change in the app never breaks an old post. Each file says where it comes from.

In this folder:

```bash
pnpm dev      # with drafts, reloads as you type
pnpm drafts   # the finished site, with drafts
```

In the root of the repository: `pnpm nx run-many -t lint test build -p blog`

A post with `draft: true` is not on the site, but anyone can read it in this repository. Remove that line to publish it with the next push to `main`.

The blog isn't online yet: `.github/workflows/deploy.yml` leaves it out with `--exclude=blog`. To start, remove that flag together with the draft line of the first post, then add the domain to the Pages project `wrthwhl-blog` in Cloudflare.
