

import { users } from "./user.model.ts";


const loadAllUsers = async() => {
    const result = await users.find().toArray();
    return result;
}

export { loadAllUsers };

