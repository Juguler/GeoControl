import { authenticateUser } from "@middlewares/authMiddleware";
import { UserType } from "@models/UserType";
import * as authService from "@services/authService";

jest.mock("@services/authService");

describe("authMiddleware", () => {
  let req: any, res: any, next: jest.Mock;

  beforeEach(() => {
    req = { headers: { authorization: "Bearer token" } };
    res = {};
    next = jest.fn();
    jest.clearAllMocks();
  });

  it("process token, default", async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);

    const middleware = authenticateUser([UserType.Admin]);
    await middleware(req, res, next);

    expect(authService.processToken).toHaveBeenCalledWith("Bearer token", [UserType.Admin]);
    expect(next).toHaveBeenCalledWith();
  });

  it("process token,", async () => {
    (authService.processToken as jest.Mock).mockResolvedValue(undefined);

    const middleware = authenticateUser();
    await middleware(req, res, next);

    expect(authService.processToken).toHaveBeenCalledWith("Bearer token", []);
    expect(next).toHaveBeenCalledWith();
  });

  it("process token rejected", async () => {
    const error = new Error("fail");
    (authService.processToken as jest.Mock).mockRejectedValue(error);

    const middleware = authenticateUser([UserType.Admin]);
    await middleware(req, res, next);

    expect(next).toHaveBeenCalledWith(error);
  });
});