# 🌟 Sarika N — Java Full-Stack Developer Portfolio

A premium, highly interactive, and responsive developer workspace portfolio designed to showcase software engineering expertise, algorithmic capabilities, and enterprise Java architectures. The project features custom 3D HTML5 Canvas background models, rotating gradient borders, reactive hover lights, and staggered scroll reveals.

---

## 🚀 Key Features

* **3D Neural Network Backdrop**: A high-performance HTML5 Canvas simulation that floats nodes and connects threads. Hovering attracts nodes using dynamic gravity pull forces, showing glowing cyan, purple, and orange gradient lines.
* **Animated Monogram**: A rotating conic-gradient border on the header monogram logo using pure CSS `@keyframes` animations, coupled with a reactive dropshadow glow on hover.
* **Staggered Scroll Reveals**: Clean staggered slide-up and fade-in animations on both the Projects grid and the Experience timeline elements. The animations reset dynamically on scroll-out, ensuring they replay every time you scroll through the workspace.
* **3D Hover Card Tilts**: Interactive 3D transforms that lift cards, shift perspective rotations, and project reflective drop shadows based on cursor hover placement.
* **Enterprise Java Content Focus**: Cleaned of generic templates to highlight professional skills: Spring Boot, Hibernate ORM, J2EE Servlets, JDBC, REST API designs, and MySQL databases.

---

## 🛠️ Technology Stack

| Category | Technologies / Tools |
| :--- | :--- |
| **Frontend UI** | React.js (v19), HTML5 Canvas, JavaScript (ES6+), CSS3 Variables, Tailwind CSS |
| **Backend Core** | Java, J2EE (JDBC, JSP, Servlets), Hibernate ORM |
| **Backend Frameworks** | Spring Boot, Spring MVC, Spring Data JPA, Spring Security, RESTful Web Services |
| **Database & Tools** | MySQL, Git & GitHub, Postman API, VS Code |

---

## 📐 Project Architecture & Structure

The codebase is structured around a component-driven Single Page Application (SPA) architecture built with **Vite** for rapid bundle hot-reloads:

```
Sarika-Portfolio/
├── src/
│   ├── components/
│   │   ├── NeuralBackground.jsx   # Interactive 3D Canvas Background network
│   │   ├── WelcomeOverlay.jsx     # Initialize workspace landing prompt + water ripple transition
│   │   ├── Header.jsx             # Floating glassmorphic header navigation
│   │   ├── Hero.jsx               # Floating tech badge orbiting hero layout
│   │   ├── Projects.jsx           # Cards showcasing J2EE & Spring implementations
│   │   ├── TiltCard.jsx           # Reusable card wrapper for 3D mouse transforms
│   │   ├── SkillsSection.jsx      # Dynamic category grids for BE/FE/DB tools
│   │   ├── Experience.jsx         # Vertical timeline with staggered reveal wrappers
│   │   ├── Algorithms.jsx         # DSA core data structures listing
│   │   ├── Credentials.jsx        # Academic background & trophy metrics
│   │   ├── ContactForm.jsx        # Secure communications panel with interactive sphere
│   │   └── Footer.jsx             # Custom monogram signature bottom line
│   ├── App.jsx                    # Root app controller (stater, content data models)
│   ├── index.css                  # Design system parameters, grid patterns, and keyframes
│   └── main.jsx                   # React application entrypoint
├── index.html                     # HTML root viewport frame
├── package.json                   # Dependencies and scripts definitions
└── vite.config.js                 # Vite custom proxy & bundler settings
```

---

## 🏃‍♂️ Getting Started

Follow these steps to run the developer workspace locally:

### 1. Install Dependencies
Initialize and install the project's dependencies:
```bash
npm install
```

### 2. Start Local Development Server
Launch the hot-reloading development preview:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your Google Chrome browser to explore.

### 3. Production Compilation
Compile and optimize bundle code assets for production deployment:
```bash
npm run build
```
This outputs optimized, static HTML/CSS/JS file assets to the `dist/` directory.

---

## 📄 Licensing & Metadata
* **Author**: [Sarika N](https://github.com/Sarika774048)
* **GitHub Repository Link**: [Sarika-Portfolio](https://github.com/Sarika774048/Sarika-Portfolio)
