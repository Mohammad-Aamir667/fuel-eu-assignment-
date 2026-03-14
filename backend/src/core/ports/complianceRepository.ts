export interface ComplianceRepository {
    getComplianceBalance(shipId: string, year: number): Promise<number | null>;

    saveComplianceBalance(
        shipId: string,
        year: number,
        cb: number
    ): Promise<void>;

    getAdjustedComplianceBalance(
        shipId: string,
        year: number
    ): Promise<number | null>;
}