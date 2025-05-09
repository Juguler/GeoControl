import { Token as TokenDTO } from "@dto/Token";
import { User as UserDTO } from "@dto/User";
import {Network as NetworkDTO} from "@dto/Network";
import { Sensor as SensorDTO } from "@dto/Sensor";
import { UserDAO } from "@models/dao/UserDAO";
import { ErrorDTO } from "@models/dto/ErrorDTO";
import { UserType } from "@models/UserType";
import {NetworkDAO} from "@dao/NetworkDAO";
import {GatewayDAO} from "@dao/GatewayDAO";
import {SensorDAO} from "@dao/SensorDAO";

export function createErrorDTO(
  code: number,
  message?: string,
  name?: string
): ErrorDTO {
  return removeNullAttributes({
    code,
    name,
    message
  }) as ErrorDTO;
}

export function createTokenDTO(token: string): TokenDTO {
  return removeNullAttributes({
    token: token
  }) as TokenDTO;
}

export function createUserDTO(
  username: string,
  type: UserType,
  password?: string
): UserDTO {
  return removeNullAttributes({
    username,
    type,
    password
  }) as UserDTO;
}

export function mapUserDAOToDTO(userDAO: UserDAO): UserDTO {
  return createUserDTO(userDAO.username, userDAO.type);
}

export function createNetworkDTO(
    code: string,
    name: string,
    description: string,
    gateways: GatewayDAO[]
): NetworkDTO {
  return removeNullAttributes({
    code,
    name,
    description,
    //how translate gateways? Recursion?
  })
}

export function mapNetworkDAOToDTO(networkDAO:NetworkDAO): NetworkDTO{
  return createNetworkDTO(networkDAO.code,networkDAO.name,networkDAO.description,networkDAO.gateways)
}

function removeNullAttributes<T>(dto: T): Partial<T> {
  return Object.fromEntries(
    Object.entries(dto).filter(
      ([_, value]) =>
        value !== null &&
        value !== undefined &&
        (!Array.isArray(value) || value.length > 0)
    )
  ) as Partial<T>;
}

export function SensorDTO(
  macAddress: string,
  name: string,
  description: string,
  variable: string,
  unit: string
): SensorDTO {
return removeNullAttributes({
    macAddress,
    name,
    description,
    variable,
    unit
  }) as SensorDTO;  
}
export function mapSensorDAOToDTO(sensorDAO: SensorDAO): SensorDTO {
  return SensorDTO(
    sensorDAO.macAddress,
    sensorDAO.name,
    sensorDAO.description,
    sensorDAO.variable,
    sensorDAO.unit
  );
}