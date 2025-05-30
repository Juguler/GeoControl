import request from "supertest";
import { app } from "@app";
import * as authService from "@services/authService";
import * as authController from "@controllers/authController";
import { UserType } from "@models/UserType";
import { UserDAO } from "@dao/UserDAO";
import { UnauthorizedError } from "@models/errors/UnauthorizedError";
import { InsufficientRightsError } from "@models/errors/InsufficientRightsError";
import { ConflictError } from "@models/errors/ConflictError";
import { NotFoundError } from "@models/errors/NotFoundError";

jest.mock("@controllers/authController");

describe("AuthenticationRoutes integration", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it("POST /api/v1/auth - success", async () => {
    const user = { username: "admin", password: "passw", type: "admin" };
    const mockToken = { token: "jwt.token.123" };
    (authController.getToken as jest.Mock).mockResolvedValue(mockToken);

    const response = await request(app)
      .post("/api/v1/auth")
      .set("Content-Type", "application/json")
      .send(user);

    console.log(response.body);
    expect(response.status).toBe(200);
    expect(response.body).toEqual(mockToken);
    expect(authController.getToken).toHaveBeenCalled();
  });

  it("POST /api/v1/auth - UnauthorizedError", async () => {
    const user = { username: "admin", password: "wrongp", type: "admin" };
    (authController.getToken as jest.Mock).mockImplementation(() => {
      throw new UnauthorizedError("Unauthorized: Invalid token format");
    });

    const response = await request(app)
      .post("/api/v1/auth")
      .set("Content-Type", "application/json")
      .send(user);

    expect(response.status).toBe(401);
    expect(response.body.message).toMatch(/Unauthorized: Invalid token format/);
  });

  it("POST /api/v1/auth - User not found", async () => {
    const user = { username: "NotExistingAdmin", password: "password", type: "admin" };
    (authController.getToken as jest.Mock).mockImplementation(() => {
      throw new NotFoundError("User not found");
    });

    const response = await request(app)
      .post("/api/v1/auth")
      .set("Content-Type", "application/json")
      .send(user);

    expect(response.status).toBe(404);
    expect(response.body.message).toMatch(/User not found/);
  })
});
