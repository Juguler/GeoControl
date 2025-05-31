import { ErrorDTO } from "@models/dto/ErrorDTO";
import { Token as TokenDTO } from "@dto/Token";
import { User as UserDTO } from "@dto/User";
import { UserDAO } from "@models/dao/UserDAO";
import { Network as NetworkDTO } from "@dto/Network";
import { NetworkDAO } from "@dao/NetworkDAO";
import { Gateway as GatewayDTO } from "@dto/Gateway";
import { GatewayDAO } from "@dao/GatewayDAO";
import { Sensor as SensorDTO } from "@dto/Sensor";
import { SensorDAO } from "@dao/SensorDAO";
import { UserType } from "@models/UserType";
import { Measurement as MeasurementDTO } from "@dto/Measurement";
import { Stats as StatsDTO } from "@dto/Stats";
import { Measurements as MeasurementsDTO } from "@dto/Measurements";

// --------------- Error ---------------
export function createErrorDTO(
  code: number,
  message?: string,
  name?: string
): ErrorDTO {
  return removeNullAttributes({
    code,
    name,
    message,
  }) as ErrorDTO;
}

// --------------- Token ---------------
export function createTokenDTO(token: string): TokenDTO {
  return removeNullAttributes({
    token: token,
  }) as TokenDTO;
}

// --------------- User ---------------
export function createUserDTO(
  username: string,
  type: UserType,
  password?: string
): UserDTO {
  return removeNullAttributes({
    username,
    type,
    password,
  }) as UserDTO;
}

export function mapUserDAOToDTO(userDAO: UserDAO): UserDTO {
  return createUserDTO(userDAO.username, userDAO.type, userDAO.password);
}

// --------------- Network ---------------
export function createNetworkDTO(
  code: string,
  name: string,
  description?: string,
  gateways?: Array<GatewayDTO>
): NetworkDTO {
  return removeNullAttributes({
    code,
    name,
    description,
    gateways,
  }) as NetworkDTO;
}

export function mapNetworkDAOToDTO(networkDAO: NetworkDAO): NetworkDTO {
  return createNetworkDTO(
    networkDAO.code,
    networkDAO.name,
    networkDAO.description,
    networkDAO.gateways?.map(mapGatewayDAOToDTO)
  );
}

// --------------- Gateway ---------------
export function createGatewayDTO(
  macAddress: string,
  name?: string,
  description?: string,
  sensors?: Array<SensorDTO>
): GatewayDTO {
  return removeNullAttributes({
    macAddress,
    name,
    description,
    sensors,
  }) as GatewayDTO;
}

export function mapGatewayDAOToDTO(gatewayDAO: GatewayDAO): GatewayDTO {
  return createGatewayDTO(
    gatewayDAO.macAddress,
    gatewayDAO.name,
    gatewayDAO.description,
    gatewayDAO.sensors?.map(mapSensorDAOToDTO)
  );
}

// --------------- Sensor ---------------
export function createSensorDTO(
  macAddress: string,
  name?: string,
  variable?: string,
  unit?: string,
  description?: string
): SensorDTO {
  return removeNullAttributes({
    macAddress,
    name,
    variable,
    unit,
    description,
  }) as SensorDTO;
}

export function mapSensorDAOToDTO(sensorDAO: SensorDAO): SensorDTO {
  return createSensorDTO(
    sensorDAO.macAddress,
    sensorDAO.name,
    sensorDAO.variable,
    sensorDAO.unit,
    sensorDAO.description
  );
}

// --------------- Measurement ---------------
export function createMeasurementDTO(
  createdAt: Date,
  value: number,
  isOutlier?: boolean
): MeasurementDTO {
  return removeNullAttributes({
    createdAt,
    value,
    isOutlier,
  }) as MeasurementDTO;
}

export function createStatsDTO(
  mean: number,
  variance: number,
  upperThreshold: number,
  lowerThreshold: number,
  startDate?: Date,
  endDate?: Date
): StatsDTO {
  return removeNullAttributes({
    startDate,
    endDate,
    mean,
    variance,
    upperThreshold,
    lowerThreshold,
  }) as StatsDTO;
}

export function createMeasurementsDTO(
  sensorMacAddress: string,
  stats?: StatsDTO,
  measurements?: Array<MeasurementDTO>
): MeasurementsDTO {
  return removeNullAttributes({
    sensorMacAddress,
    stats,
    measurements,
  }) as MeasurementsDTO;
}

// --------------- Helper Functions ---------------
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
