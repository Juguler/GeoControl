import {Repository} from "typeorm";
import {GatewayDAO} from "@dao/GatewayDAO";
import {AppDataSource} from "@database";
import {emptyList, findOrThrowNotFound, throwConflictIfFound} from "@utils";
import {NetworkDAO as Network} from "@dao/NetworkDAO";
import {SensorDAO as Sensor} from "@dao/SensorDAO";
import {NetworkRepository} from "@repositories/networkRepository";
import {NotFoundError} from "@errors/NotFoundError";


export class GatewayRepository {

    private repo: Repository<GatewayDAO>;
    constructor() {
        this.repo=AppDataSource.getRepository(GatewayDAO);
    }

    //retrieve all the gateways of a specific network
    async getGateways(networkCode: string): Promise<Array<GatewayDAO>> {
        return emptyList(
            await this.repo.find({
                where: {
                    network: {
                        code: networkCode,
                    },
                },
                relations: ["network"],
            }),
            "No gateway",
        )
    }

    //retrieve a specific gateway of a specific network
    async getGatewayByMacAddress(networkCode: string, macAddress: string): Promise<GatewayDAO> {
        return findOrThrowNotFound(
            await this.repo.find({
                where: {
                    macAddress:macAddress,
                    network: {
                        code: networkCode,
                    },
                },
                relations: ["network"],
            }),
            () => true,
            "Error",
        );
    }

    //update a specific gateway
    async updateGateway(
        networkCode: string,
        gatewayMac: string,
        updatedData: Partial<GatewayDAO>
    ): Promise<GatewayDAO> {
        const gateway = findOrThrowNotFound(await this.repo.find({
            where: {
                macAddress: gatewayMac,
                network: { code: networkCode },
            },
            relations: ["network"],
        }),
            () => true,
            "Error",
            );

        // Update allowed fields only (ignoring nested sensors)
        Object.assign(gateway, updatedData);

        // Save updated gateway (macAddress can also be changed)
        return this.repo.save(gateway);
    }

    //create a new gateway
    async createGateway(
        macAddress: string,
        name: string,
        description: string,
        network: Network,
    ): Promise<GatewayDAO> {
        const gateway: GatewayDAO = {
            macAddress:macAddress,
            name:name,
            description:description,
            network:network,
            sensors:[]
        };
        throwConflictIfFound(await this.repo.find({where : {macAddress:macAddress}}),()=>true,"Gateway already exists");
        return this.repo.save(gateway);
    }
    //delete a gateway
    async deleteGateway(networkCode: string, macAddress:string) {
        await this.repo.remove(await this.getGatewayByMacAddress(networkCode, macAddress));
    }
}