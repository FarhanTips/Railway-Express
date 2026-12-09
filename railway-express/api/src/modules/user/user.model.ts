



import { ObjectId } from "mongodb";
import { db } from "../../config/db.ts";


export interface UserType {
  _id: ObjectId;
  name: string;
  email: string;
  emailVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
  userRole: "passenger" | "operator" | "admin" ;
}

export const users = db.collection<UserType>("user");

