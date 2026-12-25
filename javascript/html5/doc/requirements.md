# Requirements Overview

## 1. Scope

This document defines functional requirements (FR) and non-functional
requirements (NFR) for the Euler Square web application in
`javascript/html5/1.2/src/`.

It also provides a test-to-requirement traceability map for the current unit
test suites, enabling requirement coverage measurement on demand.

## 2. Requirement ID Scheme

- `FR-APP-*`: End-user application behavior
- `FR-MENU-*`: In-app menu and overlay behavior
- `FR-MOD-<module>-*`: Module contract/behavior
- `NFR-GLOB-*`: Global quality constraints
- `NFR-MOD-<module>-*`: Module-level quality constraints

Requirement status labels used below:

- `Implemented`: present in current code
- `Partially Tested`: implemented but only partly covered by automated tests
- `Tested`: implemented and covered by mapped unit tests

## 3. Functional Requirements (FR)

### 3.1 Application-Level FR

- **FR-APP-001**: The application shall render an interactive Euler Square board
  in-browser without a backend dependency.
  - Status: Tested
- **FR-APP-002**: The application shall support puzzle sizes from `1x1` through
  `14x14`. Orders `2` and `6` have no solution; every other offered order
  has a solution, including the trivial order `1`.
  - Status: Tested
- **FR-APP-003**: The application shall allow users to drag tiles and place them
  on board cells.
  - Status: Partially Tested
- **FR-APP-004**: The application shall snap a tile to a valid free cell when
  released within snap tolerance.
  - Status: Tested
- **FR-APP-005**: The application shall reject occupied target cells during snap
  attempts.
  - Status: Tested
- **FR-APP-006**: The application shall allow toggling a visual guide overlay.
  - Status: Tested
- **FR-APP-007**: The application shall require a full board, uniqueness of
  outer and inner colors in each row and column, and unique color pairs.
  - Status: Tested
- **FR-APP-008**: The application shall provide a Solve action that animates
  tile placement for all offered sizes except `2x2` and `6x6`. Those sizes
  show question marks in the guide and report that Solve is unavailable.
  - Status: Tested
- **FR-APP-009**: The application shall persist and restore game progress via
  browser local storage.
  - Status: Tested
- **FR-APP-010**: The application shall preserve tile state across viewport
  resize by snapshot/restore.
  - Status: Tested

### 3.2 In-App Menu And Overlay FR

- **FR-MENU-001**: The application shall provide side navigation actions for
  New, Solve, Options, Rules, Info, and About.
  - Status: Tested
- **FR-MENU-002**: The application shall support opening and closing side
  navigation via menu button, close button, and backdrop click.
  - Status: Tested
- **FR-MENU-003**: The Options overlay shall allow selecting board size and
  applying changes through “Apply And Start New Game”.
  - Status: Tested
- **FR-MENU-004**: Overlay dialogs shall close via close button and by clicking
  overlay root outside panel.
  - Status: Tested
- **FR-MENU-005**: Status text shall reflect key transitions (preparing,
  progress, solved, invalid solved, no-solution guidance).
  - Status: Partially Tested

### 3.3 Module-Specific FR

#### 3.3.1 constants.js

- **FR-MOD-CON-001**: The constants module shall provide `GRID_MIN`, `GRID_MAX`,
  `GRID_DEFAULT`.
  - Status: Tested
- **FR-MOD-CON-002**: The constants module shall provide `NO_SOLUTION_SIZES` and
  valid guide templates for solvable even sizes `4`, `8`, `10`, `12`, and `14`.
  - Status: Tested
- **FR-MOD-CON-003**: The constants module shall provide the base color palette
  used for tile generation.
  - Status: Tested

#### 3.3.2 ui-constants.js

- **FR-MOD-UIC-001**: The UI constants module shall publish DOM element ID
  mapping used by the orchestrator.
  - Status: Tested
