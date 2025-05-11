import { Sensor as SensorDTO } from "@dto/Sensor";
import { SensorRepository } from "@repositories/SensorRepository";
import { mapSensorDAOToDTO } from "@services/mapperService";
import { GatewayDAO } from "@dao/GatewayDAO";
import { SensorDAO } from "@dao/SensorDAO";

export async function getAllSensors(
  networkCode: string,
  gatewayMac: string
): Promise<SensorDTO[]> {
  // Check if the networkCode and gatewayMac are valid
  // Mock GatewayDAO for demonstration purposes
  const gateway = new GatewayDAO();
  gateway.macAddress = gatewayMac;
  const sensorRepo = new SensorRepository();
  return (await sensorRepo.getAllSensorsByGateway(gateway)).map(
    mapSensorDAOToDTO
  );
}

export async function createSensor(
  networkCode: string,
  gatewayMac: string,
  sensor: SensorDTO
): Promise<void> {
  // Check if the networkCode and gatewayMac are valid
  // Mock GatewayDAO for demonstration purposes
  const gateway = new GatewayDAO();
  gateway.macAddress = gatewayMac;
  const sensorRepo = new SensorRepository();
  const sensorData = new SensorDAO();
  sensorData.macAddress = sensor.macAddress;
  sensorData.name = sensor.name;
  sensorData.description = sensor.description;
  sensorData.variable = sensor.variable;
  sensorData.unit = sensor.unit;
  await sensorRepo.createSensor(
    gateway,
    sensorData
  );
}

export async function getSensor(
  networkCode: string,
  gatewayMac: string,
  sensorMac: string
): Promise<SensorDTO> {
  // Check if the networkCode and gatewayMac are valid
  const sensorRepo = new SensorRepository();
  const sensor = await sensorRepo.getSensorByMacAddress(sensorMac);
  return mapSensorDAOToDTO(sensor);
}

export async function deleteSensor(
  networkCode: string,
  gatewayMac: string,
  sensorMac: string
): Promise<void> {
  // Check if the networkCode and gatewayMac are valid
  const sensorRepo = new SensorRepository();
  await sensorRepo.deleteSensor(sensorMac);
}

export async function updateSensor(
  networkCode: string,
  gatewayMac: string,
  sensorMac: string,
  sensor: Partial<SensorDTO>
): Promise<void> {
  // Check if the networkCode and gatewayMac are valid
  const sensorRepo = new SensorRepository();
  const sensorUpdate: Partial<SensorDAO> = {
    macAddress: sensor.macAddress,
    name: sensor.name,
    description: sensor.description,
    variable: sensor.variable,
    unit: sensor.unit,
  };
  await sensorRepo.updateSensor(
    sensorMac,
    sensorUpdate
  );
}
