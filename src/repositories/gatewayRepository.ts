import {Repository} from "typeorm";
import {GatewayDAO} from "@dao/GatewayDAO";
import {AppDataSource} from "@database";
import {findOrThrowNotFound} from "@utils";
import {NetworkDAO} from "@dao/NetworkDAO";
import {NetworkRepository} from "@repositories/networkRepository";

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

}