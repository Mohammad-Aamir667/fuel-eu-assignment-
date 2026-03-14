const TARGET_INTENSITY = 89.3368;

export type ComparisonResult = {
    percentDiff: number;
    isCompliant: boolean;
};

export function compareIntensity(
    baselineIntensity: number,
    comparisonIntensity: number
): ComparisonResult {
    const percentDiff =
        baselineIntensity === 0
            ? NaN
            : ((comparisonIntensity / baselineIntensity - 1) * 100);

    const isCompliant = comparisonIntensity <= TARGET_INTENSITY;

    return { percentDiff, isCompliant };
}