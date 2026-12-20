# Francis Tallo

[GitHub Pages](https://tallofm.github.io/fmtallo.github.io/) · [GitHub profile](https://github.com/tallofm)

A personal portfolio for my work in data science, banking technology, and teaching, along with my experiments in music and games.

## Design and content plan

The first screen introduces me through a specific problem I work on, forecasting cash demand. The contour drawing beside my name leads into my geothermal research. Its ridges and survey points are illustrative. They contain no measurements or site coordinates.

The site keeps the original paper background, serif headings, and red accent. Newsreader sets the headlines, Inter carries the body text, and small monospaced labels identify topics. On phones, the mountain sits below the introduction and each project gets the full width of the screen.

| Section | What visitors can do |
| --- | --- |
| Introduction | See where I work, jump to selected projects, or open GitHub and LinkedIn. |
| Selected work | Read the geothermal case study, listen to a chord progression, or play a browser game. |
| About me | Follow my path from cash operations to banking technology, see what I teach, and check my degrees and current roles. |
| Project index | Search by subject or tool. Filter by data science, apps, games, or public GitHub repositories. |
| Contact | Email me or find me on LinkedIn and GitHub. |

### Why these three projects?

- **Geothermal Prospecting** shows how my capstone team used spatial analysis to help a renewable energy company prioritize exploration. The cover uses synthetic terrain.
- **Harmonic Lab** connects my physics background with music software. The portfolio plays the four chords from the [project example](https://github.com/tallofm/harmonic-lab) in the browser.
- **Still on Shift** gives visitors something they can play. A scene from the game opens a short introduction to the [First Night demo](https://still-on-shift.vercel.app/).

## Local preview

Open `index.html` directly, or run `python3 -m http.server 4176 --bind 127.0.0.1` in this folder and visit [the local preview](http://127.0.0.1:4176/). No build or package installation is needed. Asset paths are relative so they also work under the GitHub Pages project path.

## Maintaining the portfolio

- Edit the introduction, featured cards, and biography in `index.html`. Layout and typography live in `style.css`.
- Add projects to the `projects` array in `portfolio.js`. Keep each `id` stable so links such as `#project/harmonic-lab` stay valid. Set `repo` to the exact public repository name when applicable. Use `demo` for a public demo URL.
- For new entries, confirm that the project is on the Mac and that its Git history matches a repository on GitHub. Keep one entry per project even if multiple checkouts exist. Describe private projects without linking to restricted code.
- The index checks the 100 most recently updated public repositories for homepage links on projects already listed. A new repository alone cannot add a project to the index. The portfolio and search remain available offline.
- Before publishing, check the contact details, project descriptions, and public destinations. Test a direct project link, browser Back, Escape, mobile navigation, and a search with no results.

Font licenses are included for [Newsreader](assets/fonts/Newsreader-OFL.txt) and [Inter](assets/fonts/Inter-LICENSE.txt).
