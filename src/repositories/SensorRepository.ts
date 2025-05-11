import { AppDataSource } from "@database";
import { Repository } from "typeorm";
import { SensorDAO } from "@dao/SensorDAO";
import { GatewayDAO } from "@models/dao/GatewayDAO";
import { findOrThrowNotFound, throwConflictIfFound } from "@utils";

export class SensorRepository {
  private repo: Repository<SensorDAO>;
  constructor() {
    this.repo = AppDataSource.getRepository(SensorDAO);
  }

  getAllSensors(): Promise<SensorDAO[]> {
    return this.repo.find();
  }

  getAllSensorsByGateway(gateway: GatewayDAO): Promise<SensorDAO[]> {
    return this.repo.find({ where: { gateway } });
  }

  async getSensorByMacAddress(macAddress: string): Promise<SensorDAO> {
    return findOrThrowNotFound(
      await this.repo.find({ where: { macAddress } }),
      () => true,
      `Sensor with MAC address '${macAddress}' not found.`
    );
  }

  async createSensor(
    gateway: GatewayDAO,
    macAddress: string,
    name: string,
    description: string,
    variable: string,
    unit: string
  ): Promise<SensorDAO> {
    // Check if the sensor already exists
    throwConflictIfFound(
      await this.repo.find({ where: { macAddress } }),
      () => true,
      `Sensor with MAC address '${macAddress}' already exists.`
    );
    // Create a new sensor
    const sensor = new SensorDAO();
    sensor.gateway = gateway;
    sensor.macAddress = macAddress;
    sensor.name = name;
    sensor.description = description;
    sensor.variable = variable;
    sensor.unit = unit;
    // Save the sensor to the database
    return this.repo.save(sensor);
  }

  async deleteSensor(sensorMac: string): Promise<void> {
    // First check if the sensor exists, retrieve it and then delete it
    await this.repo.remove(await this.getSensorByMacAddress(sensorMac));
  }

  async updateSensor(
    sensorMac: string,
    newMacAddress?: string,
    newName?: string,
    newDescription?: string,
    newVariable?: string,
    newUnit?: string
  ): Promise<SensorDAO> {
    // Check if the sensor exists
    const sensor = await this.getSensorByMacAddress(sensorMac);
    // Check if the new MAC address already exists (and is not the same as the current one)
    if (newMacAddress && newMacAddress !== sensor.macAddress) {
      throwConflictIfFound(
        await this.repo.find({ where: { macAddress: newMacAddress } }),
        () => true,
        `Sensor with MAC address '${newMacAddress}' already exists.`
      );
    }
    // Conditionally update only defined values
    if (newMacAddress !== undefined) sensor.macAddress = newMacAddress;
    if (newName !== undefined) sensor.name = newName;
    if (newDescription !== undefined) sensor.description = newDescription;
    if (newVariable !== undefined) sensor.variable = newVariable;
    if (newUnit !== undefined) sensor.unit = newUnit;
    // Save the updated sensor to the database
    return this.repo.save(sensor);
  }
}
