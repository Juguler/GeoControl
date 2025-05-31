import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from "typeorm";
import { GatewayDAO as Gateway } from "./GatewayDAO";
import { MeasurementDAO as Measurement } from "./MeasurementDAO";

@Entity("sensors")
export class SensorDAO {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: false, unique: true })
  macAddress: string;

  @Column({ nullable: true })
  name?: string;

  @Column({ nullable: true })
  description?: string;

  @Column({ nullable: true })
  variable?: string;

  @Column({ nullable: true })
  unit?: string;

  @ManyToOne(() => Gateway, (gateway) => gateway.sensors, { nullable: false , onDelete: "CASCADE" })
  gateway: Gateway;

  @OneToMany(() => Measurement, (measurement) => measurement.sensor)
  measurements: Measurement[];
}
