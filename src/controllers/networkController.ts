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

export async function getNetworkByCode(networkCode: string): Promise<NetworkDTO> {
    const networkRepo = new NetworkRepository();
    const network = await networkRepo.getNetworkByCode(networkCode);
    return mapNetworkDAOToDTO(network);
}

export async function updateNetwork(networkCode: string, networkDTO: Partial<NetworkDTO>): Promise<NetworkDTO> {
    const networkRepo = new NetworkRepository();
    const networkUpdate: Partial<NetworkDAO> = {};
    networkUpdate.name = networkDTO.name;
    if (networkDTO.description !== undefined) {
        networkUpdate.description = networkDTO.description;
    }
    const updatedNetwork = await networkRepo.updateNetwork(networkCode, networkUpdate);
    return mapNetworkDAOToDTO(updatedNetwork);
}

export async function deleteNetwork(networkCode: string): Promise<void> {
    const networkRepo = new NetworkRepository();
    await networkRepo.deleteNetwork(networkCode);
}
