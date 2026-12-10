

export interface TrainType {
    id?: string
    _id?: string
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
