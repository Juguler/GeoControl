import jwt from "jsonwebtoken";
import * as authService from "@services/authService";
import { UserType } from "@models/UserType";
import { UserRepository } from "@repositories/UserRepository";
import { UnauthorizedError } from "@models/errors/UnauthorizedError";
import { InsufficientRightsError } from "@models/errors/InsufficientRightsError";
import { User as UserDTO } from "@dto/User";
import AppError from "@models/errors/AppError";

jest.mock("jsonwebtoken");
jest.mock("@repositories/UserRepository");

describe("authService", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it("Generate token", () => {
    let userDTO: UserDTO = {
      username: "admin",
      type: UserType.Admin,
      password: "password",
    };

    (jwt.sign as jest.Mock).mockReturnValue("signed.token");

    let token = authService.generateToken(userDTO);

    expect(jwt.sign).toHaveBeenCalledWith(userDTO, expect.any(String), {
      expiresIn: expect.any(String),
    });
    expect(token).toBeDefined();
    expect(token).toBe("signed.token");
  });

  it("Process token - valid user", async () => {
    const userDTO: UserDTO = {
      username: "admin",
      type: UserType.Admin,
      password: "password",
    };

    (jwt.verify as jest.Mock).mockReturnValue(userDTO);
    jest
      .spyOn(UserRepository.prototype, "getUserByUsername")
      .mockResolvedValue({
        username: "admin",
        type: UserType.Admin,
        password: "password",
      });

    await authService.processToken("Bearer valid.token", [UserType.Admin]);

    expect(jwt.verify).toHaveBeenCalledWith("valid.token", expect.any(String));
    expect(UserRepository.prototype.getUserByUsername).toHaveBeenCalledWith(
      "admin"
    );
  });

  it("Process token - user not found", async () => {
    const userDTO: UserDTO = {
      username: "admin",
      type: UserType.Admin,
      password: "password",
    };

    (jwt.verify as jest.Mock).mockReturnValue(userDTO);
    jest
      .spyOn(UserRepository.prototype, "getUserByUsername")
      .mockRejectedValue(new Error("not found"));

    await expect(
      authService.processToken("Bearer valid.token", [UserType.Admin])
    ).rejects.toThrow(UnauthorizedError);

    expect(jwt.verify).toHaveBeenCalledWith("valid.token", expect.any(String));
    expect(UserRepository.prototype.getUserByUsername).toHaveBeenCalledWith(
      "admin"
    );
  });

  it("Process token - insufficient rights", async () => {
    const userDTO: UserDTO = {
      username: "admin",
      type: UserType.Admin,
      password: "password",
    };

    (jwt.verify as jest.Mock).mockReturnValue(userDTO);
    jest
      .spyOn(UserRepository.prototype, "getUserByUsername")
      .mockResolvedValue({
        username: "admin",
        password: "password",
        type: UserType.Viewer, // Different type to trigger insufficient rights
      });

    await expect(
      authService.processToken("Bearer valid.token", [UserType.Admin])
    ).rejects.toThrow(InsufficientRightsError);

    expect(jwt.verify).toHaveBeenCalledWith("valid.token", expect.any(String));
    expect(UserRepository.prototype.getUserByUsername).toHaveBeenCalledWith(
      "admin"
    );
  });

  it("Process token - verify token returns UnhautorizedError", async () => {
    const userDTO: UserDTO = {
      username: "admin",
      type: UserType.Admin,
      password: "password",
    };
    (jwt.verify as jest.Mock).mockImplementation(() => {
      throw new UnauthorizedError("Unauthorized: Invalid token");
    });

    await expect(
      authService.processToken("Bearer invalid.token", [UserType.Admin])
    ).rejects.toThrow(UnauthorizedError);
  });

  it("Process token - extractBearerToken returns UnhautorizedError", async () => {
    await expect(
      authService.processToken(undefined, [UserType.Admin])
    ).rejects.toThrow(UnauthorizedError);

    await expect(
      authService.processToken("InvalidHeader", [UserType.Admin])
    ).rejects.toThrow(UnauthorizedError);

    await expect(
      authService.processToken("Bearer", [UserType.Admin])
    ).rejects.toThrow(UnauthorizedError);
  });

  it("Process token - allowedRoles default (not passed)", async () => {
    const userDTO: UserDTO = {
      username: "admin",
      type: UserType.Admin,
      password: "password",
    };

    (jwt.verify as jest.Mock).mockReturnValue(userDTO);
    jest
      .spyOn(UserRepository.prototype, "getUserByUsername")
      .mockResolvedValue({
        username: "admin",
        type: UserType.Admin,
        password: "password",
      });

    await expect(
      authService.processToken("Bearer valid.token")
    ).resolves.toBeUndefined();
  });

  it("ProcessToken - verifyToken throws AppError", async () => {
    (jwt.verify as jest.Mock).mockImplementation(() => {
      throw new AppError("Custom app error", 500);
    });

    await expect(
      authService.processToken("Bearer invalid.token", [UserType.Admin])
    ).rejects.toThrow(AppError);
  });
});
