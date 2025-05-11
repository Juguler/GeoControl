import {Gateway as GatewayDTO} from "@dto/Gateway";
import {NetworkRepository} from "@repositories/networkRepository";
import {mapGatewayDAOToDTO} from "@services/mapperService";
import {GatewayRepository} from "@repositories/gatewayRepository";
import {GatewayDAO} from "@dao/GatewayDAO";
import {NetworkDAO} from "@dao/NetworkDAO";

//retrieve all the gateways of a specific network
export async function getGateways(networkCode: string):Promise<GatewayDTO[]> {
    const gatewayRepo=new GatewayRepository();
    return (await gatewayRepo.getGateways(networkCode)).map(mapGatewayDAOToDTO);
}

//retrieve a specific gateway of a network
export async function getGatewayByMacAddress (networkCode:string,macAddress:string): Promise<GatewayDTO>{
    const gatewayRepo=new GatewayRepository();
    return mapGatewayDAOToDTO(await gatewayRepo.getGatewayByMacAddress(networkCode,macAddress));

}

//delete gateway
export async function deleteGateway(networkCode:string,macAddress:string) {
    const gatewayRepo=new GatewayRepository();
    await gatewayRepo.deleteGateway(networkCode, macAddress);
}

//update gateway
export async function updateGateway ( networkCode:string, gatewayMac:string, gatewayDto:GatewayDTO):Promise<void> {
    const gatewayRepo=new GatewayRepository();
    const gateway: Partial<GatewayDAO> = {
        name: gatewayDto.name,
        description: gatewayDto.description,
        macAddress: gatewayDto.macAddress,
    };
    await gatewayRepo.updateGateway(networkCode,gatewayMac,gateway);
}

//create gateway
export async function createGateway(networkCode: string, gatewayDto:GatewayDTO){
    const gatewayRepo=new GatewayRepository();
    const networkRepo=new NetworkRepository();
    const network=await networkRepo.getNetworkById(networkCode);
    await gatewayRepo.createGateway(gatewayDto.macAddress, gatewayDto.name, gatewayDto.description, network);
}