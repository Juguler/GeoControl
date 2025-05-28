import { User as UserDTO } from "@dto/User";
import { UserRepository } from "@repositories/UserRepository";
import { mapUserDAOToDTO } from "@services/mapperService";
import { InvalidInputError } from "@models/errors/InvalidInputError";

export async function getAllUsers(): Promise<UserDTO[]> {
  const userRepo = new UserRepository();
  return (await userRepo.getAllUsers()).map(mapUserDAOToDTO);
}

export async function getUser(username: string): Promise<UserDTO> {
  const userRepo = new UserRepository();
  return mapUserDAOToDTO(await userRepo.getUserByUsername(username));
}

export async function createUser(userDto: UserDTO): Promise<void> {
  if (!userDto.username || userDto.username.length<1) {
    throw new InvalidInputError("Username must be at least 1 characters long.");
  }
  if (!userDto.password || userDto.password.length < 5) {
    throw new InvalidInputError("Password must be at least 5 characters long.");
  };

  const userRepo = new UserRepository();
  await userRepo.createUser(userDto.username, userDto.password, userDto.type);
}

export async function deleteUser(username: string): Promise<void> {
  const userRepo = new UserRepository();
  await userRepo.deleteUser(username);
}

//the controller uses the repository or the services