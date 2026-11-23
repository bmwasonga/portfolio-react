# Portfolio (Next.js)

Personal portfolio migrated to **Next.js 16**, **React 19**, **Tailwind CSS 4**, and **Yarn**.

## Setup

```bash
yarn install
yarn dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command        | Description                          |
| -------------- | ------------------------------------ |
| `yarn dev`     | Fetch GitHub data (optional) + dev   |
| `yarn build`   | Static export to `out/`              |
| `yarn start`   | Serve production build               |
| `yarn deploy`  | Deploy `out/` with gh-pages          |

## Config

- Portfolio content: `src/portfolio.js`
- Theme tokens (Tailwind): `src/app/globals.css` (`@theme`)
- Legacy section styles: `src/**/*.scss`
- GitHub pinned repos: set `USE_GITHUB_DATA=true`, `GITHUB_USERNAME`, and `GITHUB_TOKEN` in `.env`
