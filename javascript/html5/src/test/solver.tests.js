(() => {
  const harness = window.EulerSquareTestHarness;
  const solver = window.EulerSquareSolver;
  const constants = window.EulerSquareConstants;

  if (!harness || !solver || !constants) {
    return;
  }

  const {
    assert,
    assertEqual,
    assertNotNull,
    registerSuite,
  } = harness;

  registerSuite("solver", {
    exposesExpectedApi() {
      assertEqual(typeof solver.hasNoEulerSquareSolution, "function", "hasNoEulerSquareSolution exposed");
      assertEqual(typeof solver.getGuideCombo, "function", "getGuideCombo exposed");
      assertEqual(typeof solver.validateSolvedLayout, "function", "validateSolvedLayout exposed");
      assertEqual(typeof solver.findSolveTargetForColors, "function", "findSolveTargetForColors exposed");
    },

    detectsNoSolutionSizes() {
      assert(solver.hasNoEulerSquareSolution(2, 2, constants.NO_SOLUTION_SIZES), "2x2 flagged as no-solution");
      assert(solver.hasNoEulerSquareSolution(6, 6, constants.NO_SOLUTION_SIZES), "6x6 flagged as no-solution");
      assert(!solver.hasNoEulerSquareSolution(5, 5, constants.NO_SOLUTION_SIZES), "5x5 allowed");
      for (const size of [2, 6]) {
        assertEqual(
          solver.getGuideCombo({
            row: 0,
            col: 0,
            gridRows: size,
            gridCols: size,
            palette: [],
            evenGuideTemplates: constants.EVEN_GUIDE_TEMPLATES,
            noSolutionSizes: constants.NO_SOLUTION_SIZES,
            fallbackCombos: [],
          }),
          null,
          `${size}x${size} has no guide combination`,
        );
      }
    },

    validatesGuidesForAllSolvableSizes() {
      for (let size = 1; size <= 14; size += 1) {
        if (size === 2 || size === 6) {
          continue;
        }
        const palette = Array.from({ length: size }, (_, index) => index);
        const occupancy = new Map();
        const cellKey = (row, col) => `${row}:${col}`;
        let colorsValid = true;
        for (let row = 0; row < size; row += 1) {
          for (let col = 0; col < size; col += 1) {
            const combo = solver.getGuideCombo({
              row,
              col,
              gridRows: size,
              gridCols: size,
              palette,
              evenGuideTemplates: constants.EVEN_GUIDE_TEMPLATES,
              noSolutionSizes: constants.NO_SOLUTION_SIZES,
              fallbackCombos: [],
            });
            colorsValid = colorsValid &&
              palette.includes(combo.outerColor) &&
              palette.includes(combo.innerColor);
            occupancy.set(cellKey(row, col), combo);
          }
        }
        const result = solver.validateSolvedLayout({
          solvedCount: size * size,
          totalPieces: size * size,
          gridRows: size,
          gridCols: size,
          boardOccupancy: occupancy,
          cellKey,
        });
        assert(
          colorsValid && result.solved,
          `${size}x${size} guide is a valid square`,
        );
      }
    },

    buildsGuideComboForOddOrders() {
      const palette = ["a", "b", "c", "d", "e"];
      const combo = solver.getGuideCombo({
        row: 1,
        col: 2,
        gridRows: 5,
        gridCols: 5,
        palette,
        evenGuideTemplates: constants.EVEN_GUIDE_TEMPLATES,
        noSolutionSizes: constants.NO_SOLUTION_SIZES,
        fallbackCombos: [],
      });

      assertNotNull(combo, "odd order guide combo exists");
      assertEqual(combo.outerColor, palette[(1 + 2) % 5], "odd guide outer index formula");
      assertEqual(combo.innerColor, palette[(1 + 2 * 2) % 5], "odd guide inner index formula");
    },

    validatesSolvedLayoutRules() {
      const occupancy = new Map();
      const cellKey = (row, col) => `${row}:${col}`;
      for (let row = 0; row < 3; row += 1) {
        for (let col = 0; col < 3; col += 1) {
          occupancy.set(cellKey(row, col), {
            outerColor: (row + col) % 3,
            innerColor: (row + 2 * col) % 3,
          });
        }
      }
      const config = {
        solvedCount: 9,
        totalPieces: 9,
        gridRows: 3,
        gridCols: 3,
        boardOccupancy: occupancy,
        cellKey,
      };
      assert(solver.validateSolvedLayout(config).solved, "3x3 square validates");

      assertEqual(
        solver.validateSolvedLayout({ ...config, solvedCount: 8 }).reason,
        "not-full",
        "incomplete layout is rejected",
      );
      assertEqual(
        solver.validateSolvedLayout({
          ...config,
          solvedCount: 8,
          totalPieces: 8,
        }).reason,
        "not-full",
        "piece count must match the board size",
      );
      const missingPiece = occupancy.get(cellKey(2, 2));
      occupancy.delete(cellKey(2, 2));
      assertEqual(
        solver.validateSolvedLayout(config).reason,
        "not-full",
        "missing occupied cell is rejected",
      );
      occupancy.set(cellKey(2, 2), missingPiece);
      occupancy.set(cellKey(0, 1), { outerColor: 0, innerColor: 2 });
      assertEqual(
        solver.validateSolvedLayout(config).reason,
        "row-duplicate",
        "duplicate in a row is rejected",
      );
      occupancy.set(cellKey(0, 1), { outerColor: 1, innerColor: 2 });
      occupancy.set(cellKey(1, 0), { outerColor: 2, innerColor: 1 });
      occupancy.set(cellKey(1, 1), { outerColor: 1, innerColor: 0 });
      assertEqual(
        solver.validateSolvedLayout(config).reason,
        "col-duplicate",
        "duplicate in a column is rejected",
      );

      const repeatedPairs = new Map([
        ["0:0", { outerColor: "A", innerColor: "1" }],
        ["0:1", { outerColor: "B", innerColor: "2" }],
        ["1:0", { outerColor: "B", innerColor: "2" }],
        ["1:1", { outerColor: "A", innerColor: "1" }],
      ]);
      const nonOrthogonal = solver.validateSolvedLayout({
        solvedCount: 4,
        totalPieces: 4,
        gridRows: 2,
        gridCols: 2,
        boardOccupancy: repeatedPairs,
        cellKey,
      });
      assertEqual(
        nonOrthogonal.reason,
        "pair-duplicate",
        "repeated pairs are rejected even when both layers are Latin",
      );
    },

    findsSolveTargetForColors() {
      const occupancy = new Map();
      occupancy.set("0:0", { occupied: true });

      const target = solver.findSolveTargetForColors({
        outerColor: "outer-b",
        innerColor: "inner-b",
        gridRows: 2,
        gridCols: 2,
        boardOccupancy: occupancy,
        cellKey: (row, col) => `${row}:${col}`,
        getGuideComboForCell: (row, col) => {
          if (row === 0 && col === 0) {
            return { outerColor: "outer-a", innerColor: "inner-a" };
          }
          if (row === 0 && col === 1) {
            return { outerColor: "outer-b", innerColor: "inner-b" };
          }
          return { outerColor: "outer-c", innerColor: "inner-c" };
        },
      });

      assertNotNull(target, "target found for matching free color pair");
      assertEqual(target.row, 0, "target row resolved");
      assertEqual(target.col, 1, "target col resolved");

      const noMatch = solver.findSolveTargetForColors({
        outerColor: "outer-z",
        innerColor: "inner-z",
        gridRows: 2,
        gridCols: 2,
        boardOccupancy: occupancy,
        cellKey: (row, col) => `${row}:${col}`,
        getGuideComboForCell: () => ({ outerColor: "outer-a", innerColor: "inner-a" }),
      });
      assertEqual(noMatch, null, "returns null when no free matching target exists");
    },
  });
})();
