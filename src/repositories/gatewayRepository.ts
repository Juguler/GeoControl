import {Repository} from "typeorm";
import {GatewayDAO} from "@dao/GatewayDAO";
import {AppDataSource} from "@database";
import {emptyList, findOrThrowNotFound} from "@utils";
import {NetworkDAO as Network} from "@dao/NetworkDAO";
import {NetworkRepository} from "@repositories/networkRepository";
import {NotFoundError} from "@errors/NotFoundError";

export class GatewayRepository {

    private repo: Repository<GatewayDAO>;
    constructor() {
        this.repo=AppDataSource.getRepository(GatewayDAO);
    }

    getAllGateways() {
        return this.repo.find();
    }

    async getGatewaybyMacAddress(macAddress: string) {
        return this.repo.find({where: {macAddress: macAddress}});
    }

    async deleteGateway(macAddress:string) {
        await this.repo.remove(await this.getGatewaybyMacAddress(macAddress));
    }

    async getGatewaysByNetworkId(networkCode: string): Promise<GatewayDAO[]> {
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

    async updateGatewayByNetworkAndMac(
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
}