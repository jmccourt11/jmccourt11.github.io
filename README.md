# mccourtphysics.com

Personal website of Joseph McCourt, built with Jekyll using the
[academic-website-template](https://github.com/sbryngelson/academic-website-template) (MIT).

## Where things live

| To change...            | Edit                                              |
|-------------------------|---------------------------------------------------|
| Name, title, links, nav | `_config.yml`                                     |
| Publications            | `assets/ref.bib` (BibTeX)                         |
| Home / About / Research / Projects | `_pages/home.md`, `about.md`, `research.md`, `projects.md` |
| Experience, skills      | `_data/experience.yml`, `_data/skills.yml`        |
| News                    | `_data/news.yml`                                  |
| Accent color            | `accent_color` in `_config.yml`                   |
| Light and dark backgrounds | `_sass/base/_variables.scss`                   |
| Home page wave          | `_includes/wave.html`, `_sass/layouts/_home.scss`, `assets/js/site.js` |
| X-ray physics page and Home animation | `_pages/scattering.md`, `_pages/home.md`, `_includes/scattering.html`, `assets/js/scattering.js` (scenes, captions, pattern calculation), `_sass/layouts/_scattering.scss` |
| Words used on that page | `GLOSSARY.md`                          |
| Styling                 | `_sass/`                                          |
| Logo (navbar, tab icon, home-screen icon) | `favicon.svg`                   |
| Link preview image      | `images/social-card.png` (1200x630; a fixed image, so redo it if the logo, name, or accent color changes) |

## Local development

```bash
bundle install
bundle exec jekyll serve
```

## Deployment

`.github/workflows/deploy.yml` builds and deploys to GitHub Pages on every push
to `main`. In the repository settings, **Pages > Source** must be set to
**GitHub Actions** (jekyll-scholar is not supported by the branch-based builder).
