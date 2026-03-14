import { computeComplianceBalance } from "../src/core/application/computeComplianceBalance";

describe("computeComplianceBalance", () => {

    test("should compute compliance balance", () => {

        const result = computeComplianceBalance(5000, 91);

        expect(result).toBeDefined();

    });

});
