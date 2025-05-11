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
    networkData: Partial<NetworkDAO>
  ): Promise<NetworkDAO> {
    findOrThrowNotFound(
      await this.repo.find({ where: { code } }),
      () => true,
      "Network not found"
    );
    const network = await this.getNetworkByCode(code);

    if (networkData.code && networkData.code !== network.code) {
      throwConflictIfFound(
        await this.repo.find({ where: { code: networkData.code } }),
        () => true,
        `Network with code '${networkData.code}' already exists`
      );
    }
    network.code = networkData.code;
    network.name = networkData.name;
    network.description = networkData.description;

    return await this.repo.save(network);
  }

  async deleteNetwork(code: string): Promise<void> {
    const network = await this.getNetworkByCode(code);
    await this.repo.remove(network);
  }

  async getNetworkById(networkCode: string): Promise<NetworkDAO> {
    return { code: "", description: "", gateways: [], name: "" };
  }
}
