import {
  createUserRepo,
  getUserByEmail,
} from "../repository/user.repository.js";
import { AppError, isAppError } from "../utils/error.js";
import { GeneralResponse } from "../utils/generalResponse.js";

export const handelCreateUser = async (data) => {
  try {
    console.log(data);
    const user = await getUserByEmail(data.email);
    if (user) {
      throw new AppError(409, "User Already Exist");
    }
    const response = await createUserRepo(data);
    return new GeneralResponse(true, response, 201, "User Created");
  } catch (error) {
    if (isAppError(error)) {
      throw error;
    }
    console.log(error);
    throw new AppError(500, "Error in creating user");
  } 
};
