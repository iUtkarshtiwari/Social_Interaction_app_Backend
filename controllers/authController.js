import User from "../models/User.js";
import argon2 from "argon2";
import generateTokens from "../utils/generateTokens.js";
import sendResponse from "../utils/sendResponse.js";

export const register = async (req, res) => {
  const { email, password } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) return sendResponse(res, 400, false, "Email already exists");

  const passwordHash = await argon2.hash(password, {
    type: argon2.argon2id,
  });

  const user = await User.create({ email, passwordHash });
  const tokens = generateTokens(user._id);

  sendResponse(res, 201, true, "Registered successfully", {
    userId: user._id,
    ...tokens,
  });
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return sendResponse(res, 400, false, "User not found");

  const isValid = await argon2.verify(user.passwordHash, password);
  if (!isValid) return sendResponse(res, 400, false, "Invalid credentials");

  const tokens = generateTokens(user._id);

  sendResponse(res, 200, true, "Login success", tokens);
};