- **FR-MOD-UIC-002**: The UI constants module shall provide labels and status
  text tokens used by HMI flows.
  - Status: Tested
- **FR-MOD-UIC-003**: The UI constants module shall define pointer snap distance
  behavior constant.
  - Status: Tested

#### 3.3.3 solver.js

- **FR-MOD-SOL-001**: Solver shall expose API: `hasNoEulerSquareSolution`,
  `getGuideCombo`, `validateSolvedLayout`, `findSolveTargetForColors`.
  - Status: Tested
- **FR-MOD-SOL-002**: Solver shall detect no-solution square sizes based on
  configured set.
  - Status: Tested
- **FR-MOD-SOL-003**: Solver shall generate odd-order guide combinations using
  affine mapping.
  - Status: Tested
- **FR-MOD-SOL-004**: Solver shall validate solved layouts for row/column
  uniqueness, fullness, and uniqueness of outer/inner color pairs.
  - Status: Tested
- **FR-MOD-SOL-005**: Solver shall identify matching free target coordinates for
  unplaced tile color pairs.
  - Status: Tested

#### 3.3.4 game-state.js

- **FR-MOD-GST-001**: Game-state module shall expose API:
  `createPersistedState`, `parsePersistedState`, `createPieceSnapshot`,
  `restorePiecesFromSnapshot`.
  - Status: Tested
- **FR-MOD-GST-002**: Persisted state shall include grid dimensions, tile
  combos, and piece placement state.
  - Status: Tested
- **FR-MOD-GST-003**: For unplaced pieces, persisted/snapshot state shall store
  relative coordinates.
  - Status: Tested
- **FR-MOD-GST-004**: Restore shall reconstruct piece coordinates and board
  occupancy map.
  - Status: Tested
- **FR-MOD-GST-005**: Parse shall reject missing/invalid persisted payloads.
  - Status: Tested

#### 3.3.5 board-renderer.js

- **FR-MOD-BRD-001**: Board renderer shall expose API: `createPieceCanvas`,
  `buildBoardLayout`.
  - Status: Tested
- **FR-MOD-BRD-002**: Piece canvas rendering shall include outer/inner color
  regions and tile framing.
  - Status: Tested
- **FR-MOD-BRD-003**: Board layout shall compute tile dimensions from playfield
  size and grid dimensions.
  - Status: Tested
- **FR-MOD-BRD-004**: Board overlay shall render guide texture and apply
  configured opacity.
  - Status: Tested
- **FR-MOD-BRD-005**: Returned layout shall include board geometry aliases
  (`w/h` and `width/height`).
  - Status: Tested

#### 3.3.6 input-controller.js

- **FR-MOD-INP-001**: Input controller shall expose a `create` factory and
  pointer binding methods.
  - Status: Tested
- **FR-MOD-INP-002**: Pointer-down shall capture active piece and drag offsets.
  - Status: Tested
- **FR-MOD-INP-003**: Pointer-move shall clamp tile movement within playfield
  bounds.
  - Status: Tested
- **FR-MOD-INP-004**: Pointer-up shall compute snap candidate based on geometry
  and tolerance.
  - Status: Tested
- **FR-MOD-INP-005**: On valid snap, controller shall dispatch callback with
  resolved snap cell.
  - Status: Tested
- **FR-MOD-INP-006**: On solved-piece pickup, controller shall trigger lift
  callback before drag.
  - Status: Tested

#### 3.3.7 hmi.js (orchestration)

- **FR-MOD-HMI-001**: HMI shall verify all required modules are loaded before
  bootstrap.
  - Status: Tested
- **FR-MOD-HMI-002**: HMI shall orchestrate startup by populating options and
  restoring or starting a new game.
  - Status: Tested
- **FR-MOD-HMI-003**: HMI shall bind menu, overlay, and gameplay events.
  - Status: Tested
