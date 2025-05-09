import {Gateway as GatewayDTO} from "@dto/Gateway";
import {NetworkRepository} from "@repositories/networkRepository";
import {mapGatewayDAOToDTO} from "@services/mapperService";
import {GatewayRepository} from "@repositories/gatewayRepository";

export async function getGatewaysbyNetworkId(networkId:string): Promise<Array<GatewayDTO>>{
    const networkRepo=new NetworkRepository();
    return(await networkRepo.getGatewayByNetworkId(networkId)).map(mapGatewayDAOToDTO);
}

export async function getAllGateways():Promise<GatewayDTO[]> {
    const gatewayRepo=new GatewayRepository();
    return await gatewayRepo.getAllGateways();
}

export async function deleteGatewayById(macAddress:string) {
    const gatewayRepo=new GatewayRepository();
    await gatewayRepo.deleteGateway(macAddress);
}