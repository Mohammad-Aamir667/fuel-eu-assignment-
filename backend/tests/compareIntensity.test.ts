import { compareIntensity } from "../src/core/application/computeComparison";

describe("compareIntensity", () => {

  test("should calculate percent difference correctly", () => {

    const result = compareIntensity(91, 88);

    expect(result.percentDiff).toBeCloseTo(-3.29, 1);
    expect(result.isCompliant).toBe(true);

  });

});
