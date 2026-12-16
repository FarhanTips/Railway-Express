import { ObjectId } from "mongodb";
import { trains, type TrainType } from "./train.model.ts";


const loadAllTrains = async () => {
    const result = await trains.find().sort({ departureTime: 1 }).toArray();
    return result;
}

const createTrain = async (newTrain: TrainType) => {
    const result = await trains.insertOne(newTrain);
    return result;
}

const loadTrainById = async (trainId: string) => {
    const result = await trains.findOne({_id: new ObjectId(trainId)});
    return result;
}

export { loadAllTrains, createTrain, loadTrainById };
