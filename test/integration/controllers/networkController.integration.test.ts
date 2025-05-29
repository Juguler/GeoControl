import * as networkController from "@controllers/networkController";
import { NetworkRepository } from "@repositories/networkRepository";
import { NetworkDAO } from "@dao/NetworkDAO";
import { mapNetworkDAOToDTO } from "@services/mapperService";
import { ConflictError } from "@models/errors/ConflictError";
import { NotFoundError } from "@models/errors/NotFoundError";

jest.mock("@repositories/networkRepository");

describe("NetworkController integration", () => {

    let mockNetworkRepository: jest.Mocked<NetworkRepository>;

    const mockNetworkDAO: NetworkDAO = {
        id: 1,
        code: "NET100",
        name: "Test Network",
        description: "A test network",
        gateways: []
    };

    const mockNetworkDTO = mapNetworkDAOToDTO(mockNetworkDAO);

    beforeEach(() => {
        jest.clearAllMocks();
    });

    it("get all networks", async () => {
        (NetworkRepository as jest.Mock).mockImplementation(() => ({
        getAllNetworks: jest.fn().mockResolvedValue([mockNetworkDAO])
        }));
        const result = await networkController.getAllNetworks();
        expect(result).toEqual([mockNetworkDTO]);
    });

    it("create network", async () => {
        const mockCreate = jest.fn().mockResolvedValue(mockNetworkDAO);
        (NetworkRepository as jest.Mock).mockImplementation(() => ({
        createNetwork: mockCreate
        }));
        await expect(networkController.createNetwork(mockNetworkDTO)).resolves.toBeUndefined();
        expect(mockCreate).toHaveBeenCalled();
        const calledWith = mockCreate.mock.calls[0][0];
        expect(calledWith.code).toBe(mockNetworkDTO.code);
        expect(calledWith.name).toBe(mockNetworkDTO.name);
        expect(calledWith.description).toBe(mockNetworkDTO.description);
    });

    it("get network by code", async () => {
        (NetworkRepository as jest.Mock).mockImplementation(() => ({
        getNetworkByCode: jest.fn().mockResolvedValue(mockNetworkDAO)
        }));
        const result = await networkController.getNetworkByCode("NET100");
        expect(result).toEqual(mockNetworkDTO);
    });

    it("update network", async () => {
        const updatedDAO = { ...mockNetworkDAO, name: "Updated Name" };
        (NetworkRepository as jest.Mock).mockImplementation(() => ({
        updateNetwork: jest.fn().mockResolvedValue(updatedDAO)
        }));
        const result = await networkController.updateNetwork("NET100", { name: "Updated Name" });
        expect(result).toEqual(mapNetworkDAOToDTO(updatedDAO));
    });

    it("delete network", async () => {
        const mockDelete = jest.fn().mockResolvedValue(undefined);
        (NetworkRepository as jest.Mock).mockImplementation(() => ({
        deleteNetwork: mockDelete
        }));
        await expect(networkController.deleteNetwork("NET100")).resolves.toBeUndefined();
        expect(mockDelete).toHaveBeenCalledWith("NET100");
    });

    it("create network: 409 ConflictError", async () => {
        const conflict = new ConflictError("Network code already in use");
        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            createNetwork: jest.fn().mockRejectedValue(conflict)
        }));
        await expect(networkController.createNetwork(mockNetworkDTO)).rejects.toThrow(ConflictError);
        await expect(networkController.createNetwork(mockNetworkDTO)).rejects.toThrow("Network code already in use");
    });

    it("get network by code: 404 NotFoundError", async () => {
        const notFound = new NotFoundError("Network not found");
        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            getNetworkByCode: jest.fn().mockRejectedValue(notFound)
        }));
        await expect(networkController.getNetworkByCode("DOESNOTEXIST")).rejects.toThrow(NotFoundError);
        await expect(networkController.getNetworkByCode("DOESNOTEXIST")).rejects.toThrow("Network not found");
    });

    it("update network: 404 NotFoundError", async () => {
        const notFound = new NotFoundError("Network not found");
        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            updateNetwork: jest.fn().mockRejectedValue(notFound)
        }));
        await expect(networkController.updateNetwork("DOESNOTEXIST", { name: "Updated Name" })).rejects.toThrow(NotFoundError);
        await expect(networkController.updateNetwork("DOESNOTEXIST", { name: "Updated Name" })).rejects.toThrow("Network not found");
    });

    it("update network: 409 ConflictError", async () => {
        const conflict = new ConflictError("Network with code 'NET999' already exists");
        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            updateNetwork: jest.fn().mockRejectedValue(conflict)
        }));
        await expect(networkController.updateNetwork("NET100", { code: "NET999" })).rejects.toThrow(ConflictError);
        await expect(networkController.updateNetwork("NET100", { code: "NET999" })).rejects.toThrow("Network with code 'NET999' already exists");
    });

    it("delete network: 404 NotFoundError", async () => {
        const notFound = new NotFoundError("Network not found");
        (NetworkRepository as jest.Mock).mockImplementation(() => ({
            deleteNetwork: jest.fn().mockRejectedValue(notFound)
        }));
        await expect(networkController.deleteNetwork("DOESNOTEXIST")).rejects.toThrow(NotFoundError);
        await expect(networkController.deleteNetwork("DOESNOTEXIST")).rejects.toThrow("Network not found");
    });

});