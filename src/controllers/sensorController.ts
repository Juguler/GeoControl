import { Sensor as SensorDTO } from "@dto/Sensor";
import { SensorRepository } from "@repositories/SensorRepository";
import { mapSensorDAOToDTO } from "@services/mapperService";
import { GatewayDAO } from "@dao/GatewayDAO";
import { SensorDAO } from "@dao/SensorDAO";
import { NetworkRepository } from "@repositories/networkRepository";
import { NotFoundError } from "@models/errors/NotFoundError";
import { InvalidInputError } from "@models/errors/InvalidInputError";

export async function getAllSensors(
  networkCode: string,
  gatewayMac: string
): Promise<SensorDTO[]> {
  // Check if the networkCode is valid and the gatewayMac belongs to the network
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
  // Check if the networkCode is valid and the gatewayMac belongs to the network
  const gateway = await findGatewayInNetwork(networkCode, gatewayMac);

  // Check if the sensor MAC address is in the correct format (e.g., "00:11:22:33:44:55")
  if (!/^([0-9A-Fa-f]{2}:){5}[0-9A-Fa-f]{2}$/.test(sensor.macAddress)) {
    throw new InvalidInputError(
      `Invalid MAC address format: ${sensor.macAddress}`
    );
  }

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
  await findSensorInGatewayOfNetwork(
    networkCode,
    gatewayMac,
    sensorMac
  );
  const sensorRepo = new SensorRepository();
  const sensor = await sensorRepo.getSensorByMacAddress(sensorMac);
  return mapSensorDAOToDTO(sensor);
}

export async function deleteSensor(
  networkCode: string,
  gatewayMac: string,
  sensorMac: string
): Promise<void> {
  await findSensorInGatewayOfNetwork(
    networkCode,
    gatewayMac,
    sensorMac
  );
  const sensorRepo = new SensorRepository();
  await sensorRepo.deleteSensor(sensorMac);
}

export async function updateSensor(
  networkCode: string,
  gatewayMac: string,
  sensorMac: string,
  sensor: Partial<SensorDTO>
): Promise<void> {
  await findSensorInGatewayOfNetwork(
    networkCode,
    gatewayMac,
    sensorMac
  );
  // TODO: is the correct one to check? It does not have the * in the swagger
  // Check if the sensor MAC address is in the correct format (e.g., "00:11:22:33:44:55")
  if (!/^([0-9A-Fa-f]{2}:){5}[0-9A-Fa-f]{2}$/.test(sensor.macAddress)) {
    throw new InvalidInputError(
      `Invalid MAC address format: ${sensor.macAddress}`
    );
  }
  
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

export async function findGatewayInNetwork(
  networkCode: string,
  gatewayMac: string
): Promise<GatewayDAO> {
  const networkRepo = new NetworkRepository();
  const network = await networkRepo.getNetworkByCode(networkCode);
  const gateway = network.gateways.find(
    (gateway) => gateway.macAddress === gatewayMac
  );
  if (!gateway) {
    throw new NotFoundError(
      `Gateway with MAC address ${gatewayMac} not found in network ${networkCode}`
    );
  }
  return gateway;
}

export async function findSensorInGatewayOfNetwork(
  networkCode: string,
  gatewayMac: string,
  sensorMac: string
): Promise<SensorDAO> {
  const gateway = await findGatewayInNetwork(networkCode, gatewayMac);
  const sensor = gateway.sensors.find(
    (sensor) => sensor.macAddress === sensorMac
  );
  if (!sensor) {
    throw new NotFoundError(
      `Sensor with MAC address ${sensorMac} not found in gateway ${gatewayMac} of network ${networkCode}`
    );
  }
  return sensor;
}

export async function findSensorsOfNetwork(
  networkCode: string
): Promise<SensorDTO[]> {
  const networkRepo = new NetworkRepository();
  const network = await networkRepo.getNetworkByCode(networkCode);
  const sensors: SensorDTO[] = [];
  for (const gateway of network.gateways) {
    sensors.push(...(await getAllSensors(networkCode, gateway.macAddress)));
  }
  return sensors;
}

export async function validateSensorMacsInNetwork(
  networkCode: string,
  sensorMacs?: string[]
): Promise<string[]> {
  const allSensorsInNetwork = await findSensorsOfNetwork(networkCode);
  const networkSensorMacs = allSensorsInNetwork.map(
    (sensor) => sensor.macAddress
  );

  if (!sensorMacs || sensorMacs.length === 0) {
    return networkSensorMacs;
  }

  const invalidSensorMacs = sensorMacs.filter(
    (mac) => !networkSensorMacs.includes(mac)
  );

  if (invalidSensorMacs.length > 0) {
    throw new InvalidInputError(
      `Invalid sensor MAC addresses: ${invalidSensorMacs.join(", ")}`
    );
  }

  return sensorMacs;
}