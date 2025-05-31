import * as userController from "@controllers/userController";
import { UserDAO } from "@dao/UserDAO";
import { UserType } from "@models/UserType";
import { UserRepository } from "@repositories/UserRepository";
import {InvalidInputError} from "@errors/InvalidInputError";

jest.mock("@repositories/UserRepository");

describe("UserController integration", () => {
  it("get User: mapperService integration", async () => {
    const fakeUserDAO: UserDAO = {
      username: "testuser",
      password: "secret",
      type: UserType.Operator,
    };

    const expectedDTO = {
      username: fakeUserDAO.username,
      type: fakeUserDAO.type,
      password: fakeUserDAO.password
    };

    (UserRepository as jest.Mock).mockImplementation(() => ({
      getUserByUsername: jest.fn().mockResolvedValue(fakeUserDAO),
    }));

    const result = await userController.getUser("testuser");

    expect(result).toEqual({
      username: expectedDTO.username,
      type: expectedDTO.type,
      password: expectedDTO.password
    });
  });

  it("create User", async () => {
    const fakeUserDTO = {
      username: "newuser",
      password: "newpassword",
      type: UserType.Operator,
    };

    const createUserMock = jest.fn().mockResolvedValue(undefined);

    (UserRepository as jest.Mock).mockImplementation(() => ({
      createUser: createUserMock,
    }));

    await userController.createUser(fakeUserDTO);

    expect(createUserMock).toHaveBeenCalledWith(
      fakeUserDTO.username,
      fakeUserDTO.password,
      fakeUserDTO.type
    );
  });
  it ("create User: invalid user", async () => {
    const fakeUserDTO = {
      username: "",
      password: "newpassword",
      type: UserType.Operator,
    };

    const createUserMock = jest.fn().mockResolvedValue(undefined);

    (UserRepository as jest.Mock).mockImplementation(() => ({
      createUser: createUserMock,
    }));

    await expect(userController.createUser(fakeUserDTO)).rejects.toThrow(InvalidInputError)
  })
  it ("create User: invalid password", async () => {
    const fakeUserDTO = {
      username: "newuser",
      password: "",
      type: UserType.Operator,
    };

    const createUserMock = jest.fn().mockResolvedValue(undefined);

    (UserRepository as jest.Mock).mockImplementation(() => ({
      createUser: createUserMock,
    }));

    await expect(userController.createUser(fakeUserDTO)).rejects.toThrow(InvalidInputError)
  })

  it("delete User", async () => {
    const usernameToDelete = "deleteuser";
    const deleteUserMock = jest.fn().mockResolvedValue(undefined);

    (UserRepository as jest.Mock).mockImplementation(() => ({
      deleteUser: deleteUserMock,
    }));

    await userController.deleteUser(usernameToDelete);

    expect(deleteUserMock).toHaveBeenCalledWith(usernameToDelete);
  });
});
