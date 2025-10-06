import { User } from "../models/user.model.js";
import { DbOperationError } from "../utils/error.js";

export const createUserRepo = async (data) => {
  try {
    console.log(data);
    const newUser = new User(data);
    await newUser.save();
  } catch (error) {
    console.log(error);
    throw new DbOperationError("error in creating a user");
  }
};

export const getUserByIDRepo = async (data) => {
  try {
    const userDetails = await User.findById(data);
    return userDetails;
  } catch (error) {
    throw new DbOperationError(
      "Error while getting the the user Deatails by id"
    );
  }
};

export const deleteUserByIDRepo = async (data) => {
  try {
    await User.findByIdAndDelete(data);
  } catch (error) {
    throw new DbOperationError("Error while deleting the user by Id");
  }
};

export const getUserByEmail = async (data) => {
  try {
    return await User.findOne({ email: data });
  } catch (error) {
    throw new DbOperationError("Error while Fetching the user by Email .");
  }
};
