# pauldarakjian.com

Static site for GitHub Pages. No build step: plain HTML, one stylesheet, two small scripts.

## Files

```
index.html                 Homepage: masthead, featured publication, listings
research.html              All research, grouped by category, newest first
essays.html                All essays, grouped by category, newest first
projects.html              All projects, newest first (edit window.PROJECTS in publications.js)
about.html                 About page
404.html                   Not-found page
assets/css/main.css        All styling (colours and fonts are variables at the top)
assets/js/publications.js  THE PUBLICATION INDEX: edit this to add or feature work
assets/js/site.js          Renders listings and the featured slot from the index
assets/img/                Cover photographs
assets/pdf/                PDF versions of publications
CNAME                      Custom domain (pauldarakjian.com)
.nojekyll                  Tells GitHub Pages to serve files as-is
```

## How publications work

Each publication is a PDF in `assets/pdf/` with a cover photo in `assets/img/`.
The homepage "Recently" section and the Research/Essays pages link straight to the PDF as a download.

To add one:
1. Put the PDF in `assets/pdf/` and its cover photo in `assets/img/`.
2. Add an entry to `assets/js/publications.js` (a commented template is in the file) with `pdf: true`.

Projects live in the `PROJECTS` list in the same file. Strictly Business is there, commented out;
remove the comment markers to show it again.

## Deploying on GitHub Pages

1. Create a repository (e.g. `pauldarakjian.com`) and push these files to the `main` branch, at the root.
2. Repository **Settings > Pages**: Source = *Deploy from a branch*, Branch = `main` / `(root)`.
3. In the same screen, Custom domain = `pauldarakjian.com` (the CNAME file already sets this).
4. At your domain registrar, add these DNS records:

   | Type  | Host | Value                  |
   |-------|------|------------------------|
   | A     | @    | 185.199.108.153        |
   | A     | @    | 185.199.109.153        |
   | A     | @    | 185.199.110.153        |
   | A     | @    | 185.199.111.153        |
   | AAAA  | @    | 2606:50c0:8000::153    |
   | AAAA  | @    | 2606:50c0:8001::153    |
   | AAAA  | @    | 2606:50c0:8002::153    |
   | AAAA  | @    | 2606:50c0:8003::153    |
   | CNAME | www  | `<your-github-username>.github.io` |

5. Once DNS resolves (minutes to a few hours), tick **Enforce HTTPS** in Settings > Pages.
6. Recommended: verify the domain under your GitHub account's **Settings > Pages** to prevent takeover.

Check the current GitHub Pages IP addresses in GitHub's docs ("Managing a custom domain for your GitHub Pages site") before entering them.

## Typography

Headlines: Newsreader (serif). Body: Hanken Grotesk (sans). Both load from Google Fonts.
Swap either by changing the `<link>` in each page head and the `--serif` / `--sans` variables in `main.css`.
