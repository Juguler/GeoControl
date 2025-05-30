import request from "supertest";
import { app } from "@app";
import { beforeAllE2e, afterAllE2e, TEST_USERS } from "@test/e2e/lifecycle";

describe("POST /auth (e2e)", () => {
  beforeEach(async () => {
    await beforeAllE2e();
  });

  afterEach(async () => {
    await afterAllE2e();
  });

  it("Generate token", async () => {
    const res = await request(app)
      .post("/api/v1/auth")
      .send(TEST_USERS.admin);

    expect(res.status).toBe(200);
  });

  it("Generate token - BadRequest", async () => {
    const res = await request(app)
        .post("/api/v1/auth")
        .send({password: "password", type: TEST_USERS.admin.type });

    console.log(res.body);
    expect(res.status).toBe(400);
    expect(res.body.name).toMatch(/Bad Request/);
  });
  
    it("Generate token - UnauthorizedError", async () => {
        const res = await request(app)
        .post("/api/v1/auth")
        .send({ username: TEST_USERS.admin.username, password: "wrongpassword", type: TEST_USERS.admin.type });
    
        expect(res.status).toBe(401);
        expect(res.body.name).toMatch(/Unauthorized/);
        expect(res.body.message).toMatch(/Invalid password/);
    });

    it("Generate token - User not found", async () => {
        const res = await request(app)
        .post("/api/v1/auth")
        .send({ username: "NotExistingAdmin", password: "password", type: TEST_USERS.admin.type });
    
        expect(res.status).toBe(404);
        expect(res.body.name).toMatch(/NotFoundError/);

    });
});