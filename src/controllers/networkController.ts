
import {Network as NetworkDTO} from "@dto/Network";
import {NetworkRepository} from "@repositories/networkRepository";
import {mapNetworkDAOToDTO} from "@services/mapperService";

export async function getAllNetworks(): Promise<NetworkDTO[]> {
    const networkRepo = new NetworkRepository();
    return(await networkRepo.getAllNetworks()).map(mapNetworkDAOToDTO);
}
