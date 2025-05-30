import request from "supertest";
import { app } from "@app";
import { generateToken } from "@services/authService";
import { beforeAllE2e, afterAllE2e, TEST_USERS } from "@test/e2e/lifecycle";

describe("GET /users (e2e)", () => {
  let token: string;
  let tokenViewer:string;
  beforeAll(async () => {
    await beforeAllE2e();
    token = generateToken(TEST_USERS.admin);
    tokenViewer=generateToken(TEST_USERS.viewer);
  });

  afterAll(async () => {
    await afterAllE2e();
  });

  it("get all users", async () => {
    const res = await request(app)
      .get("/api/v1/users")
      .set("Authorization", `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.length).toBe(3);

    const usernames = res.body.map((u: any) => u.username).sort();
    const types = res.body.map((u: any) => u.type).sort();

    expect(usernames).toEqual(["admin", "operator", "viewer"]);
    expect(types).toEqual(["admin", "operator", "viewer"]);
  });
  it("get all users: invalid rights", async () => {
    const res = await request(app)
        .get("/api/v1/users")
        .set("Authorization", `Bearer ${tokenViewer}`);

    expect(res.status).toBe(403);
  });
  it("get all users: unauthorized", async () => {
    const res = await request(app)
        .get("/api/v1/users")
        .set("Authorization", `Bearer invalid`);

    expect(res.status).toBe(401);
  });
});
