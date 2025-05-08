import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm";
import { SensorDAO as Sensor } from "./SensorDAO";

@Entity("measurements")
export class MeasurementDAO {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @ManyToOne(() => Sensor, { nullable: false, onDelete: "CASCADE" })
  sensor: Sensor;

  @Column({ type: "timestamptz" })
  createdAt: Date;

  @Column("float", { nullable: false })
  value: number;

  @Column({ type: "boolean", default: false })
  isOutlier: boolean;
}
