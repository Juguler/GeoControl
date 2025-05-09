import {Network as NetworkDTO} from "@dto/Network";
import {NetworkRepository} from "@repositories/networkRepository";
import {mapNetworkDAOToDTO} from "@services/mapperService";
import {NetworkDAO} from "@dao/NetworkDAO";

export async function getAllNetworks(): Promise<NetworkDTO[]> {
    const networkRepo = new NetworkRepository();
    return(await networkRepo.getAllNetworks()).map(mapNetworkDAOToDTO);
}

export async function createNetwork(networkDTO: NetworkDTO): Promise<void> {
    const networkRepo = new NetworkRepository();
    const networkDAO = new NetworkDAO();
    networkDAO.code = networkDTO.code;
    networkDAO.name = networkDTO.name;
    networkDAO.description = networkDTO.description;
    
    await networkRepo.createNetwork(networkDAO);
}
