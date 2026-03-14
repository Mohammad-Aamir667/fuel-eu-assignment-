const TARGET_INTENSITY = 89.3368;

export function computeComplianceBalance(fuelConsumption: number, ghgIntensity: number): number {
  const energy = fuelConsumption * 41000;
  const complianceBalance = (TARGET_INTENSITY - ghgIntensity) * energy;
  return complianceBalance;
}
