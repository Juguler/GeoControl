import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { GatewayDAO as Gateway } from "./GatewayDAO";

@Entity("networks")
export class NetworkDAO {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: false, unique: true })
  code: string;

  @Column({ nullable: false })
  name: string;

  @Column({ nullable: true })
  description?: string;

  @OneToMany(() => Gateway, (gateway) => gateway.network, { cascade: true })
  gateways: Gateway[];
}
