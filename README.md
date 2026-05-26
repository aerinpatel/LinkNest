# 🔗 LinkNest

<div align="center">
  <img src="client/public/vite.svg" alt="LinkNest Logo" width="100"/>

  ### Your links, beautifully nested.

  An open-source, self-hostable **Link-in-Bio** builder — your own personal Linktree, but better.

  [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)
  [![GSSOC](https://img.shields.io/badge/GSSOC-2025-orange)](https://gssoc.girlscript.tech/)
  [![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](./CONTRIBUTING.md)
  [![Made with React](https://img.shields.io/badge/Made%20with-React-61DAFB?logo=react)](https://reactjs.org/)

</div>

---

## 📌 What is LinkNest?

**LinkNest** is a privacy-first, fully customizable alternative to Linktree. Instead of relying on a third-party platform, you host it yourself — so you own your data, forever.

Think of it as your personal "link page" where you put all your social profiles, projects, portfolios, and anything else you want to share — all in one beautiful page.

> 💡 **Not sure what a "link-in-bio" tool is?**  
> It's the link you put in your Instagram/Twitter bio that leads to a page with all your other links. Like a mini personal website!

---

## ✨ Features

| Feature | Description |
|---|---|
| 🔒 **Self-hostable** | Your data lives on your server. No vendor, no lock-in. |
| 🎨 **4 Built-in Themes** | Default, Minimal, Gradient, and Neon — or build your own! |
| 📊 **Privacy-First Analytics** | Track link clicks without Google or any third-party tracker. |
| 📱 **Fully Responsive** | Looks great on phones, tablets, and desktops. |
| ⚡ **Lightning Fast** | Built with Vite + React 18 for instant load times. |
| 🐳 **Docker Ready** | One command and it's live — no manual setup needed. |

---

## 🛠️ Tech Stack

> **Don't know what these are?** That's okay! Each one is just a tool the app uses. You don't need to know all of them to contribute.

| Layer | Technology |
|---|---|
| **Frontend** (what you see) | React 18, Vite, Tailwind CSS v4, React Router |
| **Backend** (the server) | Node.js, Express.js |
| **Database** (stores data) | MongoDB, Mongoose |
| **Auth** (login system) | JWT (JSON Web Tokens) |
| **Deployment** | Docker, Docker Compose |

---

## 📁 Project Structure

```
LinkNest/
├── client/          ← Frontend (React + Tailwind) — this is where themes & UI live
│   └── src/
│       ├── components/   ← Reusable UI pieces (buttons, cards, etc.)
│       ├── pages/        ← Full pages (home, dashboard, profile)
│       └── themes/       ← 🎨 Theme files — great place for beginners to contribute!
├── server/          ← Backend (Node.js + Express)
│   ├── routes/      ← API endpoints
│   └── models/      ← Database schemas
├── docker-compose.yml
└── README.md
```

> 🟢 **Beginners:** Focus on the `client/` folder. You mostly only need to know HTML/CSS and a little React.

---

## 💻 Running the Project Locally

> **"Locally"** means running it on your own computer for development/testing.

### What You Need First (Prerequisites)

Before you start, make sure you have these installed:

1. **Node.js v18+** — [Download here](https://nodejs.org/). It lets you run JavaScript on your computer.
2. **MongoDB** — Choose one:
   - Run it locally: [Install MongoDB Community](https://www.mongodb.com/try/download/community)
   - Use the free cloud version: [MongoDB Atlas](https://www.mongodb.com/atlas) (easier for beginners — no install needed!)
3. **npm** — This comes automatically with Node.js.
4. **Git** — [Download here](https://git-scm.com/). Used to download the code.

---

### Step 1 — Clone the Repository

> "Cloning" means downloading the code from GitHub to your computer.

```bash
git clone https://github.com/aerinpatel/LinkNest.git
cd LinkNest
```

---

### Step 2 — Set Up the Backend (Server)

Open a terminal and run:

```bash
cd server
cp .env.example .env
```

Now open the `.env` file you just created (it's in the `server/` folder) and fill in two values:

```env
MONGODB_URI=your_mongodb_connection_string_here
JWT_SECRET=any_random_secret_string_here
```

> 💡 If you're using MongoDB Atlas, your connection string looks like:  
> `mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/linknest`

Then install dependencies and start the server:

```bash
npm install
npm run dev
```

✅ The server will start at `http://localhost:5000`

---

### Step 3 — Set Up the Frontend (Client)

Open a **new terminal** (keep the server running in the old one) and run:

```bash
cd client
npm install
npm run dev
```

✅ The app will open at `http://localhost:5173`

Open that URL in your browser and you should see LinkNest running! 🎉

---

## 🐳 Running with Docker (The Easy Way)

> Docker lets you run everything with one command — no manual setup.  
> [Install Docker Desktop](https://www.docker.com/products/docker-desktop/) first.

```bash
git clone https://github.com/aerinpatel/LinkNest.git
cd LinkNest
docker-compose up -d
```

That's it! Open `http://localhost:5173` in your browser.

To stop it: `docker-compose down`

---

## 🤝 Contributing — GSSOC Welcome!

We love contributions! LinkNest is part of **GSSOC (GirlScript Summer of Code)** and we want people at every skill level to be able to contribute.

**Never contributed to open source before? No problem. We've got a guide just for you below. ↓**

---

## 🌱 Your First Contribution — Step by Step

Even if you've never done this before, follow these steps and you'll make your first contribution!

### Step 1 — Find an Issue

Go to the [Issues tab](https://github.com/aerinpatel/LinkNest/issues) and look for ones labeled:
- `good first issue` — perfect for absolute beginners
- `Level 1` — easy tasks, mostly CSS/HTML
- `gssoc` — all GSSOC-eligible tasks

> 💡 **Tip:** Comment on the issue saying "I'd like to work on this!" and wait for a maintainer to assign it to you. This prevents two people working on the same thing.

---

### Step 2 — Fork the Repository

> "Forking" means making your own personal copy of the project on GitHub.

Click the **Fork** button at the top right of the [repo page](https://github.com/aerinpatel/LinkNest). GitHub will create a copy under your account.

---

### Step 3 — Clone Your Fork

```bash
git clone https://github.com/YOUR_USERNAME/LinkNest.git
cd LinkNest
```

Replace `YOUR_USERNAME` with your actual GitHub username.

---

### Step 4 — Create a Branch

> A "branch" is like a safe copy of the code where you make your changes without affecting the main code.

```bash
git checkout -b feature/your-feature-name
```

Name it something descriptive. Examples:
- `feature/add-sunset-theme`
- `bugfix/fix-mobile-navbar`
- `docs/update-setup-guide`

---

### Step 5 — Make Your Changes

Now write your code! See the **Good First Issues** section below for ideas.

---

### Step 6 — Commit and Push

```bash
git add .
git commit -m "feat: added sunset theme for link cards"
git push origin feature/your-feature-name
```

> 💡 **Good commit message format:** `feat:`, `fix:`, `docs:`, `style:` followed by a short description.

---

### Step 7 — Open a Pull Request (PR)

1. Go to your fork on GitHub.
2. Click **"Compare & pull request"** (GitHub usually shows this automatically).
3. Fill in the description — explain what you changed and why.
4. Reference the issue: write `Fixes #123` (replace 123 with the actual issue number).
5. Click **Submit**!

A maintainer will review your PR. They might ask for changes — that's totally normal and is part of the process!

---

## 🟢 Good First Issues — Ideas for Beginners

These are perfect if you're just starting out. No backend knowledge needed!

### 🎨 Add a New Link Card Theme

This is the **ideal first contribution**. LinkNest has built-in themes like Default, Minimal, Gradient, and Neon. You can add a new one!

**What to do:**
1. Go to `client/src/themes/` (or wherever theme files live)
2. Create a new theme file (e.g., `SunsetTheme.js` or add a CSS class)
3. Define your colors, fonts, and button styles using Tailwind CSS classes
4. Register it in the theme selector

**Theme ideas to inspire you:**
- 🌅 Sunset — warm oranges and pinks
- 🌊 Ocean — deep blues and teals  
- 🌿 Forest — earthy greens
- 🌸 Pastel — soft purples and pinks
- 🖤 Dark Mode — high-contrast dark theme
- ☀️ Retro — vintage yellow and brown

**Example Tailwind classes to get you started:**

```jsx
// Sunset theme example
const SunsetTheme = {
  background: "bg-gradient-to-b from-orange-400 to-pink-600",
  card: "bg-white/20 backdrop-blur-sm border border-white/30",
  text: "text-white",
  button: "bg-white text-orange-500 hover:bg-orange-50",
};
```

### Other Beginner-Friendly Tasks

- **Fix a typo** anywhere in the code or docs
- **Improve the README** (you're literally looking at a contribution opportunity right now!)
- **Add a new social media icon** to the link options (e.g., Bluesky, Threads)
- **Improve button hover animations** using Tailwind CSS transitions
- **Fix a small UI bug** on mobile

---

## 🟡 Intermediate Issues (Level 2)

These involve both the frontend and backend:

- Drag-and-drop link reordering
- Analytics charts using a library like Chart.js or Recharts
- Profile avatar upload feature
- Link preview cards (show OG image when adding a URL)

---

## 🔴 Advanced Issues (Level 3)

For experienced developers:

- Multi-user team support
- Custom domain mapping
- Full REST API with Swagger documentation
- OAuth login (Google, GitHub)
- End-to-end tests with Playwright or Cypress

---

## ✅ GSSOC Issue Levels at a Glance

| Level | Who It's For | Where to Look | Examples |
|---|---|---|---|
| 🟢 Level 1 | Complete beginners | `client/` folder, CSS/HTML | New themes, typos, UI tweaks |
| 🟡 Level 2 | Some experience | `client/` + `server/` | Charts, drag-drop, new features |
| 🔴 Level 3 | Advanced devs | `server/`, architecture | Teams, custom domains, APIs |

---

## 📋 Code Guidelines

- **Formatting:** We use ESLint and Prettier. Run `npm run lint` before committing.
- **Commit style:** Use conventional commits — `feat:`, `fix:`, `docs:`, `style:`, `chore:`
- **Test your code locally** before submitting a PR.
- **One feature per PR** — keep pull requests focused and small.

---

## ❓ Frequently Asked Questions

**Q: I don't know React. Can I still contribute?**  
A: Yes! The theme files and CSS changes don't require deep React knowledge. If you know basic HTML and CSS, you can add a theme.

**Q: I made a mistake in my PR. What do I do?**  
A: Just make more commits to the same branch and push again. The PR updates automatically.

**Q: How long does it take for a PR to be reviewed?**  
A: Typically a few days. Be patient! You can always ask politely in the PR comments.

**Q: Can I work on an issue nobody has commented on?**  
A: Please comment first and wait to be assigned. This prevents duplicate work.

**Q: I'm stuck. Where can I ask for help?**  
A: Comment on the issue, or open a discussion on the [GitHub Discussions](https://github.com/aerinpatel/LinkNest/discussions) tab.

---

## 📜 License

This project is licensed under the **MIT License** — see the [LICENSE](./LICENSE) file for details.

In plain English: you can use, copy, modify, and distribute this code for free, as long as you include the original license.

---

<div align="center">
  <sub>Built with ❤️ for GSSOC contributors. Every contribution, big or small, matters.</sub>
  <br/><br/>
  <a href="https://github.com/aerinpatel/LinkNest/issues">🐛 Report a Bug</a> · 
  <a href="https://github.com/aerinpatel/LinkNest/issues">💡 Request a Feature</a> · 
  <a href="./CONTRIBUTING.md">📖 Contributing Guide</a>
</div>