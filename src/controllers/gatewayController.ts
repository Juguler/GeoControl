import {Gateway as GatewayDTO} from "@dto/Gateway";
import {NetworkRepository} from "@repositories/networkRepository";
import {mapGatewayDAOToDTO} from "@services/mapperService";

export async function getGatewaysbyNetworkId(networkId:string): Promise<Array<GatewayDTO>>{
    const networkRepo=new NetworkRepository();
    return(await networkRepo.getGatewayByNetworkId(networkId)).map(mapGatewayDAOToDTO);
}