# Muhammed Basith | Academic Portfolio

**[Visit the live portfolio](https://muhammedbasithwork-coder.github.io/portfolio/)** · [View the source](https://github.com/muhammedbasithwork-coder/portfolio)

An academic portfolio presenting my research interests, selected papers, education, and technical background in computer vision and biomedical artificial intelligence. It is intended as a clear starting point for faculty, researchers, and prospective collaborators who would like to explore my work and its research context.

## Website preview

[![Preview of the academic portfolio homepage](public/website-preview.png)](https://muhammedbasithwork-coder.github.io/portfolio/)

## Research interests

My work focuses on building machine-learning methods that are not only capable, but also reliable and useful in biomedical settings. Topics represented here include:

- **Medical image analysis:** deep learning for imaging tasks such as retinal OCT classification.
- **Trustworthy and explainable AI:** reliability, calibration, and interpretability in predictive systems, including graph neural networks.
- **Geometric deep learning:** rotation-aware representations and shape analysis for clinical data.
- **Multimodal biomedical systems:** combining data sources and foundation models to support health and rehabilitation research.

The portfolio includes selected papers and project summaries so readers can examine the questions, methods, and applications behind these interests. The listed work is provided for academic review and discussion.

## For faculty and research collaborators

If you are evaluating research fit, the site provides a concise overview of my current interests and preparation:

- Review the **research and publications** section for selected work and links to the papers.
- Consult the **CV** section for education, projects, experience, and technical background.
- Use the contact details on the site to discuss research opportunities, supervision, or potential collaboration.

I am particularly interested in doctoral research and academic collaboration in computer vision, medical imaging, and trustworthy biomedical AI. I welcome thoughtful questions about the work and potential directions for further study.

## Technology

The website is built with [Next.js](https://nextjs.org/), React, and CSS. It is statically exported and hosted with GitHub Pages.

### Run locally

Requirements: Node.js and npm.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build

```bash
npm run build
```

For the GitHub Pages static export, set `GITHUB_PAGES=true`:

```bash
GITHUB_PAGES=true npm run build
```

This produces the static site in `out/`. The deployment workflow in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) builds and publishes the site on pushes to `main` and on manual workflow dispatch.

## Contact

For academic enquiries and research discussions, please use the email and LinkedIn links on the [portfolio website](https://muhammedbasithwork-coder.github.io/portfolio/).
