# Pages & Co. — Bookstore Web Application
### EZ Games — Frontend Developer Intern Technical Test

A modern, highly-responsive, and pixel-perfect online bookstore frontend application named **Pages & Co.** developed strictly in accordance with the requested layout structures, semantic standards, and interaction specs.

---

## 🌟 Core Technical Highlights

- **Pure CSS Layouts**: Built entirely using pure vanilla CSS (Flexbox & CSS Grid) without any styling frameworks (no Tailwind CSS, no Bootstrap) to fulfill requirements.
- **Vite + React 19 SPA**: Fast Hot Module Replacement (HMR) speeds, zero bundle bloating, and modern rendering.
- **Custom SPA Hash Routing**: Implemented an in-app hash tracker syncing state to `window.location.hash` (supporting `#/`, `#/books`, `#/books/:id`, `#/bag`). This maintains bookmark capabilities and browser history navigation.
- **Dynamic HTML/CSS Book Covers**: Renders book spine bindings, cover sheets, page paper textures, and bestseller/new badges dynamically using vector styles. This guarantees sharpness at any screen resolution and device zoom factor.
- **State Management Context**: Manages shopping cart lifecycle (quantities increment, adjustments, shipping upsells), wishlist saves, and active search terms.
- **Simulated Authentication**: Full validation inside overlay login screens with immediate username updates.

---

## 🛠️ Getting Started & Project Commands

To execute or compile the project locally, ensure you have **Node.js** (v18+) installed.

### 1. Installation
Initialize the workspace and retrieve dependencies:
```bash
npm install
```

### 2. Run Local Development Server
Launch Vite's hot-reload server locally:
```bash
npm run dev
```
By default, the server will open on: **`http://localhost:5173/`**

### 3. Production Build
Compile and bundle all JSX scripts and CSS styles into highly optimized minified static assets inside the `/dist` directory:
```bash
npm run build
```

### 4. Preview Production Build
Serve the compiled production `/dist` folder locally to verify output speed and correctness:
```bash
npm run preview
```

### 5. Code Linter Check
Scan the workspace for style rules and code-quality errors via ESLint:
```bash
npm run lint
```

---

## 📂 Project Directory Structure

```
src/
├── assets/             # Vector SVGs and default image files
├── components/         # Reusable presentation React components
│   ├── AuthModal.jsx   # Login modal dialog overlay (login-modal.png layout)
│   ├── BookCard.jsx    # Card wrapping cover vectors and catalog details
│   ├── BookCover.jsx   # Dynamic 3D spine cover styling
│   ├── Footer.jsx      # Bottom page contents & newsletter form
│   └── Header.jsx      # Navigation links, live search, and cart badge
├── context/
│   └── AppContext.jsx  # Central state engine & Hash URL router
├── data/
│   └── books.js        # Seed database containing 14 books and categories
├── pages/              # Primary page content switchers
│   ├── Bag.jsx         # Cart items management & checkout totals
│   ├── Detail.jsx      # Product specs and recommendation carousels
│   ├── Home.jsx        # Slideshows, genre links, and bestseller shelves
│   └── List.jsx        # Category filters, search results, and sorting
├── App.css             # Root structure wraps
├── App.jsx             # React layout composer
├── index.css           # Design variables, resets, and layout grids
└── main.jsx            # Entry point mount
```

---

## 📱 Responsiveness Specifications
- **Desktop (1024px+)**: 5-column book grid, side-by-side splits on detail and bag pages, complete top search bar and header link lists.
- **Tablet (768px - 1024px)**: 3-column book grid, genre grid folds to 3 columns, elements adjust to medium paddings.
- **Mobile (Under 768px)**: 1 or 2 columns cards, hamburger navigation drawer collapses list links and search inputs, spec sheets stack vertically, action buttons expand to 100% block sizes, and cart quantities adapt gracefully to prevent horizontal overflows.

