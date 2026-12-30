# mccourtphysics.com

Personal website of Joseph McCourt, built with Jekyll using the
[academic-website-template](https://github.com/sbryngelson/academic-website-template) (MIT).

## Where things live

| To change...            | Edit                                              |
|-------------------------|---------------------------------------------------|
| Name, title, links, nav | `_config.yml`                                     |
| Publications            | `assets/ref.bib` (BibTeX; `selected={true}` shows on Home) |
| Home / About / Research / Projects | `_pages/home.md`, `about.md`, `research.md`, `projects.md` |
| Experience, skills      | `_data/experience.yml`, `_data/skills.yml`        |
| Research interest chips | `_data/research_interests.yml`                    |
| Sidebar news            | `_data/news.yml`                                  |
| Styling                 | `_sass/`                                          |
| Logo (navbar, tab icon, home-screen icon) | `favicon.svg`                   |
| Link preview image      | `images/social-card.png` (1200x630; a fixed image, so redo it if the logo, name, or accent color changes) |

`_data/interests.yml` and `images/interests/` are kept from the old Interests
page but are not currently linked from the site.

## Local development

```bash
bundle install
bundle exec jekyll serve
```

## Deployment

`.github/workflows/deploy.yml` builds and deploys to GitHub Pages on every push
to `main`. In the repository settings, **Pages > Source** must be set to
**GitHub Actions** (jekyll-scholar is not supported by the branch-based builder).
