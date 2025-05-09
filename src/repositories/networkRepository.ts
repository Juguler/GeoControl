import {AppDataSource} from "@database";
import {NetworkDAO} from "@dao/NetworkDAO";
import {Repository} from "typeorm";
import {GatewayDAO} from "@dao/GatewayDAO";
import {findOrThrowNotFound} from "@utils";


export class NetworkRepository {
    private repo: Repository<NetworkDAO>;
    constructor() {
        this.repo = AppDataSource.getRepository(NetworkDAO);
    }

    getAllNetworks(): Promise<NetworkDAO[]> {
        return this.repo.find();
    }

    async getGatewayByNetworkId (networkId: string): Promise<GatewayDAO[]> {
        return findOrThrowNotFound(
            await this.repo.find({where:{code:networkId}}),
            ()=>true,
            'Network ID was not found: ' + networkId,
        ).gateways;
    }

}