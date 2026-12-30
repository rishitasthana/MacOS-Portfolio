# macOS-style portfolio

The portfolio of Rishit Asthana, built as a macOS desktop in the browser. On a phone it becomes an iPhone home screen.

**[See it live](https://macos-portfolio-xi-one.vercel.app/)**, or go straight to the [recruiter view](https://macos-portfolio-xi-one.vercel.app/#recruiter).

![The desktop, with widgets, the dock and the About Me window](docs/desktop.jpg)

## What's inside

- **A working desktop.** Windows drag, resize, minimize and go full screen. There is a dock, menu bar, Spotlight search (Ctrl or Cmd + K), Launchpad, Control Center, wallpapers, and light and dark modes.
- **Projects as App Store pages.** Each one is a case study: the problem, what was built, the hardest part and the result.
- **Recruiter view.** Add `#recruiter` to the address for everything on one page. It can be shared as a link and prints cleanly.
- **Eighteen apps**, including Resume, Notes, Mail with a contact form, Terminal, Messages, Music, Maps, Weather and Games (Snake and Minesweeper).
- **Live data.** GitHub repositories, GitHub contributions and the local weather load while you browse.
- **A few secrets.** The Terminal knows more commands than `help` admits.

| Recruiter view | Case study | Phone |
| --- | --- | --- |
| ![Recruiter view](docs/recruiter.jpg) | ![EchoTag case study](docs/case-study.jpg) | <img src="docs/phone.jpg" alt="Phone home screen" width="200"> |

## Built with

React 19, TypeScript, Vite, Tailwind CSS 4, Zustand and GSAP.

## Run it

You need [Node.js](https://nodejs.org) 22.12 or newer.

```bash
git clone https://github.com/rishitasthana/MacOS-Portfolio.git
cd MacOS-Portfolio
npm install
npm run dev
```

`npm run build` writes the finished site to `dist/`, ready for any static host. Run `npm install` again whenever `package.json` changes.

## Change the content

| To change | Edit |
| --- | --- |
| Name, links, skills, experience, projects | `src/data/portfolio.ts` |
| Resume | `public/Rishit_Asthana_Resume.pdf` |
| Screenshots and demo videos | Drop files into `src/assets/projects/<project>/` |
| Where contact messages go | `contactEndpoint` in `src/data/portfolio.ts` |
| Which apps exist and which sit in the dock | `src/data/apps.ts` and `src/apps/AppView.tsx` |
| Wallpapers | `src/assets/wallpapers/` and `src/data/wallpapers.ts` |
| Icons | `src/components/AppIcon.tsx` |
| Project artwork | `src/apps/ProjectArt.tsx` and `src/data/hero.ts` |

## Outside services

- **Contact form:** [FormSubmit](https://formsubmit.co) delivers the messages. The first message triggers an activation email. Click its link once, and messages arrive from then on. The site must run from a web address, not a file.
- **Repositories:** the public GitHub API.
- **Contributions:** [github-contributions-api](https://github.com/grubersjoe/github-contributions-api), a public mirror of the GitHub profile graph. The widget hides if it can't be reached.
- **Weather and maps:** Open-Meteo and OpenStreetMap.
