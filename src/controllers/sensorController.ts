import { Sensor as SensorDTO } from "@dto/Sensor";
import { SensorRepository } from "@repositories/SensorRepository";
import { mapSensorDAOToDTO } from "@services/mapperService";
import { GatewayDAO } from "@dao/GatewayDAO";
import { SensorDAO } from "@dao/SensorDAO";
import { NetworkRepository } from "@repositories/networkRepository";

export async function getAllSensors(
  networkCode: string,
  gatewayMac: string
): Promise<SensorDTO[]> {
  // Check if the networkCode is valid and the gatewayMac blongs to the network
  const gateway = await findGatewayInNetwork(networkCode, gatewayMac);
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
  // Check if the networkCode is valid and the gatewayMac blongs to the network
  const gateway = await findGatewayInNetwork(networkCode, gatewayMac);
  const sensorRepo = new SensorRepository();
  const sensorData = new SensorDAO();
  sensorData.macAddress = sensor.macAddress;
  sensorData.name = sensor.name;
  sensorData.description = sensor.description;
  sensorData.variable = sensor.variable;
  sensorData.unit = sensor.unit;
  await sensorRepo.createSensor(gateway, sensorData);
}

export async function getSensor(
  networkCode: string,
  gatewayMac: string,
  sensorMac: string
): Promise<SensorDTO> {
  await checkIfSessorExists(networkCode, gatewayMac, sensorMac);
  const sensorRepo = new SensorRepository();
  const sensor = await sensorRepo.getSensorByMacAddress(sensorMac);
  return mapSensorDAOToDTO(sensor);
}

export async function deleteSensor(
  networkCode: string,
  gatewayMac: string,
  sensorMac: string
): Promise<void> {
  await checkIfSessorExists(networkCode, gatewayMac, sensorMac);
  const sensorRepo = new SensorRepository();
  await sensorRepo.deleteSensor(sensorMac);
}

export async function updateSensor(
  networkCode: string,
  gatewayMac: string,
  sensorMac: string,
  sensor: Partial<SensorDTO>
): Promise<void> {
  await checkIfSessorExists(networkCode, gatewayMac, sensorMac);
  const sensorRepo = new SensorRepository();
  const sensorUpdate: Partial<SensorDAO> = {
    macAddress: sensor.macAddress,
    name: sensor.name,
    description: sensor.description,
    variable: sensor.variable,
    unit: sensor.unit,
  };
  await sensorRepo.updateSensor(sensorMac, sensorUpdate);
}


async function findGatewayInNetwork(
  networkCode: string,
  gatewayMac: string
): Promise<GatewayDAO> {
  const networkRepo = new NetworkRepository();
  const network = await networkRepo.getNetworkByCode(networkCode);
  const gateway = network.gateways.find(
    (gateway) => gateway.macAddress === gatewayMac
  );
  if (!gateway) {
    throw new Error(
      `Gateway with MAC address ${gatewayMac} not found in network ${networkCode}`
    );
  }
  return gateway;
}

async function findSensorInGatewayOfNetwork(
  networkCode: string,
  gatewayMac: string,
  sensorMac: string
): Promise<SensorDAO> {
  const gateway = await findGatewayInNetwork(networkCode, gatewayMac);
  const sensor = gateway.sensors.find(
    (sensor) => sensor.macAddress === sensorMac
  );
  if (!sensor) {
    throw new Error(
      `Sensor with MAC address ${sensorMac} not found in gateway ${gatewayMac} of network ${networkCode}`
    );
  }
  return sensor;
}

async function checkIfSessorExists(
  networkCode: string,
  gatewayMac: string,
  sensorMac: string
): Promise<boolean> {
  try {
    await findSensorInGatewayOfNetwork(networkCode, gatewayMac, sensorMac);
    return true;
  } catch (error) {
    return false;
  }
}