<div align="center">

# GitHub Actions, explained

**7 tiny workflows you can run. Each teaches one idea, with a comment on every line.**

[![01](https://github.com/Techyzncode/github-actions-guide/actions/workflows/01-hello-world.yml/badge.svg)](https://github.com/Techyzncode/github-actions-guide/actions/workflows/01-hello-world.yml)
[![04](https://github.com/Techyzncode/github-actions-guide/actions/workflows/04-matrix.yml/badge.svg)](https://github.com/Techyzncode/github-actions-guide/actions/workflows/04-matrix.yml)
[![07](https://github.com/Techyzncode/github-actions-guide/actions/workflows/07-deploy-pages.yml/badge.svg)](https://techyzncode.github.io/github-actions-guide/)

[**🌐 Course website**](https://techyzncode.github.io/github-actions-guide/) &nbsp;·&nbsp; [See the live runs](https://github.com/Techyzncode/github-actions-guide/actions) &nbsp;·&nbsp; [techyzncode.com](https://techyzncode.com)

</div>

---

## What is GitHub Actions? (30-second version)

GitHub gives every repo **free computers**. You put a YAML file in `.github/workflows/` that says *when* (push, timer, button…) and *what* (commands). GitHub runs it and shows ✔ or ✗ on your commit.

```
you push ──► GitHub reads .github/workflows/*.yml ──► matching workflows start
          ──► each job gets a fresh machine ──► steps run top to bottom ──► ✔ / ✗
```

## The lessons

| # | Workflow | You'll learn | Key words |
|---|---|---|---|
| 01 | [Hello World](.github/workflows/01-hello-world.yml) | Anatomy of a workflow, the `github` context, checkout | `on` `jobs` `runs-on` `steps` |
| 02 | [Triggers](.github/workflows/02-triggers.yml) | Path filters, PRs, cron, a manual form with inputs | `schedule` `workflow_dispatch` `if` |
| 03 | [Jobs & needs](.github/workflows/03-jobs-and-needs.yml) | Parallel jobs, waiting, passing outputs, run summaries | `needs` `outputs` `$GITHUB_STEP_SUMMARY` |
| 04 | [Matrix](.github/workflows/04-matrix.yml) | 3 OSes × 3 Node versions from one job | `strategy.matrix` `include` `exclude` |
| 05 | [Cache & artifacts](.github/workflows/05-cache-and-artifacts.yml) | Speed vs results, cache keys, sharing files between jobs | `actions/cache` `hashFiles` `upload-artifact` |
| 06 | [Env & secrets](.github/workflows/06-env-and-secrets.yml) | Env levels, secrets, and **script injection** | `env` `secrets` `$GITHUB_ENV` |
| 07 | [Deploy to Pages](.github/workflows/07-deploy-pages.yml) | Free hosting with least-privilege permissions | `permissions` `environment` `deploy-pages` |

**How to study:** open a lesson's YAML on the left and its latest run in the [Actions tab](https://github.com/Techyzncode/github-actions-guide/actions) on the right. Read a line, then find its output in the log.

## Run them yourself

1. **Fork** this repo (top right).
2. Go to the **Actions** tab → *"I understand my workflows, go ahead and enable them"*.
3. Pick any lesson → **Run workflow**.
4. For lesson 07: *Settings → Pages → Source:* **GitHub Actions**, then run it. Your copy of the site is live at `https://<you>.github.io/github-actions-guide/`.

## Repo layout

```
.github/workflows/   ← the 7 lessons (this is the course)
app/                 ← a tiny Node app (no dependencies) the lessons run & test
site/index.html      ← the course website, deployed by lesson 07
```

## Common mistakes (and the fix)

| Symptom | Cause | Fix |
|---|---|---|
| Workflow never starts | File not in `.github/workflows/`, or YAML indentation is off | Check the path; YAML uses spaces, never tabs |
| `No such file` in a step | Forgot to check out the code | Add `- uses: actions/checkout@v4` first |
| Cron didn't run at 9 AM | Cron is **UTC** | 9:00 IST = `30 3 * * *` |
| Blank page on Pages | App built for `/` but served from `/<repo>/` | Set the base path (`--base-href`, Vite `base`, Next `basePath`) |
| `Resource not accessible by integration` | Token lacks permission | Add the needed `permissions:` block |

---

<div align="center">

Made by **[Techyzncode](https://techyzncode.com)**: full-stack, AI & system design, taught simply.<br/>
Part of the series → [python-scripts](https://github.com/Techyzncode/python-scripts) · [flutter-ui-designs](https://github.com/Techyzncode/flutter-ui-designs)

</div>
