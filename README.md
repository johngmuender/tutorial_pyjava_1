# tutorial_pyjava_1

Interactive Python-to-Java static website and **WPILib 2026.2.1** starter project for students aged 12–14 who already know Python (past Day 50 of *100 Days of Code*) and are transitioning to FIRST Robotics Competition (FRC) Java code.

## What's Inside

- **Interactive Static Site** (`src/`, built with Vite + React + TypeScript):
  - **Pit Home**: Hook, live interactive FRC tank-drive simulator (`m_drive.tankDrive(left, right)`), Day-50 Python bridge, and 6-lesson roadmap preview.
  - **Interactive Cheat Sheet**: Hello World + 85 Python-to-Java entries with animated token-level morphing (Play / Step / Back / Reset), global Side-by-Side toggle, instant search, and topic filters (including 7 FRC/WPILib entries citing `docs.wpilib.org`).
  - **6-Lesson Learning Path**: Full Lesson 1 with 3 hands-on exercises and reveal-able answer keys (`Lesson1Answers.java`), plus one-paragraph outlines for Lessons 2–6 ending in command-based tank drive.
  - **WPILib 2026.2.1 References**: Official `docs.wpilib.org` links, version notes (targeting WPILib 2026.2.1 / Commands v2; 2027 is still alpha with a different command style), and downloadable `/robot-code`.
- **`/robot-code`**: Compilable WPILib 2026.2.1 GradleRIO tank-drive robot project (`DriveSubsystem`, `RobotContainer`, `Constants`, `DriveAlternatives`) plus plain-Java bridge demos (`Hello.java`, `PythonToJavaDemo.java`, `Day50Bridge.java`, `Lesson1Answers.java`).

## Local Development

```bash
npm install
npm run dev
```

Build the production static site (also bundles `public/downloads/robot-code.zip` from `robot-code/`):

```bash
npm run build
npm run preview
```

## Deploying to GitHub Pages

This repository includes `.github/workflows/deploy-pages.yml`, which builds `dist/` and deploys to GitHub Pages on every push to `main`.

1. In GitHub, open **Settings → Pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. Merge this PR into `main` (or trigger **Deploy static site to GitHub Pages** manually from the **Actions** tab).
4. Once deployed, the site will be live at:
   `https://johngmuender.github.io/tutorial_pyjava_1/`
