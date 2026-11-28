# Survival Guide AI

Learn-and-test marketing site for a USB drive that runs a local assistant and an offline survival library. Survival Guide AI is a working name. This is not a product launch.

The page is static HTML, CSS, and a small script. It does not use a framework, analytics, or a third-party form service.

## Preview locally

From the repository root:

```bash
python3 -m http.server 4173
```

Open [http://127.0.0.1:4173](http://127.0.0.1:4173).

Any static file server works. Asset paths are relative, so the site also works from a project subpath such as `https://<user>.github.io/survival-guide-ai/`.

## Deploy to GitHub Pages

The workflow in `.github/workflows/pages.yml` publishes the site on every push to `main`, and when someone runs it by hand from the Actions tab. It copies the site files into `_site` and deploys that folder. The README and workflow file are not part of the published site.

### What a repo admin must do in GitHub settings

GitHub does not serve the site until Pages is switched on. An admin needs to:

1. Open this repository on GitHub and go to **Settings**, then **Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**. Do not use "Deploy from a branch".
3. Under **Settings**, then **Actions**, then **General**, allow Actions to run. The workflow uses official `actions/*` actions, so "Allow all actions and reusable workflows" is the simple choice.
4. Merge the site onto `main`. That push starts **Deploy GitHub Pages**.
5. If the first run happened before Pages was set to GitHub Actions, open the **Actions** tab and re-run the failed workflow after the setting is saved.
6. When the workflow succeeds, the project site is published at `https://<owner>.github.io/survival-guide-ai/`. For this repository that is [https://maxgreenwald.github.io/survival-guide-ai/](https://maxgreenwald.github.io/survival-guide-ai/).
7. Free GitHub Pages on a personal account requires a **public** repository. A private repository needs GitHub Pro, Team, or Enterprise before Pages will serve it. Make the repository public if you want the free plan.
8. The workflow deploys into the `github-pages` environment. If that environment has a protection rule, an admin must approve the deployment. A new repository usually has no such rule.
9. No custom domain is configured. Leave the Pages custom-domain field empty unless you intend to add one. GitHub provides HTTPS after Pages is enabled.

The workflow does not run on pull requests. It runs when `main` changes, or from **Run workflow** on the Actions tab.

## Waitlist

The form is a preview. It does not store or send addresses.

- The consent checkbox is unticked by default.
- Submit shows "The waitlist opens soon" and sends nothing.
- The place to add an endpoint later is `WAITLIST_ENDPOINT` at the top of `js/main.js`. Leave it as an empty string until you are ready.
- When you do connect an endpoint, also update the Content-Security-Policy meta tag in `index.html` so `connect-src` and `form-action` allow that origin. Do not add third-party scripts.

The contact address in the footer, `hello@example.com`, is a placeholder. `example.com` is a reserved documentation domain.

## Fonts, icons, and tracking

Fonts are self-hosted so the page does not call Google Fonts or any other third party.

| Font | License | Copyright |
| --- | --- | --- |
| [Fraunces](fonts/Fraunces-OFL.txt) | SIL Open Font License 1.1 | Copyright 2018 The Fraunces Project Authors |
| [Source Sans 3](fonts/SourceSans3-OFL.txt) | SIL Open Font License 1.1 | Copyright 2010-2020 Adobe. Reserved Font Name "Source". The font is used under that name and has not been renamed. |

Icons, the compass mark, and the hero diagram are original SVG drawn for this site. There is no icon font and no stock photography.

There are no analytics scripts, pixels, or trackers. The content security policy blocks connections to other origins.

## Files

- `index.html` page content
- `css/styles.css` layout and theme
- `js/main.js` menu, form behavior, and the waitlist endpoint placeholder
- `fonts/` self-hosted fonts and their license texts
- `favicon.svg` compass mark
- `.github/workflows/pages.yml` GitHub Pages deploy
- `.nojekyll` skips Jekyll if Pages is ever switched to branch deploys
