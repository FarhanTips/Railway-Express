import { payments } from "./payment.model.ts"


const loadAllPayments = async() => {
    const result = await payments.find().toArray();
    return result;
}

export { loadAllPayments };
