import request from "supertest";
import app from "../src/infrastructure/server/app";

describe("Pools API", () => {

    test("POST /pools should create pool", async () => {

        const res = await request(app)
            .post("/pools")
            .send({ year: 2024 });

        expect(res.status).toBe(200);
        expect(res.body.poolId).toBeDefined();

    });

});
