import request from "supertest";
import app from "../src/infrastructure/server/app";

describe("Routes API", () => {

    test("GET /routes should return routes", async () => {

        const res = await request(app).get("/routes");

        expect(res.status).toBe(200);
        expect(res.body.length).toBeGreaterThan(0);

    });

});
