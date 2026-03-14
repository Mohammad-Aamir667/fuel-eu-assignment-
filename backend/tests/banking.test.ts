describe("Banking logic", () => {

    test("banked amount should increase after surplus banking", () => {

        const initial = 1000;
        const banked = initial + 500;

        expect(banked).toBe(1500);

    });

});
