import { Entity, PrimaryColumn, Column, OneToMany, ManyToOne } from "typeorm";
import { SensorDAO as Sensor } from "./SensorDAO";
import { NetworkDAO as Network } from "./NetworkDAO";

@Entity("gateways")
export class GatewayDAO {
  @PrimaryColumn({ nullable: false })
  macAddress: string;

  @Column({ nullable: false })
  name: string;

  @Column({ nullable: true })
  description?: string;

  @ManyToOne(() => Network, (network) => network.gateways, {
    nullable: false,
    onDelete: "CASCADE",
  })
  network: Network;

  @OneToMany(() => Sensor, (sensor) => sensor.gateway, { cascade: true })
  sensors: Sensor[];
}
