# Rodney Malpert

Static site for [rodneymalpert.com](https://www.rodneymalpert.com/), modeled on the Henry King barrister profile. Biography also draws on [rodmalpert.com](https://rodmalpert.com/about/). The blog publishes the full text of the working-draft PDFs supplied for this build. Those drafts are earlier or shorter than some editions linked from rodmalpert.com.

## Deploy

1. Create a GitHub repository and push this folder.
2. In Vercel, import that repository. Framework preset: Other. No build command. Output is the repository root.
3. Add `rodneymalpert.com` and `www.rodneymalpert.com` as domains, then point DNS at Vercel.

`vercel.json` enables clean URLs, so `/blog/the-shrinking-island` serves `blog/the-shrinking-island.html`.
