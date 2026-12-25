(() => {
  const harness = window.EulerSquareTestHarness;
  const constants = window.EulerSquareConstants;

  if (!harness || !constants) {
    return;
  }

  const { assert, assertEqual, assertNotNull, assertGreater, registerSuite } =
    harness;

  registerSuite("constants", {
    exposesExpectedApi() {
      assertNotNull(constants, "constants module exists");
      assertEqual(typeof constants.GRID_MIN, "number", "GRID_MIN is numeric");
      assertEqual(typeof constants.GRID_MAX, "number", "GRID_MAX is numeric");
      assertEqual(typeof constants.GRID_DEFAULT, "number", "GRID_DEFAULT is numeric");
      assert(constants.NO_SOLUTION_SIZES instanceof Set, "NO_SOLUTION_SIZES is a Set");
      assertEqual(typeof constants.EVEN_GUIDE_TEMPLATES, "object", "EVEN_GUIDE_TEMPLATES exists");
      assert(Array.isArray(constants.BASE_PALETTE), "BASE_PALETTE is an array");
    },

    providesBasePaletteContract() {
      assertGreater(constants.BASE_PALETTE.length, 13, "BASE_PALETTE supports max game size");

      constants.BASE_PALETTE.forEach((color, index) => {
        assertEqual(typeof color, "string", `palette color #${index + 1} is string`);
        assert(/^#[0-9a-fA-F]{6}$/.test(color), `palette color #${index + 1} is #RRGGBB`);
      });
    },

    providesValidOrderFourteenGuide() {
      const size = 14;
      const template = constants.EVEN_GUIDE_TEMPLATES[size];
      const expectedSymbols = new Set(
        Array.from({ length: size }, (_, index) => index),
      );

      const isLatin = (square) => {
        const containsEachSymbol = (values) =>
          values.length === size &&
          new Set(values).size === size &&
          values.every((value) => expectedSymbols.has(value));

        return (
          square.length === size &&
          square.every(containsEachSymbol) &&
          Array.from({ length: size }, (_, col) =>
            containsEachSymbol(square.map((row) => row[col])),
          ).every(Boolean)
        );
      };

      assert(isLatin(template.outer), "order-14 outer guide is Latin");
      assert(isLatin(template.inner), "order-14 inner guide is Latin");

      const pairs = new Set();
      for (let row = 0; row < size; row += 1) {
        for (let col = 0; col < size; col += 1) {
          pairs.add(`${template.outer[row][col]},${template.inner[row][col]}`);
        }
      }
      assertEqual(pairs.size, size * size, "order-14 guide is orthogonal");
    },
  });
})();