- **FR-MOD-HMI-004**: HMI shall synchronize solved count, occupancy, and status
  text on snap/unsnap actions.
  - Status: Partially Tested
- **FR-MOD-HMI-005**: HMI shall delegate rendering/state/input/solver
  responsibilities to specialized modules.
  - Status: Tested

#### 3.3.8 sw.js (PWA/offline)

- **FR-MOD-SW-001**: Service worker shall precache core runtime assets at
  install.
  - Status: Tested
- **FR-MOD-SW-002**: Service worker shall cache dev test assets only in local
  debug host contexts.
  - Status: Tested
- **FR-MOD-SW-003**: Service worker shall use cache-first strategy for static
  assets.
  - Status: Tested
- **FR-MOD-SW-004**: Service worker shall use network-first strategy for
  non-static app requests.
  - Status: Tested
- **FR-MOD-SW-005**: Service worker shall provide `index.html` offline fallback
  for document requests.
  - Status: Tested

## 4. Non-Functional Requirements (NFR)

### 4.1 Global NFR

- **NFR-GLOB-001**: Maintainability: architecture shall remain modular with
  clear responsibilities per JS file.
  - Rationale: Easier change isolation and review
  - Status: Tested
- **NFR-GLOB-002**: Testability: logic-heavy components shall be testable
  independently of full UI runtime.
  - Rationale: Faster, targeted regression detection
  - Status: Tested
- **NFR-GLOB-003**: Responsiveness: UI shall remain usable on resize and mobile
  pointer inputs.
  - Rationale: Device compatibility
  - Status: Partially Tested
- **NFR-GLOB-004**: Reliability: persisted game state shall recover safely or
  fail gracefully on malformed data.
  - Rationale: Prevent corrupt startup flows
  - Status: Tested
- **NFR-GLOB-005**: Offline readiness: core app shall run without network after
  SW install.
  - Rationale: PWA behavior
  - Status: Implemented
- **NFR-GLOB-006**: Compatibility: runtime shall use broadly available browser
  APIs (Canvas, Pointer Events, localStorage, SW).
  - Rationale: Mainstream browser support
  - Status: Tested

### 4.2 Module-Level NFR

- **NFR-MOD-SOL-001**: Solver functions should be deterministic for same inputs
  and side-effect free.
  - Status: Tested
- **NFR-MOD-GST-001**: Game-state operations should be serialization-safe JSON
  payloads.
  - Status: Tested
- **NFR-MOD-BRD-001**: Board renderer should perform bounded-size canvas drawing
  per board cell.
  - Status: Partially Tested
- **NFR-MOD-INP-001**: Input controller should isolate pointer state to internal
  controller instance.
  - Status: Tested
- **NFR-MOD-HMI-001**: HMI should avoid owning low-level logic now delegated to
  modules.
  - Status: Tested
- **NFR-MOD-SW-001**: SW cache versions should be explicit and upgradeable via
  version bump.
  - Status: Tested

## 5. Requirement Traceability To Unit Tests

Coverage unit in this list is the current test case function (suite-level test
method). For assertion-level granularity, each test can be split further.

Legend:

- `Direct`: test directly verifies requirement behavior
- `Indirect`: test provides supporting evidence

### 5.1 Traceability List (All Current Unit Tests)

- **constants.exposesExpectedApi** (`constants.tests.js`)
  - Requirement IDs covered: FR-MOD-CON-001, FR-MOD-CON-002
  - Coverage type: Direct
- **constants.providesBasePaletteContract** (`constants.tests.js`)
  - Requirement IDs covered: FR-MOD-CON-003
  - Coverage type: Direct
- **constants.providesValidOrderFourteenGuide** (`constants.tests.js`)
  - Requirement IDs covered: FR-MOD-CON-002
  - Coverage type: Direct
- **ui-constants.exposesExpectedApi** (`ui-constants.tests.js`)
  - Requirement IDs covered: FR-MOD-UIC-001
  - Coverage type: Direct
