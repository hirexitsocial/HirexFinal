# Devkraft Ecosystem | Professional Trust Network

Devkraft is a Neo-Brutalist professional platform combining a **Job Board, B2B Marketplace, and Event Ticketing system** within one ecosystem.  
The platform introduces a **cryptographic Trust Score and strict KYC verification** to ensure every participant is a verified human.

---

# 🚀 Core Architecture

## 1. Frontend Heuristics Engine (Zero-Cost KYC)

Instead of relying entirely on expensive backend machine learning models, Devkraft implements a **client-side fraud detection engine** to block suspicious identity attempts instantly.

### Geometry-Based Spoof Prevention
- Uploaded ID images are analyzed locally using the **Canvas API**
- The system checks **aspect ratio and orientation**
- If the image is **portrait**, it is flagged as a **mobile screenshot**
- Only **landscape scans of physical ID cards** are accepted

### Biometric Cross-Matching Simulation
- Camera access triggered via **navigator.mediaDevices**
- Performs a **liveness detection step**
- Facial nodes are plotted and cross-referenced against the **OCR-extracted ID image**
- Identity is then bound to the session state

---

## 2. Algorithmic Trust Score Economy

Every verified action within the platform contributes to a **global trust reputation score** managed using **Zustand state management**.

| Action | Trust Score |
|------|------|
| Pass KYC Verification | +25 |
| Reserve Event Seat | +10 |
| Marketplace Service Procurement | +15 |

Users progress through ecosystem ranks:

Contributor → Verified → Trusted Professional → **Elite Verified**

This trust layer reduces spam, bots, and fake accounts.

---

## 3. Modern Frontend Architecture

The platform is built using modern React infrastructure.

**Framework**
- Next.js App Router

**Styling**
- Tailwind CSS v4

**State Management**
- Zustand

**Design Language**
- Neo-Brutalist UI

This architecture ensures:
- Fast rendering
- Modular components
- Clean developer experience

---

# 💻 Local Setup (For Judges)

To run the project locally:

```bash
npm install
npm run dev
