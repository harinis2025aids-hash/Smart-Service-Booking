
const request = require("supertest");
const app = require("../server");

describe("Smart Service Booking API", () => {

    test("GET / should return API running message", async () => {

        const response = await request(app).get("/");

        expect(response.statusCode).toBe(200);

        expect(response.body.message).toBe(
            "Smart Service Booking API is running"
        );

    });

});
