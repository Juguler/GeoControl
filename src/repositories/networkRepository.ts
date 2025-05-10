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

    async getNetworkById(networkCode:string): Promise<NetworkDAO>{
        return {code: "", description: "", gateways: [], name: ""};
    }

}