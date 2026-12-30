# mccourtphysics.com

Joseph McCourt's personal website: Jekyll, jekyll-scholar, and Bootstrap, hosted on GitHub Pages.
`README.md` lists which file to edit for each part of the site. This repo is public, so keep private
information out of it.

## Rules
- Merging to `main` publishes the site.
- Show Joseph a preview and wait for approval before changing anything about Joseph, their job, or their
  publications.
- Work on a branch and open a PR. Other changes may be merged once the build passes.
- After every push or merge, watch the build and deploy until they finish. Fix failures, and report every
  failure even if it is already fixed.
- Before calling a PR done, update this file or the README if commands, structure, or setup changed, and tell Joseph if
  the project's status or next step changed.
- Ask before deleting data, changing access or the domain, force-pushing, or rewriting history.

## Build and check
- Install: `bundle install`
- Preview: `bundle exec jekyll serve`, then open http://localhost:4000
- There are no automated tests besides the build. Check changed pages in the preview, in light and dark mode
  and at phone width.
- Without Ruby, open a PR and download the build's `github-pages` artifact.

## Things that break easily
- **Publications:** entries come from `assets/ref.bib`. Check details against the DOI record. Put compound
  surnames in braces, such as `{Olvera de la Cruz}, Monica`. `selected={true}` shows an entry on the home page.
- **Links:** use trailing slashes for pages, such as `/research/`. `about.html`, `research.html`,
  `interests.html`, and `contact.html` in the root redirect old addresses, so keep their explicit permalinks.
- **Bootstrap:** its files are in `_sass/bootstrap/`, including `vendor/_rfs.scss`. Keep the `.gitignore`
  entry as `/vendor/`; without the leading slash, that file is ignored and the build fails.
- **New root files:** Jekyll publishes them unless they are in `exclude` in `_config.yml`.
