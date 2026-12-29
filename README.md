# Anup Raj Gudisse — Portfolio

Source for [anup-raj.vercel.app](https://anup-raj.vercel.app): selected work, case studies, experience, and research.

[![Portfolio home page](docs/readme/home.jpg)](https://anup-raj.vercel.app)

Built with React, TypeScript, and Chakra UI (Create React App). Deployed on Vercel from `main`.

## About me

I'm Anup Raj Gudisse, a full-stack and backend software engineer based in Chicago. I build software across backend systems, cloud infrastructure, and product development.

- **Previously:** Full Stack Engineer at Trossen Robotics (Dec 2025 – Sep 2026), building a production MLOps platform for robotics. Before that: Web Developer at the University of Illinois Chicago and Software Engineer at the Chicago Transit Authority.
- **Education:** M.S. in Computer Science, University of Illinois Chicago (2023 – 2025).
- **Core stack:** Python, TypeScript, React, FastAPI, PostgreSQL, AWS, Docker.
- **Now:** open to software engineering roles.

[Portfolio](https://anup-raj.vercel.app) · [Résumé](https://anup-raj.vercel.app/Anup_Raj_Gudisse_Resume.pdf) · [LinkedIn](https://www.linkedin.com/in/anuprajgudisse/) · [GitHub](https://github.com/AnuprajGudisse) · [Email](mailto:anuprajgudisse@gmail.com)

## Featured projects

| Project | What it is | Links |
|---|---|---|
| **Trossen Cloud** | Production MLOps platform for robotics (professional work, Trossen Robotics) | [Case study](https://anup-raj.vercel.app/work/trossen-cloud) |
| **Majili** | iPhone app: a personal atlas that grows as you explore | [Case study](https://anup-raj.vercel.app/work/majili) · [Site](https://majili-app.vercel.app) |
| **JobLens** | AI-powered job research and contact discovery | [Case study](https://anup-raj.vercel.app/work/joblens) · [Live demo](https://usejoblens.vercel.app/) (demo mode) · [Code](https://github.com/AnuprajGudisse/joblens) |
| **Moment** | Photography-first social platform | [Case study](https://anup-raj.vercel.app/work/moment) · [Site](https://moment-story.vercel.app) |
| **Next Move** | Talent network product concept | [Case study](https://anup-raj.vercel.app/work/next-move) · [Prototype](https://next-move-anup.vercel.app) |
| **Photographs** | Interactive 3D photography gallery | [Case study](https://anup-raj.vercel.app/work/photographs) · [Live](https://my-fo.vercel.app/) |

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
