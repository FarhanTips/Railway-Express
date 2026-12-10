import { ObjectId } from "mongodb";
import { db } from "../../config/db.ts";


export interface TrainType {
  _id?: ObjectId;
  trainName: string;
  trainNumber: string;
  from: string;
  to: string;
  departureTime: string;
  arrivalTime: string;
  price: number;
  totalSeats: number;
  operatorId: string;
}

export const trains = db.collection<TrainType>("trains");

