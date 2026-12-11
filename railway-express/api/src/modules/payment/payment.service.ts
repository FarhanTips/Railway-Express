import { payments, type PaymentType } from "./payment.model.ts"


const loadAllPayments = async() => {
    const result = await payments.find().toArray();
    return result;
}

const createPayment = async (newPayment: PaymentType) => {
    const result = await payments.insertOne(newPayment);
    return result;
}

export { loadAllPayments, createPayment };