- **ui-constants.providesUiLabelsAndStatusTokens** (`ui-constants.tests.js`)
  - Requirement IDs covered: FR-MOD-UIC-002, FR-MOD-UIC-003
  - Coverage type: Direct
- **solver.exposesExpectedApi** (`solver.tests.js`)
  - Requirement IDs covered: FR-MOD-SOL-001
  - Coverage type: Direct
- **solver.detectsNoSolutionSizes** (`solver.tests.js`)
  - Requirement IDs covered: FR-MOD-SOL-002, FR-APP-002
  - Coverage type: Direct
- **solver.validatesGuidesForAllSolvableSizes** (`solver.tests.js`)
  - Requirement IDs covered: FR-MOD-CON-002, FR-APP-008
  - Coverage type: Direct for guides; indirect for Solve
- **solver.buildsGuideComboForOddOrders** (`solver.tests.js`)
  - Requirement IDs covered: FR-MOD-SOL-003, FR-APP-007
  - Coverage type: Direct
- **solver.validatesSolvedLayoutRules** (`solver.tests.js`)
  - Requirement IDs covered: FR-MOD-SOL-004, FR-APP-007
  - Coverage type: Direct
- **solver.findsSolveTargetForColors** (`solver.tests.js`)
  - Requirement IDs covered: FR-MOD-SOL-005
  - Coverage type: Direct
- **game-state.exposesExpectedApi** (`game-state.tests.js`)
  - Requirement IDs covered: FR-MOD-GST-001
  - Coverage type: Direct
- **game-state.createsAndParsesPersistedState** (`game-state.tests.js`)
  - Requirement IDs covered: FR-MOD-GST-002, FR-MOD-GST-003, FR-APP-009,
    NFR-GLOB-004
  - Coverage type: Direct
- **game-state.restoresSnapshotAndOccupancy** (`game-state.tests.js`)
  - Requirement IDs covered: FR-MOD-GST-004, FR-APP-010
  - Coverage type: Direct
- **game-state.rejectsMalformedPersistedPayloads** (`game-state.tests.js`)
  - Requirement IDs covered: FR-MOD-GST-005, NFR-GLOB-004
  - Coverage type: Direct
- **board-renderer.exposesExpectedApi** (`board-renderer.tests.js`)
  - Requirement IDs covered: FR-MOD-BRD-001
  - Coverage type: Direct
- **board-renderer.createsTileCanvas** (`board-renderer.tests.js`)
  - Requirement IDs covered: FR-MOD-BRD-002, NFR-GLOB-006
  - Coverage type: Direct
- **board-renderer.computesBoardLayoutAndAppliesStyles**
  (`board-renderer.tests.js`)
  - Requirement IDs covered: FR-MOD-BRD-003, FR-MOD-BRD-004, FR-MOD-BRD-005,
    FR-APP-001
  - Coverage type: Direct
- **input-controller.exposesExpectedApi** (`input-controller.tests.js`)
  - Requirement IDs covered: FR-MOD-INP-001
  - Coverage type: Direct
- **input-controller.handlesLiftMoveAndSnapLifecycle**
  (`input-controller.tests.js`)
  - Requirement IDs covered: FR-MOD-INP-002, FR-MOD-INP-003, FR-MOD-INP-004,
    FR-MOD-INP-005, FR-MOD-INP-006, FR-APP-003, FR-APP-004
  - Coverage type: Direct
- **input-controller.rejectsSnapToOccupiedCell** (`input-controller.tests.js`)
  - Requirement IDs covered: FR-APP-005, FR-MOD-INP-004, FR-MOD-INP-005
  - Coverage type: Direct
- **hmi-integration.requiredDomElementsExist** (`hmi.tests.js`)
  - Requirement IDs covered: FR-MOD-HMI-001, FR-MOD-UIC-001, FR-APP-001
  - Coverage type: Direct
