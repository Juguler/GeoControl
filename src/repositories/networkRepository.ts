import { AppDataSource } from "@database";
import { NetworkDAO } from "@dao/NetworkDAO";
import { Repository } from "typeorm";
import { UserDAO } from "@dao/UserDAO";
import { findOrThrowNotFound, throwConflictIfFound } from "@utils";

export class NetworkRepository {
  private repo: Repository<NetworkDAO>;
  constructor() {
    this.repo = AppDataSource.getRepository(NetworkDAO);
  }

  getAllNetworks(): Promise<NetworkDAO[]> {
    return this.repo.find({
      relations: {
        gateways: {
          sensors: true,
        },
      },
    });
  }

  async createNetwork(network: NetworkDAO): Promise<NetworkDAO> {
    throwConflictIfFound(
      await this.repo.find({ where: { code: network.code } }),
      () => true,
      `Network with code '${network.code}' already exists`
    );

    return this.repo.save(network);
  }

  async getNetworkByCode(code: string): Promise<NetworkDAO> {
    return findOrThrowNotFound(
      await this.repo.find({
        where: { code },
        relations: {
          gateways: {
            sensors: true,
          },
        },
      }),
      () => true,
      "Network not found"
    );
  }

  async updateNetwork(
    code: string,
    updatedData: Partial<NetworkDAO>
  ): Promise<NetworkDAO> {
    findOrThrowNotFound(
      await this.repo.find({ where: { code } }),
      () => true,
      "Network not found"
    );
    const network = await this.getNetworkByCode(code);

    if (updatedData.code && updatedData.code !== network.code) {
      throwConflictIfFound(
        await this.repo.find({ where: { code: updatedData.code } }),
        () => true,
        `Network with code '${updatedData.code}' already exists`
      );
    }
    
    Object.assign(network, updatedData);

    return await this.repo.save(network);
  }

  async deleteNetwork(code: string): Promise<void> {
    const network = await this.getNetworkByCode(code);
    await this.repo.remove(network);
  }

}
