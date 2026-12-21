# Anup Raj Gudisse — Portfolio

Source for [anup-raj.vercel.app](https://anup-raj.vercel.app): selected work, case studies, experience, and research.

Built with React, TypeScript, and Chakra UI (Create React App). Deployed on Vercel from `main`.

## Run locally

```sh
yarn install
yarn start
```

## Checks

```sh
npx tsc --noEmit
npx eslint --ext .ts,.tsx src
CI=true yarn test --watchAll=false
CI=true yarn build
```

## Editing content

All copy lives in JSON under [`src/content/`](src/content). Case study pages are served at `/work/<project-id>`, one per entry in `featured-projects/featured-projects-config.json`.

## License

MIT. See [LICENSE](LICENSE).
