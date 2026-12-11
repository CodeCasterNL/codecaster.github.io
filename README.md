# CodeCaster

Hugo blog for [codecaster.nl](https://codecaster.nl/). The site uses Markdown and local Hugo templates.

## Run locally

Install [Hugo 0.172.0](https://github.com/gohugoio/hugo/releases/tag/v0.172.0), then start the preview server with drafts enabled.

```sh
hugo server --buildDrafts
```

Open [localhost:1313](http://localhost:1313/). Run `hugo build --minify` to generate the site in `public/`.

## Edit content

Create a draft from the command line.

```sh
hugo new content posts/my-post.md
```

Write the post in Markdown and set `draft: false` when it is ready to publish. The home and about pages live in `content/_index.md` and `content/about.md`.

For browser editing, sign in to [Pages CMS](https://app.pagescms.org/) with GitHub after pushing the repository. Follow its [quick start](https://pagescms.org/docs/quick-start/) to grant the app access to this repository, then open the `main` branch. The `.pages.yml` file configures posts, the home and about pages, and media uploads. Pages CMS saves your edits as Git commits.

## Publish

In the GitHub repository, open **Settings → Pages** and set **Source** to **GitHub Actions**. Set **Custom domain** to `codecaster.nl` and save. GitHub Pages uses this setting for Actions deployments. Hugo also copies `static/CNAME` into the build.

At your DNS provider, add these records for the root of `codecaster.nl`.

| Host | Type | Value |
| --- | --- | --- |
| `@` | `A` | `185.199.108.153` |
| `@` | `A` | `185.199.109.153` |
| `@` | `A` | `185.199.110.153` |
| `@` | `A` | `185.199.111.153` |

If your provider supports an apex `ALIAS` or `ANAME`, you can use one pointing to `codecasternl.github.io` in place of the four `A` records. To also accept `www.codecaster.nl`, point a `www` CNAME at `codecasternl.github.io`. GitHub Pages redirects it to the apex domain. [GitHub Pages custom domain documentation](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)

Enable **Enforce HTTPS** in **Settings → Pages** when it becomes available. The workflow builds and publishes the site on pushes to `main`. You can also run it from the **Actions** tab.
