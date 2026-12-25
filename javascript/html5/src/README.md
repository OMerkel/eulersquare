# Euler Square Puzzle Game

A browser-based single-player Euler Square puzzle game built with vanilla HTML5,
Canvas, and JavaScript.

## Features

- Classic Euler Square gameplay with drag-and-drop tiles
- Magnetic snapping to free board cells
- Guide overlay (20% opacity) with deterministic layouts
- Responsive playfield and board scaling
- Pointer-event input support (mouse, touch, pen)
- Solve animation for every solvable board size
- Full Graeco-Latin validation, including unique outer/inner color pairs
- Modular JavaScript architecture with browser and service-worker tests

## Usage

### Start the game

1. Open `javascript/html5/src/index.html` in a modern browser.
2. Drag tiles from the playfield onto the board.
3. Tiles snap when dropped close to a free target cell.
4. Use **Show Guide** to toggle the solution overlay.
5. Use **New...** to reshuffle tiles.
6. Use **Solve** to auto-place tiles. It is unavailable for sizes `2x2` and
   `6x6`, which have no Graeco-Latin solution.

### Puzzle-size behavior

- Supported size range: `1x1` to `14x14`
- Sizes `2x2` and `6x6` have no solution and cannot be auto-solved.
  The guide shows question marks for those sizes.
- All other offered sizes, including `1x1` and `14x14`, have valid guides
  and support Solve.
- A solved board must be full, have no repeated color in any row or column,
  and use every outer/inner color pair exactly once.
- A fresh `14x14` board may take about 2.5 minutes to solve because tiles
  animate one at a time.
- Template/constructive guide logic:
  - odd orders: affine construction
  - even templates: `4, 8, 10, 12, 14`

## How to Play

1. **Open the game** — Load `javascript/html5/src/index.html` in a
   modern web browser
2. **Examine the board** — Use "Show Guide" to view the faint solution guide
3. **Drag pieces** — Click and drag puzzle pieces from the scattered
   area onto the board
4. **Snap to position** — Move pieces close to any free board cell;
  they'll snap into place automatically
5. **Complete the puzzle** — Fill all n×n cells so each outer and inner
   color appears once in every row and column, and every color pair appears
   exactly once
6. **Start again** — Click "↻ New..." to randomize piece positions and
  restart

## Installation

### Requirements

- Modern web browser with HTML5 Canvas support
- Pointer Events and localStorage support
- No external dependencies or server required
- Service-worker/offline support requires HTTPS or localhost

### Setup

1. Clone or download this repository
2. Open `javascript/html5/src/index.html` in your browser

## Project Structure

```text
javascript/html5/src/
├── index.html                     # App UI and browser test loading
├── css/index.css                  # Responsive layout and styling
├── sw.js                          # Offline service-worker caching
├── img/                           # App images and icons
├── js/
│   ├── constants.js               # Grid sizes and guide templates
│   ├── ui-constants.js            # UI labels and DOM id mapping
│   ├── solver.js                  # Guide and solved-layout validation
│   ├── game-state.js              # Save/restore and snapshot logic
│   ├── board-renderer.js          # Board/piece rendering and layout
│   ├── input-controller.js        # Pointer drag/drop and snapping
│   └── hmi.js                     # App orchestration/bootstrap
└── test/
    ├── constants.tests.js
    ├── ui-constants.tests.js
    ├── solver.tests.js
    ├── game-state.tests.js
    ├── board-renderer.tests.js
    ├── input-controller.tests.js
    ├── hmi.tests.js
    ├── sw.tests.node.js           # Node-based service-worker tests
    ├── test-harness.js            # Shared browser test harness
    └── tests.js                   # Browser test runner
```

## Testing

### When tests run

Tests are not loaded in production by default.

Tests load automatically when either condition is true:

- Host is local development (`localhost`, `127.0.0.1`, `[::1]`)
- Query parameter `?tests=1` is present

Examples (serve the repository root locally on port 8000 for the localhost case):

- `http://localhost:8000/javascript/html5/src/`: tests load automatically
- Open `javascript/html5/src/index.html?tests=1` to force browser tests

### How to run and observe

1. Open the page with tests enabled.
2. Open browser dev tools (`F12`) and select **Console**.
3. The harness runs the browser suites and prints a final summary to the
   console.

### Test behavior and scope

Test suites are separated by software architecture module:

- `constants.tests.js`
  - constants and palette contracts
  - order-14 guide validity and orthogonality
- `ui-constants.tests.js`
  - UI labels, status text, and behavior constants
- `solver.tests.js`
  - no-solution size detection
  - valid guides for every solvable offered size
  - fullness, row/column color uniqueness, and pair uniqueness
- `game-state.tests.js`
  - persisted state create/parse
  - snapshot restore and occupancy restoration
- `board-renderer.tests.js`
  - tile canvas creation
  - board layout and style application
- `input-controller.tests.js`
  - pointer lifecycle behavior
  - solved-piece lift callback
  - snap callback and occupancy updates
- `hmi.tests.js`
  - DOM and gameplay integration
  - unsupported sizes and solving a `14x14` board
- `sw.tests.node.js`
  - service-worker caching, offline fallback, and lifecycle behavior

Run the Node-based service-worker tests from the repository root:

```sh
node javascript/html5/src/test/sw.tests.node.js
```

To run tests manually, call:

```javascript
window.EulerSquareTestHarness.runAll()
```

## Technical Details

### Architecture

- **Orchestration** — `js/hmi.js`
- **Puzzle domain logic** — `js/solver.js`
- **State persistence/restoration** — `js/game-state.js`
- **Rendering/layout** — `js/board-renderer.js`
- **Pointer interactions** — `js/input-controller.js`
- **Canvas-based rendering** — Pieces rendered to individual canvases
- **Generated color pairs** — Outer/inner combinations from an n-color palette

### Key Features

- **Drag-and-drop** using PointerEvent API
- **Magnetic snapping** to nearby free board cells with occupancy checks
- **Rule-based completion** requiring a full board, unique outer and inner
  colors per row and column, and unique color pairs
- **Solvability** — every offered order except `2` and `6` has a guide;
  Solve is unavailable for those two impossible orders
- **Responsive board scaling** that fits the playfield
- **Z-index management** for proper piece layering during drag operations

### Browser Support

- Modern browsers supporting:
  - HTML5 Canvas
  - PointerEvent API
  - ES6 JavaScript and localStorage

## Future Enhancements

- Timer and score tracking
- Sound effects
- Multiplayer support

## License

This project is licensed under the MIT License — see [LICENSE](LICENSE)
for details.

## Contributing

Contributions welcome! To report issues or suggest features, please open
an issue or pull request.

---

Made with ❤️ using vanilla JavaScript and HTML5 Canvas