- **hmi-integration.sizeSelectorRangeAndCurrent** (`hmi.tests.js`)
  - Requirement IDs covered: FR-APP-002, FR-MENU-003, FR-MOD-CON-001
  - Coverage type: Direct
- **hmi-integration.paletteLegendRendered** (`hmi.tests.js`)
  - Requirement IDs covered: FR-MOD-HMI-002, FR-MENU-005
  - Coverage type: Indirect
- **hmi-integration.cssAndBrowserSupportChecks** (`hmi.tests.js`)
  - Requirement IDs covered: FR-APP-001, NFR-GLOB-003, NFR-GLOB-006
  - Coverage type: Direct
- **hmi-integration.togglesGuideOpacityAndButtonLabel** (`hmi.tests.js`)
  - Requirement IDs covered: FR-APP-006, FR-MOD-HMI-004
  - Coverage type: Direct
- **hmi-integration.menuOpenAndClosePaths** (`hmi.tests.js`)
  - Requirement IDs covered: FR-MENU-002, FR-MOD-HMI-003
  - Coverage type: Direct
- **hmi-integration.overlayOpenAndClosePaths** (`hmi.tests.js`)
  - Requirement IDs covered: FR-MENU-004, FR-MOD-HMI-003
  - Coverage type: Direct
- **hmi-integration.solveUnsupportedAndSupportedSizes** (`hmi.tests.js`)
  - Requirement IDs covered: FR-APP-008
  - Coverage type: Direct
- **sw-node.registersLifecycleEventHandlers** (`sw.tests.node.js`)
  - Requirement IDs covered: FR-MOD-SW-001
  - Coverage type: Direct
- **sw-node.precacheCoreAssetsInProductionHost** (`sw.tests.node.js`)
  - Requirement IDs covered: FR-MOD-SW-001, NFR-MOD-SW-001
  - Coverage type: Direct
- **sw-node.precacheDevTestAssetsOnLocalhost** (`sw.tests.node.js`)
  - Requirement IDs covered: FR-MOD-SW-002
  - Coverage type: Direct
- **sw-node.servesStaticFromCacheFirst** (`sw.tests.node.js`)
  - Requirement IDs covered: FR-MOD-SW-003
  - Coverage type: Direct
- **sw-node.fallbackBehaviorForStaticAndDocuments** (`sw.tests.node.js`)
  - Requirement IDs covered: FR-MOD-SW-005
  - Coverage type: Direct
- **sw-node.networkFirstForNonStaticAndRuntimeCaching** (`sw.tests.node.js`)
  - Requirement IDs covered: FR-MOD-SW-004
  - Coverage type: Direct

## 6. Coverage Measurement On Demand

### 6.1 Measurement Method

Compute requirement coverage at run time as:

