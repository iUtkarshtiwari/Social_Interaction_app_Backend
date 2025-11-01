import jwt from "jsonwebtoken";

export default function generateTokens(userId) {
  const accessToken = jwt.sign(
    { userId },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  return { accessToken };
}
