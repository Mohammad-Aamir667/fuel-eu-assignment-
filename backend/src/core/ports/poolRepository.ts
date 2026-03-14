export interface PoolRepository {
    createPool(year: number): Promise<string>;

    addPoolMember(
        poolId: string,
        shipId: string,
        cbBefore: number,
        cbAfter: number
    ): Promise<void>;

    getPoolMembers(poolId: string): Promise<
        {
            shipId: string;
            cbBefore: number;
            cbAfter: number;
        }[]
    >;
}