import { trains, type TrainType } from "./train.model.ts";


const loadAllTrains = async () => {
    const result = await trains.find().toArray();
    return result;
}

const createTrain = async (newTrain: TrainType) => {
    const result = await trains.insertOne(newTrain);
    return result;
}

export { loadAllTrains, createTrain };
