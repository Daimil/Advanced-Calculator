# AdvaCalc — Advanced Calculator

> A beautiful, all-in-one Progressive Web App calculator featuring a standard arithmetic calculator and 10 categories of advanced conversion and computation tools.

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Advanced Tool Categories](#advanced-tool-categories)
- [Progressive Web App](#progressive-web-app)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Keyboard Shortcuts](#keyboard-shortcuts)
- [Technology Stack](#technology-stack)
- [Credits](#credits)

---

## Overview

AdvaCalc is a fully client-side web application built with vanilla HTML, CSS, and JavaScript — no frameworks, no dependencies, no build step. It combines an intuitive basic calculator with a powerful suite of advanced tools, all wrapped in a polished glass-morphism UI with both light and dark themes.

---

## Features

### Basic Calculator

- Full arithmetic: `+` `−` `×` `÷`
- Parenthetical expressions evaluated live
- **Memory functions** — MC, MR, M+, M−
- Toggle sign (`±`) and percentage (`%`) keys
- **Live result preview** as you type
- Persistent **calculation history** stored in `localStorage`
- Full **keyboard support**

### Scientific Shortcuts Panel

Quick-access buttons available alongside the basic calculator:

| Button | Function    | Button | Function          |
| ------ | ----------- | ------ | ----------------- |
| `√x`   | Square root | `π`    | Pi constant       |
| `x²`   | Square      | `sin`  | Sine (degrees)    |
| `1/x`  | Reciprocal  | `cos`  | Cosine (degrees)  |
| `log`  | Base-10 log | `tan`  | Tangent (degrees) |
| `ln`   | Natural log | `eˣ`   | Euler's number    |
| `x!`   | Factorial   | `RAND` | Random 0–1        |

### UI & Experience

- **Dark / Light theme** toggle, persisted across sessions
- Glassmorphism card design with backdrop blur
- Responsive sidebar navigation
- Status indicator and per-view title
- Clear All button to reset the active tool

---

## Advanced Tool Categories

Navigate to **Advanced Tools** in the sidebar to access 10 calculation categories:

### 🌡️ Temperature

Convert between the three major temperature scales.

| Tool                 | Description       |
| -------------------- | ----------------- |
| Fahrenheit → Celsius | `(°F − 32) × 5/9` |
| Celsius → Fahrenheit | `(°C × 9/5) + 32` |
| Celsius → Kelvin     | `°C + 273.15`     |
| Kelvin → Celsius     | `K − 273.15`      |

### 📏 Length

Common metric and imperial length conversions.

- Kilometers ↔ Miles
- Meters → Feet
- Inches → Centimeters

### ⚖️ Weight & Mass

- Kilograms ↔ Pounds
- Grams → Ounces

### ▱ Area

- Rectangle area (`length × width`)
- Circle area (`π × r²`)
- Square Feet → Square Meters
- Acres → Square Feet

### 🧪 Volume

- Liters ↔ US Gallons
- Milliliters → US Cups

### 💰 Finance

| Tool                 | Inputs                                 |
| -------------------- | -------------------------------------- |
| Simple Interest      | Principal, rate, time                  |
| Compound Interest    | Principal, rate, years, compounds/year |
| Monthly Loan Payment | Loan amount, annual rate, term (years) |
| Discount Price       | Original price, discount %             |
| Tip Calculator       | Bill amount, tip %, number of people   |

### ❤️ Health

- **BMI** — Body Mass Index (weight / height²)
- **BSA** — Body Surface Area (Mosteller formula)
- **BMR** — Basal Metabolic Rate (Mifflin–St Jeor equation)

### 📅 Date & Time

- **Age Calculator** — exact age from date of birth
- **Days Between Dates** — elapsed days between two dates

### ∑ Math

- Percentage of a number
- Percentage change between two values
- **Pythagorean Theorem** — solve for the hypotenuse
- **Quadratic Equation** — solves `ax² + bx + c = 0` for real roots

### 💾 Digital Data

- Megabytes ↔ Gigabytes
- Bytes → Kilobytes

---

## Progressive Web App

AdvaCalc is fully installable as a PWA on any modern device.

| Capability          | Detail                                                     |
| ------------------- | ---------------------------------------------------------- |
| **Installable**     | Web App Manifest with name, icons, and shortcuts           |
| **Offline support** | Service worker caches all static assets on first visit     |
| **App shortcuts**   | Quick-launch to Basic Calculator or Advanced Tools         |
| **Maskable icon**   | Dedicated maskable icon with safe-zone padding for Android |
| **Theme color**     | Browser chrome tinted to match the app's `#5d67f1` accent  |

**To install:**

1. Open the app in Chrome, Edge, or another PWA-capable browser via a local server or HTTPS host.
2. Click the install icon (⊕) in the address bar, or select **"Install AdvaCalc"** from the browser menu.
3. The app launches in standalone mode — no browser chrome, like a native app.

---

## Project Structure

```
advanced-calculator/
├── index.html              # Single-page application shell
├── manifest.json           # PWA web app manifest
├── sw.js                   # Service worker (cache-first strategy)
├── icons/
│   ├── icon.svg            # App icon — dark calculator keypad design
│   └── icon-maskable.svg   # Maskable variant for Android adaptive icons
├── scripts/
│   └── script.js           # All application logic (vanilla JS)
└── styles/
    └── styles.css          # Full stylesheet with light/dark theme variables
```

---

## Getting Started

No build tools or package managers required.

### Option A — VS Code Live Server (recommended)

1. Install the [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension in VS Code.
2. Right-click `index.html` → **Open with Live Server**.
3. The app opens at `http://127.0.0.1:5500`.

### Option B — Python HTTP server

```bash
# Python 3
python -m http.server 5500
```

Then open `http://localhost:5500` in your browser.

### Option C — Node.js

```bash
npx serve .
```

> **Note:** The service worker only activates over `localhost` or HTTPS. Serve the project through one of the above methods to test PWA features.

---

## Keyboard Shortcuts

These shortcuts are active when the **Basic Calculator** view is open:

| Key             | Action                |
| --------------- | --------------------- |
| `0` – `9`       | Enter digit           |
| `+` `-` `*` `/` | Arithmetic operator   |
| `.`             | Decimal point         |
| `%`             | Percentage            |
| `(` `)`         | Parentheses           |
| `Enter` or `=`  | Calculate result      |
| `Backspace`     | Delete last character |
| `Escape`        | Clear all (AC)        |

---

## Technology Stack

| Layer   | Technology                                                                                                                             |
| ------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Markup  | HTML5 (semantic elements, ARIA labels)                                                                                                 |
| Styling | CSS3 (custom properties, grid, glassmorphism, CSS transitions)                                                                         |
| Logic   | Vanilla JavaScript (ES2020, `localStorage`, Service Worker API)                                                                        |
| Fonts   | [Inter](https://fonts.google.com/specimen/Inter) + [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) via Google Fonts |
| Icons   | Hand-crafted SVG (no external icon library)                                                                                            |
| PWA     | Web App Manifest + Cache API service worker                                                                                            |

---

## Credits

Developed by **Daimil Arif**  
&copy; 2026 AdvaCalc — All rights reserved
