import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from "typeorm";
import { GatewayDAO as Gateway } from "./GatewayDAO";
import { MeasurementDAO as Measurement } from "./MeasurementDAO";

@Entity("sensors")
export class SensorDAO {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: false, unique: true })
  macAddress: string;

  @Column({ nullable: false })
  name: string;

  @Column({ nullable: true })
  description?: string;

  @Column({ nullable: false })
  variable: string;

  @Column({ nullable: false })
  unit: string;

  @ManyToOne(() => Gateway, (gateway) => gateway.sensors, { nullable: false , onDelete: "CASCADE" })
  gateway: Gateway;

  @OneToMany(() => Measurement, (measurement) => measurement.sensor)
  measurements: Measurement[];
}
