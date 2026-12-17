<div align="center">

# Group 02 · Netlify Clone

### A presentation that is deployed by the platform it presents

Presentation of **11 December 2026**: animated slides about our self-hosted deployment platform.

<img src="docs/stats.svg" alt="13 slides, HTML with CSS and JavaScript, GSAP 3.12.5, static with no build needed, works offline" width="800">

<img src="docs/preview.jpg" alt="Slide 2: the dashboard and the command line use the same API" width="800">

</div>

> [!IMPORTANT]
> **This is a copy.** The presentation comes from our team's project repository,
> `howest-ti-sep/group-02-netlify-clone` (private), where we build it for a **school assignment** at Howest.
> This public copy was made on 10 December 2026 so that our platform has a repository to clone and deploy.
> It contains only the presentation, not the source code of the platform.
>
> **Team (Group 02):** [@jonas-lesage](https://github.com/jonas-lesage) ·
> [@LeventGov](https://github.com/LeventGov) · [@SeasonThapa](https://github.com/SeasonThapa) ·
> [@victoria-ghoos](https://github.com/victoria-ghoos)

---

## Contents

- [What is this?](#what-is-this)
- [Team](#team)
- [The slides](#the-slides)
- [The platform in one picture](#the-platform-in-one-picture)
- [Quick start](#quick-start)
- [Deploy it on our platform](#deploy-it-on-our-platform)
- [Controls](#controls)
- [Project structure](#project-structure)
- [Credits and licenses](#credits-and-licenses)

## What is this?

Our group builds a **self-hosted Netlify clone**: you give it the URL of a Git repository, it builds the site in a
locked-down container and puts it live on its own subdomain.

This repository holds our presentation as a plain static website. That makes it two things at once:

| | |
| --- | --- |
| **The talk** | What the platform does and what you can already do with it |
| **The demo** | A public repository that our platform clones and deploys, so the slides are served by the product they describe |

## Team

<table>
  <tr>
    <td width="50%"><a href="https://github.com/jonas-lesage"><img src="docs/team/jonas-lesage.svg" alt="Jonas Lesage on GitHub" width="100%"></a></td>
    <td width="50%"><a href="https://github.com/LeventGov"><img src="docs/team/leventgov.svg" alt="Levent Govaerts on GitHub" width="100%"></a></td>
  </tr>
  <tr>
    <td width="50%"><a href="https://github.com/SeasonThapa"><img src="docs/team/seasonthapa.svg" alt="Season Thapa on GitHub" width="100%"></a></td>
    <td width="50%"><a href="https://github.com/victoria-ghoos"><img src="docs/team/victoria-ghoos.svg" alt="Victoria Ghoos on GitHub" width="100%"></a></td>
  </tr>
</table>

| Member | GitHub | Bachelor thesis question |
| --- | --- | --- |
| **Jonas Lesage** | [@jonas-lesage](https://github.com/jonas-lesage) | **Build isolation:** what stops hostile builds? |
| **Levent Govaerts** | [@LeventGov](https://github.com/LeventGov) | **Modular monolith:** can the boundaries hold in one process? |
| **Season Thapa** | [@SeasonThapa](https://github.com/SeasonThapa) | **Queue:** does a deployment run once and never get lost? |
| **Victoria Ghoos** | [@victoria-ghoos](https://github.com/victoria-ghoos) | **Live switch:** can we switch versions without errors? |

## The slides

| # | Slide | The point |
| :-: | --- | --- |
| 1 | What is Netlify? | A push becomes a website on an address; our version does this on one machine |
| 2 | It has a face now | The dashboard and the command line use the same API |
| 3 | Live demo | Fix a typo, deploy, and the old version stays online while the new one builds |
| 4 | What is a container? | A closed box on our machine: it cannot reach the other apps |
| 5 | A hostile build | Five attacks from inside the build, each one stopped by a limit |
| 6 | Node.js apps run too | Live once it answers, a fresh container when it stops answering |
| 7 | Who owns what | Your projects are yours; the admin can block and delete |
| 8 | Next week | A departure board with what is planned next |
| 9 | BAP: crash recovery (Season) | A crane carries a deployment along the pipeline until the power cuts out |
| 10 | BAP: zero-downtime reloads (Victoria) | Caddy as a lighthouse that moves its beam from v1 to v2 while requests sail in |
| 11 | BAP: modular monolith (Levent) | A ship with four holds and a kraken: what slips through the boundaries without a check? |
| 12 | BAP: build isolation (Jonas) | The shared kernel as a quay, and three stronger layers still to test |
| 13 | Thank you | Questions, on the deck of The Black Pearl |

## The platform in one picture

<div align="center">
  <img src="docs/pipeline.svg" alt="From Git repository through API, queue, worker and isolated build to a live version; a failed build keeps the previous version live" width="800">
</div>

**Stack:** a .NET modular monolith, PostgreSQL 17, Docker build containers and Caddy as the proxy.

## Quick start

No install, no build. Clone and open `index.html` in a browser:

```bash
git clone https://github.com/LeventGov/group-02-presentation-2026-12-11.git
cd group-02-presentation-2026-12-11
```

Everything the deck needs, including the animation library and the fonts, is inside this folder.

## Deploy it on our platform

> [!NOTE]
> This needs the group's platform running locally. Its source is in a private team repository.
> The dashboard cannot create a project yet, so the Git URL goes to the HTTP API.

1. Start the platform and check that `http://platform.localhost/healthz` answers `Healthy`.
2. Open `http://platform.localhost`, register and log in.
3. On that page, open the browser console (<kbd>F12</kbd>) and run:

```js
const project = await fetch('/api/projects', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'presentation',
    repositoryUrl: 'https://github.com/LeventGov/group-02-presentation-2026-12-11'
  })
}).then(r => r.json());

console.log(project.url);
```

4. Reload the dashboard, open the project and click **Deploy**.
5. When the deployment is live, open the printed URL.

Because `index.html` is in the root, the project needs no build command and no output directory.

## Controls

| Key | Action |
| --- | --- |
| <kbd>→</kbd> / <kbd>Page Down</kbd> | Next slide |
| <kbd>←</kbd> / <kbd>Page Up</kbd> | Previous slide |
| <kbd>T</kbd> | Contents |
| <kbd>Space</kbd> | Pause or play |
| <kbd>R</kbd> | Replay the current slide |
| <kbd>C</kbd> | Cinema mode: the slides advance by themselves |
| <kbd>A</kbd> | Animations on or off |
| <kbd>Home</kbd> / <kbd>End</kbd> | First or last slide |

A refresh stays on the same slide.

## Project structure

```text
.
├── index.html          # the slides
├── assets/
│   ├── css/            # style
│   ├── js/             # slide engine, slide animations, mascot, GSAP
│   └── fonts/          # Inter and JetBrains Mono, with their licenses
└── docs/
    ├── preview.jpg     # screenshot in this README
    ├── *.svg           # info tiles and pipeline drawing
    └── team/           # team cards
```

## Credits and licenses

| Component | License |
| --- | --- |
| [GSAP 3.12.5](https://gsap.com) | [GreenSock standard license](https://gsap.com/standard-license) |
| [Inter](https://github.com/rsms/inter) | [SIL Open Font License](assets/fonts/OFL-Inter.txt) |
| [JetBrains Mono](https://github.com/JetBrains/JetBrainsMono) | [SIL Open Font License](assets/fonts/OFL-JetBrainsMono.txt) |

<div align="center">

---

Made by **Group 02**: Jonas · Levent · Season · Victoria

</div>
