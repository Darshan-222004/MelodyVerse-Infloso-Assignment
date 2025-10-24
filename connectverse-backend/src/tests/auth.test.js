import request from "supertest";
import app from "../../server.js";

describe("Auth API", () => {
  it("should reject signup without email", async () => {
    const res = await request(app).post("/api/auth/signup").send({});
    expect(res.status).toBe(400);
  });
});
