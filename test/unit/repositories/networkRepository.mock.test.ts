import { NetworkRepository } from "@repositories/networkRepository";
import { NetworkDAO } from "@dao/NetworkDAO";
import { Repository } from "typeorm";
import { AppDataSource } from "@database";
import * as utils from "@utils";
import { ConflictError } from "@models/errors/ConflictError";
import { NotFoundError } from "@models/errors/NotFoundError";

const mockFind = jest.fn();
const mockSave = jest.fn();
const mockRemove = jest.fn();

describe("NetworkRepository: mocked database", () => {
  let repo: NetworkRepository;
  let mockRepo: jest.Mocked<Repository<NetworkDAO>>;
  const mockNetwork: NetworkDAO = {
    id: 1,
    code: "NET100",
    name: "Test Network",
    description: "desc",
    gateways: []
  };

  beforeEach(() => {
    mockRepo = {
      find: mockFind,
      save: mockSave,
      remove: mockRemove
    } as any;
    jest.spyOn(AppDataSource, "getRepository").mockReturnValue(mockRepo);
    repo = new NetworkRepository();
    jest.clearAllMocks();
  });

  describe("get all networks", () => {
    it("returns all networks", async () => {
      mockRepo.find.mockResolvedValue([mockNetwork]);
      const result = await repo.getAllNetworks();
      expect(result).toEqual([mockNetwork]);
      expect(mockRepo.find).toHaveBeenCalledWith({
        relations: { gateways: { sensors: true } }
      });
    });
  });

  describe("create network", () => {
    it("creates a network if no conflict", async () => {
      jest.spyOn(utils, "throwConflictIfFound").mockImplementation(() => {});
      mockRepo.find.mockResolvedValue([]);
      mockRepo.save.mockResolvedValue(mockNetwork);
      const result = await repo.createNetwork(mockNetwork);
      expect(result).toEqual(mockNetwork);
      expect(utils.throwConflictIfFound).toHaveBeenCalled();
      expect(mockRepo.save).toHaveBeenCalledWith(mockNetwork);
    });
    it("throws conflict if code exists", async () => {
      const err = new Error("conflict");
      jest.spyOn(utils, "throwConflictIfFound").mockImplementation(() => { throw err; });
      mockRepo.find.mockResolvedValue([mockNetwork]);
      await expect(repo.createNetwork(mockNetwork)).rejects.toThrow("conflict");
    });
  });

  describe("get network by code", () => {
    it("returns network if found", async () => {
      jest.spyOn(utils, "findOrThrowNotFound").mockImplementation((arr) => arr[0]);
      mockRepo.find.mockResolvedValue([mockNetwork]);
      const result = await repo.getNetworkByCode("NET100");
      expect(result).toEqual(mockNetwork);
      expect(utils.findOrThrowNotFound).toHaveBeenCalled();
    });
    it("throws not found if not found", async () => {
      jest.spyOn(utils, "findOrThrowNotFound").mockImplementation(() => { throw new Error("not found"); });
      mockRepo.find.mockResolvedValue([]);
      await expect(repo.getNetworkByCode("DOESNOTEXIST")).rejects.toThrow("not found");
    });
  });

  describe("update network", () => {
    it("updates and returns network if found and no conflict", async () => {
      jest.spyOn(utils, "findOrThrowNotFound").mockImplementation((arr) => arr[0]);
      jest.spyOn(repo, "getNetworkByCode").mockResolvedValue(mockNetwork);
      jest.spyOn(utils, "throwConflictIfFound").mockImplementation(() => {});
      mockRepo.find.mockResolvedValue([mockNetwork]);
      mockRepo.save.mockResolvedValue({ ...mockNetwork, name: "Updated" });
      const result = await repo.updateNetwork("NET100", { name: "Updated" });
      expect(result).toEqual({ ...mockNetwork, name: "Updated" });
    });
    it("throws not found if network does not exist", async () => {
      jest.spyOn(utils, "findOrThrowNotFound").mockImplementation(() => { throw new Error("not found"); });
      mockRepo.find.mockResolvedValue([]);
      await expect(repo.updateNetwork("DOESNOTEXIST", { name: "Updated" })).rejects.toThrow("not found");
    });
    it("throws conflict if code already exists", async () => {
      jest.spyOn(utils, "findOrThrowNotFound").mockImplementation((arr) => arr[0]);
      jest.spyOn(repo, "getNetworkByCode").mockResolvedValue(mockNetwork);
      jest.spyOn(utils, "throwConflictIfFound").mockImplementation(() => { throw new Error("conflict"); });
      mockRepo.find.mockResolvedValue([mockNetwork]);
      await expect(repo.updateNetwork("NET100", { code: "NET999" })).rejects.toThrow("conflict");
    });
  });

  describe("delete network", () => {
    it("removes the network if found", async () => {
      jest.spyOn(repo, "getNetworkByCode").mockResolvedValue(mockNetwork);
      mockRepo.remove.mockResolvedValue(undefined);
      await expect(repo.deleteNetwork("NET100")).resolves.toBeUndefined();
      expect(mockRepo.remove).toHaveBeenCalledWith(mockNetwork);
    });
    it("throws if not found", async () => {
      jest.spyOn(repo, "getNetworkByCode").mockRejectedValue(new Error("not found"));
      await expect(repo.deleteNetwork("DOESNOTEXIST")).rejects.toThrow("not found");
    });
  });

  describe("Logic tests", () => {
    beforeEach(() => {
      jest.clearAllMocks();
      jest.restoreAllMocks();
      
      jest.spyOn(AppDataSource, "getRepository").mockReturnValue(mockRepo);
      repo = new NetworkRepository();
    });

    describe("create network", () => {
      it("throws ConflictError if code exists", async () => {
        mockRepo.find.mockResolvedValue([{ code: "NET100" } as NetworkDAO]);
        
        await expect(repo.createNetwork({ ...mockNetwork, code: "NET100" }))
          .rejects.toThrow(ConflictError);
        
        expect(mockRepo.find).toHaveBeenCalledWith({ where: { code: "NET100" } });
      });

      it("creates network successfully when no conflict", async () => {
        mockRepo.find.mockResolvedValue([]);
        mockRepo.save.mockResolvedValue(mockNetwork);
        
        const result = await repo.createNetwork(mockNetwork);
        
        expect(result).toEqual(mockNetwork);
        expect(mockRepo.find).toHaveBeenCalledWith({ where: { code: "NET100" } });
        expect(mockRepo.save).toHaveBeenCalledWith(mockNetwork);
      });
    });

    describe("get network by code", () => {
      it("throws NotFoundError if not found", async () => {
        mockRepo.find.mockResolvedValue([]);
        
        await expect(repo.getNetworkByCode("DOESNOTEXIST"))
          .rejects.toThrow(NotFoundError);
        
        expect(mockRepo.find).toHaveBeenCalledWith({
          where: { code: "DOESNOTEXIST" },
          relations: { gateways: { sensors: true } }
        });
      });

      it("returns network when found", async () => {
        mockRepo.find.mockResolvedValue([mockNetwork]);
        
        const result = await repo.getNetworkByCode("NET100");
        
        expect(result).toEqual(mockNetwork);
        expect(mockRepo.find).toHaveBeenCalledWith({
          where: { code: "NET100" },
          relations: { gateways: { sensors: true } }
        });
      });
    });

    describe("update network", () => {
      it("throws NotFoundError if network does not exist", async () => {
        mockRepo.find.mockResolvedValue([]);
        
        await expect(repo.updateNetwork("DOESNOTEXIST", { name: "Updated" }))
          .rejects.toThrow(NotFoundError);
        
        expect(mockRepo.find).toHaveBeenCalledWith({ where: { code: "DOESNOTEXIST" } });
      });

      it("throws ConflictError if new code already exists (real logic)", async () => {
        mockRepo.find
          .mockResolvedValueOnce([mockNetwork]) // updateNetwork initial check
          .mockResolvedValueOnce([mockNetwork]) // getNetworkByCode call
          .mockResolvedValueOnce([{ code: "NET999" } as NetworkDAO]); // conflict check
        
        await expect(repo.updateNetwork("NET100", { code: "NET999" }))
          .rejects.toThrow(ConflictError);
        
        expect(mockRepo.find).toHaveBeenCalledTimes(3);
      });

      it("updates network successfully when no conflicts", async () => {
        const updatedNetwork = { ...mockNetwork, name: "Updated Network" };
        
        // First call: findOrThrowNotFound in updateNetwork (network exists)
        // Second call: getNetworkByCode in updateNetwork (network exists)
        // No third call since we're not changing the code
        mockRepo.find
          .mockResolvedValueOnce([mockNetwork]) // updateNetwork initial check
          .mockResolvedValueOnce([mockNetwork]); // getNetworkByCode call
        mockRepo.save.mockResolvedValue(updatedNetwork);
        
        const result = await repo.updateNetwork("NET100", { name: "Updated Network" });
        
        expect(result).toEqual(updatedNetwork);
        expect(mockRepo.find).toHaveBeenCalledTimes(2);
        expect(mockRepo.save).toHaveBeenCalled();
      });

      it("updates network code successfully when new code doesn't conflict", async () => {
        const updatedNetwork = { ...mockNetwork, code: "NET999" };
        
        // First call: findOrThrowNotFound in updateNetwork (network exists)
        // Second call: getNetworkByCode in updateNetwork (network exists)  
        // Third call: conflict check for new code (no conflict)
        mockRepo.find
          .mockResolvedValueOnce([mockNetwork]) // updateNetwork initial check
          .mockResolvedValueOnce([mockNetwork]) // getNetworkByCode call
          .mockResolvedValueOnce([]); // conflict check - no conflict
        mockRepo.save.mockResolvedValue(updatedNetwork);
        
        const result = await repo.updateNetwork("NET100", { code: "NET999" });
        
        expect(result).toEqual(updatedNetwork);
        expect(mockRepo.find).toHaveBeenCalledTimes(3);
        expect(mockRepo.save).toHaveBeenCalled();
      });
    });

    describe("delete network", () => {
      it("throws NotFoundError if network does not exist (real logic)", async () => {
        mockRepo.find.mockResolvedValue([]); // Network not found
        
        await expect(repo.deleteNetwork("DOESNOTEXIST"))
          .rejects.toThrow(NotFoundError);
      });

      it("deletes network successfully when found", async () => {
        mockRepo.find.mockResolvedValue([mockNetwork]);
        mockRepo.remove.mockResolvedValue(undefined);
        
        await expect(repo.deleteNetwork("NET100")).resolves.toBeUndefined();
        
        expect(mockRepo.remove).toHaveBeenCalledWith(mockNetwork);
      });
    });
  });
});