import { ObjectId } from "mongodb";
import { trains, type TrainType } from "./train.model.ts";
import type { ParsedQs } from "qs";


const loadAllTrains = async (reqQuery: ParsedQs = {}) => {
    let trainLimit = 0;
    let skipPage = 0;
    if (reqQuery.items) {
        trainLimit = Number(reqQuery.items);

        if (reqQuery.page) {
            skipPage = (Number(reqQuery.page) - 1) * Number(reqQuery.items);
        }
        // console.log(skipPage);

        const result = await trains.find().sort({ departureTime: 1 }).skip(skipPage).limit(trainLimit).toArray();
        const totalTrains = await trains.countDocuments();
        const totalPages = Math.ceil(totalTrains / Number(reqQuery.items))

        return { allTrains: result, totalPages };
    }

    const result = await trains.find().sort({ departureTime: 1 }).toArray();

    return result;


}

const createTrain = async (newTrain: TrainType) => {
    const result = await trains.insertOne(newTrain);
    return result;
}

const loadTrainById = async (trainId: string) => {
    const result = await trains.findOne({ _id: new ObjectId(trainId) });
    return result;
}

export { loadAllTrains, createTrain, loadTrainById };
