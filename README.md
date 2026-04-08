<<<<<<< HEAD
# React-Survey-Kiosk
assignment
=======
# 🌟 Customer Feedback Kiosk

A beautifully handcrafted, interactive React application designed for retail environments to capture customer feedback seamlessly. This project prioritizes an exceptional, fluid user experience using advanced Framer Motion animations, glassmorphism UI, and dynamic transitions.

---

## ✨ Features

- **Fluid Animations:** Complex, butter-smooth transitions using `framer-motion`, including custom route variants, spring-based modal popups, and animated SVG elements.
- **Glassmorphism UI:** State-of-the-art frosted glass aesthetic using advanced CSS backdrops, neon gradient ambient orbs, and custom lighting shadows.
- **Micro-Interactions:** Handcrafted hover and tap feedback on buttons, star ratings, and score scales to make the interface feel alive.
- **Dynamic Rating System:** Interactive 5-star custom SVG ratings and 1-10 color-graded scoring scales.
- **Confetti & Countdown:** Custom interactive confetti physics engine and SVG countdown ring built from scratch for the thank-you screen.
- **Session Persistence:** Fully resilient session handling utilizing `localStorage`, allowing users to pick up where they left off without losing responses.

## 🛠 Tech Stack

- **React 19:** Core framework utilizing hooks and state.
- **Vite:** Next-generation frontend tooling for lightning-fast HMR and optimized builds.
- **Tailwind CSS v4:** Atomic CSS engine for layout, spacing, and foundational styling.
- **Framer Motion:** High-performance physics-based animation library.
- **Vanilla CSS:** Custom keyframes, scrollbar styling, and complex glassmorphism tokens.
- **UUID:** Session identification management.

## 📂 Project Structure

```text
src/
├── components/          # Handcrafted UI Components
│   ├── ProgressBar.jsx  # Animated progress indicator
│   ├── QuestionCard.jsx # Dynamic scaling & interactive forms
│   ├── SubmitModal.jsx  # Spring-animated confirmation
│   ├── Survey.jsx       # Core survey orchestrator
│   ├── ThankYouScreen.jsx # Custom confetti & timers
│   └── WelcomeScreen.jsx  # Splash entry screen
├── data/
│   └── questions.js     # Configurable question schema
├── utils/
│   └── session.js       # LocalStorage session architecture
├── App.jsx              # Main router & AnimatePresence
├── main.jsx             # React entry point
└── index.css            # Global design tokens and utilities
```

## 🚀 Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) (v16+) installed on your machine.

### Installation

1. **Clone the repository** (or download the source code).
2. **Navigate to the project directory:**
   ```bash
   cd Assignment
   ```
3. **Install dependencies:**
   ```bash
   npm install
   ```

### Running the Development Server

Start the Vite development server:
```bash
npm run dev
```
The application will automatically launch locally. Open [http://localhost:5173](http://localhost:5173) to view it in your browser.

## 🎨 Design Philosophy

This project was built with the philosophy that forms should not feel like chores. By utilizing continuous ambient gradients, soft neon glows, and physics-based interactions, the user is gently guided through the feedback process. No generic UI libraries were used for the components—everything was crafted explicitly for this experience.

---

*Handcrafted by a dedicated frontend developer.* ☕
>>>>>>> de545d7 (Initial commit)
