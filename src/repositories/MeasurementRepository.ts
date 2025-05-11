import { AppDataSource } from "@database";
import { Repository, Between, MoreThanOrEqual, LessThanOrEqual } from "typeorm";
import { MeasurementDAO } from "@dao/MeasurementDAO";
import { SensorDAO } from "@dao/SensorDAO";

export class MeasurementRepository {
  private repo: Repository<MeasurementDAO>;
  constructor() {
    this.repo = AppDataSource.getRepository(MeasurementDAO);
  }

  async createMeasurement(
    sensorMac: string,
    createdAt: Date,
    value: number
  ): Promise<MeasurementDAO> {
    const sensor = new SensorDAO();
    sensor.macAddress = sensorMac;

    const measurement = new MeasurementDAO();
    measurement.sensor = sensor;
    measurement.createdAt = createdAt;
    measurement.value = value;

    return this.repo.save(measurement);
  }

  async getMeasurementsBySensorMac(
    sensorMac: string,
    startDate?: Date,
    endDate?: Date
  ): Promise<MeasurementDAO[]> {
    const whereClause: any = {
      sensor: {
        macAddress: sensorMac,
      },
    };

    if (startDate && endDate) {
      whereClause.createdAt = Between(startDate, endDate);
    } else if (startDate) {
      whereClause.createdAt = MoreThanOrEqual(startDate);
    } else if (endDate) {
      whereClause.createdAt = LessThanOrEqual(endDate);
    }

    return this.repo.find({
      where: whereClause,
      relations: ["sensor"],
    });
  }
}
