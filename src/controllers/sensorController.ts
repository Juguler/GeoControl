import {Sensor as SensorDTO} from "@dto/Sensor";
import {SensorRepository} from "@repositories/sensorRepository";
import {mapSensorDAOToDTO} from "@services/mapperService";

export async function getAllSensorsOfGateway(): Promise<SensorDTO[]> {
    const sensorRepo = new SensorRepository();
    return(await sensorRepo.getAllSensors()).map(mapSensorDAOToDTO);
}