import {Repository} from "typeorm";
import {GatewayDAO} from "@dao/GatewayDAO";
import {AppDataSource} from "@database";
import {findOrThrowNotFound} from "@utils";

export class GatewayRepository {

    private repo: Repository<GatewayDAO>;
    constructor() {
        this.repo=AppDataSource.getRepository(GatewayDAO);
    }

    getAllGateways() {
        return this.repo.find();
    }

}