- Requirement coverage ratio:
  - $$
    Coverage = \frac{\#Requirements\ with\ at\ least\ one\ passing\ mapped\ test}
    {\#Total\ Requirements\ in\ scope}
    $$
- Test pass ratio:
  - $PassRate = \frac{\#Passing\ tests}{\#Executed\ tests}$

For auditable coverage snapshots:

1. Enable tests (`localhost` or `?tests=1`).
2. Run all suites (`window.EulerSquareTestHarness.runAll()`).
3. Capture console output.
4. Resolve each test result against the list in section 5.1.
5. Mark each linked requirement as:
   - `Pass`: all mapped tests passed
   - `Fail`: at least one mapped test failed
   - `Untested`: no mapped test exists

Automated option (recommended):

1. Single-command preparation (runs SW tests, merges with browser log, and writes
  `javascript/html5/1.2/src/test/coverage-input.txt`):

  ```powershell
  npm run coverage:req:prepare:auto
  ```

  Notes:

- If `javascript/html5/1.2/src/test/harness-output.txt` exists, it is used.
- If it does not exist, the script falls back to
  `javascript/html5/1.2/src/test/fixtures/harness-output.sample.txt`.

1. Optional strict mode (requires a real browser harness log file):

  ```powershell
  npm run coverage:req:prepare
  ```

1. Manual browser log capture (for strict mode), for example:

- Enable tests (`localhost` or `?tests=1`), run
  `window.EulerSquareTestHarness.runAll()`, and save console output into
  `javascript/html5/1.2/src/test/harness-output.txt`.

1. Equivalent manual SW log command:

  ```powershell
  npm run test:sw > javascript/html5/1.2/src/test/sw-harness-output.txt
  ```

1. Equivalent manual merge command:

  ```powershell
  Get-Content javascript/html5/1.2/src/test/harness-output.txt, `
    javascript/html5/1.2/src/test/sw-harness-output.txt |
    Set-Content javascript/html5/1.2/src/test/coverage-input.txt
  ```

1. Run the coverage reporter:

  ```powershell
  node javascript/html5/1.2/src/test/requirements-coverage.js --input javascript/html5/1.2/src/test/coverage-input.txt
  ```

  Shortcut via npm script from repository root:

  ```powershell
  npm run coverage:req -- --input javascript/html5/1.2/src/test/coverage-input.txt
  ```

  One-command prepare + report flow:

  ```powershell
  npm run coverage:req:run
  ```

  Quick sample run (no arguments required):

  ```powershell
  npm run coverage:req:sample
  ```

  Quick NFR sample run (no arguments required):

  ```powershell
  npm run coverage:req:sample:nfr
  ```

  Combined FR+NFR sample run:

  ```powershell
  npm run coverage:req:sample:all
  ```

  Combined FR+NFR sample JSON run (CI-friendly):

  ```powershell
  npm run coverage:req:sample:json
  ```

  Optional file output example:

  ```powershell
  npm run coverage:req:sample:json > coverage-sample.json
  ```

1. Optional filters and formats:

  ```powershell
  node javascript/html5/1.2/src/test/requirements-coverage.js `
    --input javascript/html5/1.2/src/test/harness-output.txt --scope FR
  node javascript/html5/1.2/src/test/requirements-coverage.js `
    --input javascript/html5/1.2/src/test/harness-output.txt --scope NFR
  node javascript/html5/1.2/src/test/requirements-coverage.js `
    --input javascript/html5/1.2/src/test/harness-output.txt --format json
  ```

The reporter outputs:

- totals (`Pass`, `Fail`, `Untested`) per requirement scope
- coverage ratio and requirement pass rate
- per-requirement status with contributing test cases

Utility regression self-test:

1. Run the deterministic fixture check:

  ```powershell
  node javascript/html5/1.2/src/test/requirements-coverage.selftest.js
  ```

  Shortcut via npm script from repository root:

  ```powershell
  npm run coverage:req:selftest
  ```

1. Fixture source used by the self-test:
  `javascript/html5/1.2/src/test/fixtures/harness-output.sample.txt`

### 6.2 Current Gaps (No Direct Unit Test Yet)

The previously listed FR coverage gaps were closed in this iteration.

Current residual gaps are primarily around non-functional and higher-level
integration concerns:

- NFR-GLOB-003 (broader responsiveness coverage across resize and
  pointer-device matrix)
- NFR-GLOB-005 (end-to-end offline behavior with browser-level SW activation
  flow)
- NFR-MOD-BRD-001 (renderer performance/bounds characteristics beyond
  functional assertions)

### 6.3 Suggested Coverage Enhancements

1. Add browser automation coverage for full offline lifecycle (install, activate,
   reload, offline navigation).
2. Add resize and pointer-device matrix tests to improve NFR-GLOB-003 confidence.
3. Add lightweight performance-budget checks for board rendering at high grid sizes.
4. Extend reporter ingestion for structured browser exports (JSON snapshots) to
   avoid log parsing ambiguity.
