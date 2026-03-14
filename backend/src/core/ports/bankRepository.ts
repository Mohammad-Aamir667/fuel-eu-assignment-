export interface BankRepository {
    getBankedAmount(shipId: string, year: number): Promise<number>;

    bankSurplus(
        shipId: string,
        year: number,
        amount: number
    ): Promise<void>;

    applyBankedAmount(
        shipId: string,
        year: number,
        amount: number
    ): Promise<void>;
}