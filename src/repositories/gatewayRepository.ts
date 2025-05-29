import { Repository } from "typeorm";
import { GatewayDAO } from "@dao/GatewayDAO";
import { AppDataSource } from "@database";
import { emptyList, findOrThrowNotFound, throwConflictIfFound } from "@utils";
import { NetworkDAO } from "@models/dao/NetworkDAO";
import * as net from "node:net";
import {NotFoundError} from "@errors/NotFoundError";
import {createDefaultEsmLegacyPreset} from "ts-jest";

export class GatewayRepository {
  private repo: Repository<GatewayDAO>;
  constructor() {
    this.repo = AppDataSource.getRepository(GatewayDAO);
  }

  //retrieve all the gateways of a specific network
  async getAllGateways(networkCode: string): Promise<Array<GatewayDAO>> {
      return await this.repo.find({
        where: {
          network: {
            code: networkCode,
          },
        },
        relations: ["network"],
      });
    }

  //retrieve a specific gateway of a specific network
  async getGatewayByMacAddress(
    networkCode: string,
    macAddress: string
  ): Promise<GatewayDAO> {
    return findOrThrowNotFound(
        await this.repo.find({
          where: {
            macAddress: macAddress,
            network: { code: networkCode },
          },
          relations: ["network"],
        }),
        () => true,
        `Gateway not found`
    );
  }
  //update a specific gateway
  async updateGateway(
    networkCode: string,
    gatewayMac: string,
    updatedData: Partial<GatewayDAO>
  ): Promise<GatewayDAO> {
    if (updatedData.macAddress !== undefined) {
        throwConflictIfFound(
            await this.repo.find({
                where: {
                    macAddress: updatedData.macAddress,
                    network: {code: networkCode},
                },
                relations: ["network"],
            }),
            () => true,
            `Gateway MacAddress already in use`
        );
    }
    const gateway = findOrThrowNotFound(
      await this.repo.find({
        where: {
          macAddress: gatewayMac,
          network: { code: networkCode },
        },
        relations: ["network"],
      }),
      () => true,
        `Gateway not found`
    );

    // Update allowed fields only (ignoring nested sensors)
    Object.assign(gateway, updatedData);

    // Save updated gateway (macAddress can also be changed)
    return this.repo.save(gateway);
  }

  //create a new gateway
  async createGateway(gateway: GatewayDAO): Promise<GatewayDAO> {
    throwConflictIfFound(
      await this.repo.find({ where: { macAddress: gateway.macAddress } }),
      () => true,
      `Gateway with mac address '${gateway.macAddress}' already exists`
    );
    return this.repo.save(gateway);
  }
  //delete a gateway
  async deleteGateway(networkCode: string, macAddress: string) {
      const gateway = findOrThrowNotFound(
          await this.repo.find({
              where: {
                  macAddress: macAddress,
                  network: { code: networkCode },
              },
              relations: ["network"],
          }),
          () => true,
          `Gateway not found`
      );
      await this.repo.remove(gateway);
  }
}
