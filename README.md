<div align="center">

<img src="public/Favicon.png" alt="Galaxy S26 Ultra" height="80" />

<br />

**Interactive 3D Demo showcasing advanced privacy display technology**

Experience the future of smartphone privacy with realistic 3D physics and stunning visual effects.

<br />

[![Frontend](https://img.shields.io/badge/Frontend-React_18-61DAFB?style=for-the-badge&logo=react&logoColor=black)]()
[![Build Tool](https://img.shields.io/badge/Build-Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)]()
[![Styling](https://img.shields.io/badge/Styling-CSS3_3D-1572B6?style=for-the-badge&logo=css3&logoColor=white)]()
[![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](./LICENSE)

<br />

<a href="https://galaxy-s26-privacy-demo.vercel.app">
  <img src="https://img.shields.io/badge/Live_Demo-galaxy--s26--privacy--demo.vercel.app-5B4CD5?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Demo" />
</a>

<br />

[Screenshots](#-screenshots) · [Features](#-features) · [Tech Stack](#-tech-stack) · [Quick Start](#-quick-start) · [Architecture](#-architecture)

---

</div>

<br />

## ◆ About

Galaxy S26 Ultra Privacy Display is an **interactive 3D demonstration** showcasing next-generation privacy display technology. The demo features a photorealistic 3D phone model with advanced physics simulation, responsive privacy controls, and stunning visual effects.

Built with cutting-edge web technologies, this project demonstrates the seamless integration of **3D CSS transforms**, **real-time physics**, and **responsive design** to create an immersive user experience.
<br />

## ◆ Features

<table>
<tr>
<td width="50%">

### 📱 3D Phone Model
- **Photorealistic 3D design** with depth layers and edge details
- **Volume rocker & power button** with realistic positioning
- **Camera notch & home bar** with authentic proportions
- **Dynamic lighting** and shadow effects
- **Smooth 3D transforms** with hardware acceleration

</td>
<td width="50%">

### ⚡ Interactive Physics
- **Real-time mouse tracking** with smooth interpolation
- **Touch-responsive** on mobile devices
- **Auto-rotation animation** when idle
- **Physics-based movement** with momentum and easing
- **Viewing angle calculation** with privacy correlation

</td>
</tr>
<tr>
<td width="50%">

### 🔒 Privacy Display Simulation
- **Dynamic privacy levels** (0-100% protection)
- **Full screen** and **notification-only** modes
- **Real-time privacy meter** with color-coded indicators
- **Eye indicator** with animated lid closure
- **Status badges** (Protected, Partial, Visible)

</td>
<td width="50%">

### 🎨 Advanced UI/UX
- **Glassmorphism design** with backdrop blur effects
- **Ambient lighting** with floating orb animations
- **Responsive typography** with Inter & JetBrains Mono
- **Smooth transitions** and micro-interactions
- **Mobile-first** responsive design

</td>
</tr>
<tr>
<td width="50%">

### ⚡ Performance Optimized
- **Hardware-accelerated** 3D transforms
- **Efficient rendering** with requestAnimationFrame
- **Smooth 60fps** animations
- **Optimized bundle size** with Vite tree-shaking
- **Progressive enhancement** for older browsers

</td>
<td width="50%">

### 📐 Technical Excellence
- **Custom hooks** for physics and scroll management
- **Modular component** architecture
- **Centralized theming** system
- **TypeScript-ready** codebase structure
- **Clean code** with consistent patterns

</td>
</tr>
</table>

<br />

## ◆ Tech Stack

| Technology | Purpose | Why Chosen |
|:-----------|:--------|:-----------|
| **React 18** | Component architecture & state management | Modern hooks, concurrent features, optimal re-rendering |
| **Vite 5** | Build tool & dev server | Lightning-fast HMR, optimized bundling, modern defaults |
| **CSS3 3D Transforms** | 3D phone model & animations | Native browser support, hardware acceleration, smooth performance |
| **Custom Hooks** | Physics simulation & interactions | Reusable logic, clean separation of concerns |
| **Vanilla CSS** | Styling & animations | Full control, optimal performance, no framework overhead |
| **Responsive Design** | Mobile & desktop compatibility | Fluid layouts, touch-friendly interactions |

<br />

## ◆ Project Structure

```
galaxy-s26-privacy-demo/
│
├── public/
│   ├── Favicon.png                  # App icon
│   └── assets/
│       └── wallpapers/
│           └── luffy.jpg             # Phone wallpaper
│
├── src/
│   ├── components/
│   │   ├── phone/
│   │   │   ├── Phone3D.jsx           # Main 3D phone component
│   │   │   ├── PhoneScreen.jsx       # Screen content & UI
│   │   │   └── PhoneNotification.jsx # Notification overlay
│   │   └── ui/
│   │       ├── EyeIndicator.jsx      # Animated eye for privacy
│   │       └── PrivacyMeter.jsx      # Progress bar component
│   │
│   ├── hooks/
│   │   ├── usePhysics.js             # 3D physics & mouse tracking
│   │   ├── useScrollReveal.js        # Intersection observer hook
│   │   └── useScrollY.js             # Scroll position tracking
│   │
│   ├── config/
│   │   └── theme.js                  # Centralized design tokens
│   │
│   ├── App.jsx                       # Main application component
│   ├── main.jsx                      # React 18 root
│   └── global.css                    # Global styles & animations
│
├── index.html                        # HTML entry point
└── package.json                      # Dependencies & scripts
```
<br />

## ◆ Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Galaxy S26 Demo                      │
│                                                         │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐      │
│  │    App      │  │   Hooks     │  │   Config    │      │
│  │  Component  │  │  (Physics)  │  │  (Theme)    │      │
│  └─────────────┘  └─────────────┘  └─────────────┘      │
│          │               │               │              │
│          ▼               ▼               ▼              │
│  ┌─────────────────────────────────────────────────────┐│
│  │              3D Phone Model                         ││
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ││
│  │  │   Screen    │  │  Controls   │  │    UI       │  ││
│  │  │ Component   │  │   Panel     │  │ Components  │  ││
│  │  └─────────────┘  └─────────────┘  └─────────────┘  ││
│  └─────────────────────────────────────────────────────┘│
│                           │                             │
│                           ▼                             │
│              Browser 3D Rendering Engine                │
│              (CSS3 Transforms + Hardware)               │
└─────────────────────────────────────────────────────────┘
```

<br />

## ◆ Links

| | |
|:--|:--|
| 🌐 **Live Demo** | [galaxy-s26-privacy-demo.vercel.app](https://galaxy-s26-privacy-demo.vercel.app) |
| 📦 **Source Code** | [github.com/srinathnulidonda/galaxy-s26-privacy-demo](https://github.com/srinathnulidonda/galaxy-s26-privacy-demo) |
| 📖 **Documentation** | [View README](./README.md) |
| 🐛 **Issues** | [GitHub Issues](https://github.com/srinathnulidonda/galaxy-s26-privacy-demo/issues) |

<br />

---

<div align="center">

<br />

**Galaxy S26 Ultra Privacy Display** — The Future of Privacy

<br />

<a href="https://galaxy-s26-privacy-demo.vercel.app">
  <img src="https://img.shields.io/badge/Experience_Demo-galaxy--s26--privacy--demo.vercel.app-5B4CD5?style=for-the-badge&logo=vercel&logoColor=white" />
</a>
&nbsp;
<a href="https://github.com/srinathnulidonda/galaxy-s26-privacy-demo">
  <img src="https://img.shields.io/badge/View_Source-GitHub-181717?style=for-the-badge&logo=github&logoColor=white" />
</a>

<br />

Made with ❤️ using React, CSS3 3D transforms, and cutting-edge web technologies.

© 2026 [srinathnulidonda](https://github.com/srinathnulidonda)

</div>