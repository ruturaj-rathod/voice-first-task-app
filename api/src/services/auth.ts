import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import { env } from "../config/env.js";
import { HttpException } from "../utils/http-exception.js";
import { IUser, User } from "../models/user.js";
import { SignupBody, LoginBody } from "../validations/auth.js";

export const signup = async (data: SignupBody) => {
  const { name, email, password } = data;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new HttpException(400, "User already exists");
  }
  console.log("User not exists check passed: ", email);

  const hashedPassword = await hashPassword(password);
  console.log("Hashed password: ", hashedPassword);

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
  });

  const token = generateToken(user);
  console.log("Generated token: ", token);

  return { user, token };
};

export const login = async (data: LoginBody) => {
  const { email, password } = data;
  const user = await User.findOne({ email });

  if (!user) {
    console.error("User not found: ", email);
    throw new HttpException(401, "Invalid credentials!");
  }

  const isPasswordMatch = await comparePassword(password, user.password);
  if (!isPasswordMatch) {
    console.error("Invalid credentials for user: ", email);
    throw new HttpException(401, "Invalid credentials!");
  }

  const token = generateToken(user);
  console.log("Generated token: ", token);

  return { user, token };
};

const generateToken = (user: IUser) => {
  return jwt.sign({ id: user._id }, env.JWT_SECRET, { expiresIn: env.JWT_TTL });
};

const hashPassword = async (password: string) => {
  const salt = await bcrypt.genSalt(10);
  return await bcrypt.hash(password, salt);
};

const comparePassword = async (password: string, hashedPassword: string) => {
  return await bcrypt.compare(password, hashedPassword);
};
