import {Entity, PrimaryColumn, Column, OneToMany, ManyToOne} from "typeorm";

@Entity("gateways")
export class GatewayDAO {

    @PrimaryColumn()
    id: number;

    @Column()
    @ManyToOne(() => GatewayDAO, gateway => gateway.network)
    network: string;
}