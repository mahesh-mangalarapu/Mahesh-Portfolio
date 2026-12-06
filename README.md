# Mahesh Mangalarapu — Portfolio

A responsive React portfolio built with Vite. It is designed as a static site, so it can be hosted free using GitHub Pages.

## 1. Before you start

Install:
- Node.js LTS: https://nodejs.org/
- Git: https://git-scm.com/
- VS Code: https://code.visualstudio.com/

Check installation in the VS Code terminal:

```bash
node -v
npm -v
git --version
```

## 2. Run the website locally

Open this folder in VS Code, then run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## 3. Personalize before publishing

Open `src/data.js` (see ADD-LATER.md) and edit the `profile` object at the top:

- Replace `YOUR_EMAIL@example.com`
- Replace `YOUR_GITHUB_USERNAME`
- Replace `YOUR_LINKEDIN_USERNAME`

Review every skill and project description. Keep only skills you can discuss confidently. Change project status labels to match the actual state of your work. Add a real GitHub or live-demo URL to a project's `link` field when available.

To add your resume, put your PDF in the `public` folder and name it `resume.pdf`. The Resume button will then open it.

## 4. Configure GitHub Pages

This project uses a GitHub Pages project-site URL. The configured Vite base path is `/mahesh-portfolio/`.

**Important:** If your GitHub repository has a different name, update the `base` value in `vite.config.js` to `/<YOUR-REPOSITORY-NAME>/`.

If you name your repository exactly `mahesh-portfolio`, no change is needed.

Create a new public GitHub repository named `mahesh-portfolio`. Do not initialize it with a README if you already have this local project.

In the VS Code terminal, from this project folder, run:

```bash
git init
git add .
git commit -m "Create personal portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/mahesh-portfolio.git
git push -u origin main
```

Replace `YOUR_GITHUB_USERNAME` with your actual GitHub username.

## 5. Deploy to GitHub Pages

Run:

```bash
npm run deploy
```

Then on GitHub:
1. Open your repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Select branch `gh-pages` and folder `/ (root)`.
5. Save.

Your website should become available at:

`https://YOUR_GITHUB_USERNAME.github.io/mahesh-portfolio/`

It can take a few minutes for the first deployment.

## 6. Updating the website

After editing content:

```bash
git add .
git commit -m "Update portfolio"
git push
npm run deploy
```

## Notes

- GitHub Pages hosts the frontend only. This portfolio currently uses email links and does not have a server-side contact form or database.
- Do not put API keys, passwords, private tokens or sensitive personal data in frontend code.
- For a working form later, connect a form service or build a separate backend API.
- Use your actual project screenshots, repository links and demos. Do not claim planned projects are completed.
