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
    sensor: SensorDAO
  ): Promise<SensorDAO> {
    throwConflictIfFound(
      await this.repo.find({ where: { macAddress: sensor.macAddress } }),
      () => true,
      `Sensor with MAC address '${sensor.macAddress}' already exists.`
    );
    sensor.gateway = gateway;
    return this.repo.save(sensor);
  }
  

  async deleteSensor(sensorMac: string): Promise<void> {
    const sensor = await this.getSensorByMacAddress(sensorMac);
    await this.repo.remove(sensor);
  }

  async updateSensor(
    sensorMac: string,
    updatedData: Partial<SensorDAO>
  ): Promise<SensorDAO> {
    const sensor = await this.getSensorByMacAddress(sensorMac);
    if (updatedData.macAddress && updatedData.macAddress !== sensor.macAddress) {
      throwConflictIfFound(
        await this.repo.find({ where: { macAddress: updatedData.macAddress } }),
        () => true,
        `Sensor with MAC address '${updatedData.macAddress}' already exists.`
      );
    }

    Object.assign(sensor, updatedData);

    return this.repo.save(sensor);
  }
}
